import { useCallback, useEffect, useRef, useState } from "react";
import { useSpeechRecognition } from "./useSpeechRecognition.js";
import { assertWhisperEnvironment, transcribeWithGroq, transcribeWithWhisper } from "../lib/transcription.js";

const LIVE_MODEL = "gemini-3.5-transcribe-live";

function bestRecorderType() {
  if (typeof MediaRecorder === "undefined") return "";
  return [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/ogg;codecs=opus",
  ].find((type) => MediaRecorder.isTypeSupported?.(type)) || "";
}

function newRecorder(stream) {
  if (typeof MediaRecorder === "undefined") throw new Error("recording_not_supported");
  const mimeType = bestRecorderType();
  const options = { audioBitsPerSecond: 48_000 };
  if (mimeType) options.mimeType = mimeType;
  const recorder = new MediaRecorder(stream, options);
  const chunks = [];
  let resolveRecording;
  let rejectRecording;
  const completed = new Promise((resolve, reject) => {
    resolveRecording = resolve;
    rejectRecording = reject;
  });
  recorder.addEventListener("dataavailable", (event) => {
    if (event.data?.size) chunks.push(event.data);
  });
  recorder.addEventListener("stop", () => {
    resolveRecording(new Blob(chunks, { type: recorder.mimeType || chunks[0]?.type || "audio/webm" }));
  }, { once: true });
  recorder.addEventListener("error", () => rejectRecording(new Error("recording_failed")), { once: true });
  recorder.start();
  return { recorder, chunks, completed };
}

function resampleTo16k(samples, inputRate) {
  if (inputRate === 16_000) return samples;
  const ratio = inputRate / 16_000;
  const output = new Float32Array(Math.floor(samples.length / ratio));
  for (let i = 0; i < output.length; i++) {
    const from = Math.floor(i * ratio);
    const to = Math.min(Math.floor((i + 1) * ratio), samples.length);
    let sum = 0;
    for (let j = from; j < to; j++) sum += samples[j];
    output[i] = sum / Math.max(1, to - from);
  }
  return output;
}

function encodePcm(samples) {
  const bytes = new Uint8Array(samples.length * 2);
  const view = new DataView(bytes.buffer);
  for (let i = 0; i < samples.length; i++) {
    const value = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(i * 2, value < 0 ? value * 0x8000 : value * 0x7fff, true);
  }
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

async function connectGemini(apiKey, stream, startedAt, onText, onStatus, onError, signal) {
  if (signal?.aborted) throw new Error("aborted");
  onStatus("Getting a short-lived Gemini session token…");
  const tokenResponse = await fetch("/api/live-transcription-token", {
    method: "POST",
    headers: apiKey?.trim() ? { "X-Gemini-Api-Key": apiKey.trim() } : {},
    signal: signal
      ? AbortSignal.any([signal, AbortSignal.timeout(12_000)])
      : AbortSignal.timeout(12_000),
  }).catch(() => {
    throw new Error(signal?.aborted ? "aborted" : "model_unavailable");
  });
  const tokenPayload = await tokenResponse.json().catch(() => ({}));
  if (!tokenResponse.ok || typeof tokenPayload.token !== "string") {
    throw new Error(tokenPayload.error || "model_unavailable");
  }
  const url = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained";
  const socket = new WebSocket(`${url}?access_token=${encodeURIComponent(tokenPayload.token)}`);
  let context;
  let source;
  let processor;
  let silentGain;
  let ready = false;
  let finalized = false;
  let inputEnded = false;
  let readyTimer;
  let finalTimer;
  let rejectReady;
  let resolveReady;
  let finalText = "";
  const segments = [];

  const connected = new Promise((resolve, reject) => {
    resolveReady = resolve;
    rejectReady = reject;
    readyTimer = setTimeout(() => reject(new Error("model_unavailable")), 12_000);
  });
  const abortSocket = () => {
    finalized = true;
    processor?.disconnect();
    source?.disconnect();
    silentGain?.disconnect();
    context?.close().catch(() => {});
    rejectReady(new Error("aborted"));
    if (socket.readyState !== WebSocket.CLOSED) socket.close();
  };
  signal?.addEventListener("abort", abortSocket, { once: true });

  socket.addEventListener("open", () => {
    socket.send(JSON.stringify({
      setup: {
        model: `models/${LIVE_MODEL}`,
        generationConfig: { responseModalities: ["TEXT"] },
        inputAudioTranscription: { mode: "VERBATIM" },
      },
    }));
  });
  socket.addEventListener("message", (event) => {
    let message;
    try { message = JSON.parse(event.data); } catch { return; }
    if (message.error) {
      onError("model_unavailable");
      return;
    }
    if (message.setupComplete && !ready) {
      ready = true;
      clearTimeout(readyTimer);
      onStatus("Gemini Live is listening.");
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass || !stream) throw new Error("microphone_unavailable");
        context = new AudioContextClass();
        source = context.createMediaStreamSource(stream);
        processor = context.createScriptProcessor(4096, 1, 1);
        silentGain = context.createGain();
        silentGain.gain.value = 0;
        processor.onaudioprocess = (audioEvent) => {
          if (socket.readyState !== WebSocket.OPEN || socket.bufferedAmount > 1_000_000) return;
          const mono = audioEvent.inputBuffer.getChannelData(0);
          const pcm = encodePcm(resampleTo16k(mono, context.sampleRate));
          socket.send(JSON.stringify({
            realtimeInput: {
              audio: { data: pcm, mimeType: "audio/pcm;rate=16000" },
            },
          }));
        };
        source.connect(processor);
        processor.connect(silentGain);
        silentGain.connect(context.destination);
        context.resume().then(() => {
          if (context.state !== "running") throw new Error("audio_context_blocked");
          resolveReady();
        }).catch((error) => {
          processor?.disconnect();
          source?.disconnect();
          silentGain?.disconnect();
          context?.close().catch(() => {});
          rejectReady(error);
        });
      } catch (error) {
        rejectReady(error);
      }
    }
    const content = message.serverContent;
    if (!content) return;
    const interim = content.interimInputTranscription?.text;
    if (typeof interim === "string") onText({ interim });
    const final = content.inputTranscription?.text;
    if (typeof final === "string" && final.trim()) {
      const text = final.trim();
      finalText = `${finalText} ${text}`.trim();
      segments.push({
        text,
        endedAt: Math.max(0, (performance.now() - startedAt) / 1000),
      });
      onText({ finalText, interim: "" });
    }
    if (finalized && (content.turnComplete || content.inputTranscription)) {
      clearTimeout(finalTimer);
      socket.close(1000, "session complete");
    }
  });
  socket.addEventListener("error", () => {
    if (!ready) rejectReady(new Error("model_unavailable"));
    else if (!finalized) onError("model_unavailable");
  });
  socket.addEventListener("close", () => {
    if (!ready) rejectReady(new Error("model_unavailable"));
    else if (!finalized) onError("model_unavailable");
  });

  try {
    await connected;
  } catch (error) {
    signal?.removeEventListener("abort", abortSocket);
    socket.close();
    throw error;
  }

  return {
    finishInput() {
      if (inputEnded) return;
      inputEnded = true;
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ realtimeInput: { audioStreamEnd: true } }));
      }
      processor?.disconnect();
      source?.disconnect();
      silentGain?.disconnect();
      context?.close().catch(() => {});
      finalized = true;
    },
    async stop() {
      this.finishInput();
      signal?.removeEventListener("abort", abortSocket);
      if (socket.readyState === WebSocket.OPEN) {
        await new Promise((resolve) => {
          const finish = () => {
            clearTimeout(finalTimer);
            resolve();
          };
          finalTimer = setTimeout(finish, 1_200);
          socket.addEventListener("close", finish, { once: true });
        });
      }
      if (socket.readyState !== WebSocket.CLOSED) socket.close(1000, "session complete");
      return { transcript: finalText, segments, strippedFillers: {} };
    },
    abort() {
      this.finishInput();
      signal?.removeEventListener("abort", abortSocket);
      if (socket.readyState !== WebSocket.CLOSED) socket.close(1000, "session cancelled");
    },
  };
}

function recordStop(recording) {
  if (!recording) return Promise.resolve(new Blob());
  const { recorder, completed } = recording;
  if (recorder.state !== "inactive") {
    try { recorder.stop(); } catch { /* already stopping */ }
  }
  return completed;
}

export function useTranscription() {
  const browser = useSpeechRecognition();
  const [finalTranscript, setFinalTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState(null);
  const [transcribing, setTranscribing] = useState(false);
  const providerRef = useRef("browser");
  const recordingRef = useRef(null);
  const geminiRef = useRef(null);
  const startControllerRef = useRef(null);
  const requestControllerRef = useRef(null);
  const generationRef = useRef(0);
  const finalTextRef = useRef("");
  const segmentsRef = useRef([]);
  const startTimeRef = useRef(0);

  const start = useCallback(async (provider, { stream, startTime, geminiApiKey, preserve = false } = {}) => {
    startControllerRef.current?.abort();
    startControllerRef.current = null;
    requestControllerRef.current?.abort();
    requestControllerRef.current = null;
    generationRef.current += 1;
    providerRef.current = provider;
    startTimeRef.current = startTime ?? performance.now();
    finalTextRef.current = "";
    segmentsRef.current = [];
    setFinalTranscript("");
    setInterimTranscript("");
    setError(null);
    setTranscribing(false);
    if (provider === "browser") {
      if (!browser.supported || !browser.start(startTime, { preserve })) {
        setError("recognition-start-failed");
      }
      return;
    }
    if (!stream) throw new Error("microphone_unavailable");
    if (provider === "whisper.cpp") assertWhisperEnvironment();
    const controller = new AbortController();
    startControllerRef.current = controller;
    if (provider === "gemini-live") {
      setStatus("Connecting to Gemini Live…");
      geminiRef.current = await connectGemini(
        geminiApiKey,
        stream,
        startTimeRef.current,
        ({ finalText, interim }) => {
          if (typeof finalText === "string") {
            finalTextRef.current = finalText;
            setFinalTranscript(finalText);
          }
          if (typeof interim === "string") setInterimTranscript(interim);
        },
        setStatus,
        (reason) => {
          setError(reason);
          setStatus("Gemini Live connection was interrupted.");
        },
        controller.signal
      );
      return;
    }
    recordingRef.current = newRecorder(stream);
    setStatus(provider === "whisper.cpp"
      ? "Recording on this device; Whisper transcribes after you finish."
      : "Recording for Groq; transcription runs after you finish.");
  }, [browser]);

  const finishInput = useCallback(() => {
    if (providerRef.current === "gemini-live") geminiRef.current?.finishInput();
    if (recordingRef.current?.recorder.state === "recording") {
      try { recordingRef.current.recorder.stop(); } catch { /* already stopping */ }
    }
  }, []);

  const stop = useCallback(async ({ groqApiKey } = {}) => {
    const provider = providerRef.current;
    if (provider === "browser") {
      const result = await browser.stop();
      setFinalTranscript(result.transcript);
      return result;
    }
    if (provider === "gemini-live") {
      const result = await geminiRef.current?.stop() || { transcript: "", segments: [], strippedFillers: {} };
      geminiRef.current = null;
      startControllerRef.current = null;
      setFinalTranscript(result.transcript);
      setInterimTranscript("");
      return result;
    }
    setTranscribing(true);
    setStatus(provider === "whisper.cpp" ? "Preparing local transcription…" : "Sending audio to Groq…");
    const runId = generationRef.current;
    const requestController = provider === "groq-whisper" ? new AbortController() : null;
    requestControllerRef.current = requestController;
    try {
      const blob = await recordStop(recordingRef.current);
      recordingRef.current = null;
      const result = provider === "whisper.cpp"
        ? await transcribeWithWhisper(blob, (message) => {
          if (runId === generationRef.current) setStatus(message);
        })
        : await transcribeWithGroq(blob, groqApiKey, requestController.signal);
      if (runId !== generationRef.current) return result;
      finalTextRef.current = result.transcript;
      segmentsRef.current = result.segments;
      setFinalTranscript(result.transcript);
      setInterimTranscript("");
      setStatus("Transcription complete.");
      return { ...result, strippedFillers: {} };
    } catch (err) {
      if (runId !== generationRef.current) {
        return { transcript: "", segments: [], strippedFillers: {}, error: "aborted" };
      }
      setError(err?.message || "transcription_failed");
      return {
        transcript: "",
        segments: [],
        strippedFillers: {},
        error: err?.message || "transcription_failed",
      };
    } finally {
      if (runId === generationRef.current) {
        setTranscribing(false);
        requestControllerRef.current = null;
        startControllerRef.current = null;
      }
    }
  }, [browser]);

  const cancel = useCallback(() => {
    generationRef.current += 1;
    startControllerRef.current?.abort();
    startControllerRef.current = null;
    requestControllerRef.current?.abort();
    requestControllerRef.current = null;
    const recording = recordingRef.current;
    if (recording?.recorder.state === "recording") {
      try { recording.recorder.stop(); } catch { /* already stopped */ }
    }
    recordingRef.current = null;
    geminiRef.current?.abort();
    geminiRef.current = null;
  }, []);

  const reset = useCallback(() => {
    generationRef.current += 1;
    browser.reset();
    finalTextRef.current = "";
    segmentsRef.current = [];
    setFinalTranscript("");
    setInterimTranscript("");
    setStatus("");
    setError(null);
  }, [browser]);

  useEffect(() => () => {
    cancel();
  }, [cancel]);

  return {
    supported: browser.supported,
    listening: providerRef.current === "browser" ? browser.listening : !transcribing,
    finalTranscript: providerRef.current === "browser" ? browser.finalTranscript : finalTranscript,
    interimTranscript: providerRef.current === "browser" ? browser.interimTranscript : interimTranscript,
    fullTranscript: providerRef.current === "browser"
      ? browser.fullTranscript
      : `${finalTranscript} ${interimTranscript}`.trim(),
    error: error || (providerRef.current === "browser" ? browser.error : null),
    connectionState: providerRef.current === "browser"
      ? browser.connectionState
      : transcribing ? "transcribing" : status ? "receiving-audio" : "idle",
    status,
    transcribing,
    prepare: browser.prepare,
    start,
    finishInput,
    stop,
    cancel,
    reset,
    getSegments: () => providerRef.current === "browser" ? browser.getSegments() : segmentsRef.current.slice(),
    getStrippedFillers: () => providerRef.current === "browser" ? browser.getStrippedFillers() : {},
    getFullTranscript: () => providerRef.current === "browser" ? browser.getFullTranscript() : finalTextRef.current,
  };
}
