import { useCallback, useEffect, useRef, useState } from "react";
import { useSpeechRecognition } from "./useSpeechRecognition.js";
import { optionalAuthHeaders } from "../lib/authHeader.js";
import {
  assertWhisperEnvironment,
  transcribeWithGroq,
  transcribeWithWhisper,
  transcriptionProviders,
} from "../lib/transcription.js";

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
  const startedAt = performance.now();
  recorder.start(250);
  return { recorder, chunks, completed, startedAt };
}

function tryStartRecorder(stream) {
  if (!stream || typeof MediaRecorder === "undefined") return null;
  try {
    return newRecorder(stream);
  } catch {
    return null;
  }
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

async function decodeSocketPayload(data) {
  if (typeof data === "string") return data;
  if (typeof Blob !== "undefined" && data instanceof Blob) return data.text();
  if (data instanceof ArrayBuffer) return new TextDecoder().decode(data);
  if (ArrayBuffer.isView(data)) return new TextDecoder().decode(data);
  return String(data ?? "");
}

async function connectGemini(apiKey, stream, startedAt, onText, onStatus, onError, signal, supabase = null) {
  if (signal?.aborted) throw new Error("aborted");

  // Capture/resume AudioContext immediately while user gesture & mic activation are fresh,
  // before awaiting network round-trips for token creation and WebSocket handshake.
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass || !stream) throw new Error("microphone_unavailable");
  const context = new AudioContextClass();
  const cleanupAudio = () => {
    try { processor?.disconnect(); } catch { /* noop */ }
    try { source?.disconnect(); } catch { /* noop */ }
    try { silentGain?.disconnect(); } catch { /* noop */ }
    context.close().catch(() => {});
  };
  let source;
  let processor;
  let silentGain;
  const resumed = context.resume().catch(() => {});

  onStatus("Getting a short-lived Gemini session token…");
  const authHeaders = await optionalAuthHeaders(supabase);
  let tokenResponse;
  try {
    tokenResponse = await fetch("/api/live-transcription-token", {
      method: "POST",
      headers: {
        ...authHeaders,
        ...(apiKey?.trim() ? { "X-Gemini-Api-Key": apiKey.trim() } : {}),
      },
      signal: signal
        ? AbortSignal.any([signal, AbortSignal.timeout(12_000)])
        : AbortSignal.timeout(12_000),
    });
  } catch {
    cleanupAudio();
    throw new Error(signal?.aborted ? "aborted" : "model_unavailable");
  }
  const tokenPayload = await tokenResponse.json().catch(() => ({}));
  if (!tokenResponse.ok || typeof tokenPayload.token !== "string") {
    cleanupAudio();
    const err = new Error(tokenPayload.error || "model_unavailable");
    if (typeof tokenPayload.detail === "string" && tokenPayload.detail) err.detail = tokenPayload.detail;
    throw err;
  }

  const activeModel = typeof tokenPayload.model === "string" && tokenPayload.model.trim()
    ? tokenPayload.model.trim()
    : LIVE_MODEL;

  // Ephemeral tokens minted via /v1alpha/auth_tokens connect to the matching v1alpha endpoint.
  const url = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContentConstrained";
  const socket = new WebSocket(`${url}?access_token=${encodeURIComponent(tokenPayload.token)}`);
  let ready = false;
  let finalized = false;
  let inputEnded = false;
  let readyTimer;
  let finalTimer;
  let rejectReady;
  let resolveReady;
  let finalText = "";
  let interimTurnText = "";
  let sawInputTranscriptionInTurn = false;
  let msgQueue = Promise.resolve();
  const segments = [];

  const connected = new Promise((resolve, reject) => {
    resolveReady = resolve;
    rejectReady = reject;
    readyTimer = setTimeout(() => reject(new Error("model_unavailable")), 12_000);
  });
  const abortSocket = () => {
    finalized = true;
    clearTimeout(readyTimer);
    cleanupAudio();
    rejectReady(new Error("aborted"));
    if (socket.readyState !== WebSocket.CLOSED) socket.close();
  };
  signal?.addEventListener("abort", abortSocket, { once: true });

  socket.addEventListener("open", () => {
    socket.send(JSON.stringify({
      setup: {
        model: activeModel.startsWith("models/") ? activeModel : `models/${activeModel}`,
        generationConfig: { responseModalities: ["TEXT"] },
        inputAudioTranscription: { mode: "VERBATIM" },
      },
    }));
  });

  const handleServerMessage = async (message) => {
    if (!message || typeof message !== "object") return;
    if (message.error) {
      const code = message.error.status === "RESOURCE_EXHAUSTED"
        ? "provider_rate_limited"
        : message.error.code === 401
          ? "invalid_api_key"
          : "model_unavailable";
      if (!ready) rejectReady(new Error(code));
      else onError(code);
      return;
    }
    if (message.setupComplete && !ready) {
      ready = true;
      clearTimeout(readyTimer);
      onStatus("Gemini Live is listening.");
      try {
        await resumed;
        if (context.state !== "running") await context.resume().catch(() => {});
        if (context.state !== "running") throw new Error("audio_context_blocked");
        source = context.createMediaStreamSource(stream);
        processor = context.createScriptProcessor(4096, 1, 1);
        silentGain = context.createGain();
        silentGain.gain.value = 0;
        processor.onaudioprocess = (audioEvent) => {
          if (finalized || socket.readyState !== WebSocket.OPEN || socket.bufferedAmount > 1_000_000) return;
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
        resolveReady();
      } catch (error) {
        cleanupAudio();
        rejectReady(error);
      }
      return;
    }
    const content = message.serverContent;
    if (!content) return;
    const interim = content.interimInputTranscription?.text;
    if (typeof interim === "string") {
      interimTurnText = interim;
      onText({ interim });
    }
    const final = content.inputTranscription?.text;
    if (typeof final === "string" && final.trim()) {
      sawInputTranscriptionInTurn = true;
      interimTurnText = "";
      const text = final.trim();
      finalText = `${finalText} ${text}`.trim();
      segments.push({
        text,
        endedAt: Math.max(0, (performance.now() - startedAt) / 1000),
      });
      onText({ finalText, interim: "" });
    } else if (!sawInputTranscriptionInTurn && Array.isArray(content.modelTurn?.parts)) {
      const partText = content.modelTurn.parts.map((p) => p?.text || "").join("").trim();
      if (partText) {
        interimTurnText = "";
        finalText = `${finalText} ${partText}`.trim();
        segments.push({
          text: partText,
          endedAt: Math.max(0, (performance.now() - startedAt) / 1000),
        });
        onText({ finalText, interim: "" });
      }
    }
    if (content.turnComplete) {
      sawInputTranscriptionInTurn = false;
    }
    if (finalized && (content.turnComplete || content.inputTranscription)) {
      clearTimeout(finalTimer);
      socket.close(1000, "session complete");
    }
  };

  socket.addEventListener("message", (event) => {
    msgQueue = msgQueue.then(async () => {
      try {
        const raw = await decodeSocketPayload(event.data);
        if (!raw) return;
        await handleServerMessage(JSON.parse(raw));
      } catch {
        // Ignore unparseable frames without dropping future messages.
      }
    });
  });
  socket.addEventListener("error", () => {
    clearTimeout(readyTimer);
    if (!ready) rejectReady(new Error("model_unavailable"));
    else if (!finalized) onError("model_unavailable");
  });
  socket.addEventListener("close", (event) => {
    clearTimeout(readyTimer);
    const code = event?.code === 1008 ? "invalid_api_key" : "model_unavailable";
    if (!ready) rejectReady(new Error(code));
    else if (!finalized) onError(code);
  });

  try {
    await connected;
  } catch (error) {
    clearTimeout(readyTimer);
    cleanupAudio();
    signal?.removeEventListener("abort", abortSocket);
    try { socket.close(); } catch { /* noop */ }
    throw error;
  }

  return {
    finishInput() {
      if (inputEnded) return;
      inputEnded = true;
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ realtimeInput: { audioStreamEnd: true } }));
      }
      cleanupAudio();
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
      await msgQueue.catch(() => {});
      if (interimTurnText.trim()) {
        const leftover = interimTurnText.trim();
        finalText = `${finalText} ${leftover}`.trim();
        segments.push({
          text: leftover,
          endedAt: Math.max(0, (performance.now() - startedAt) / 1000),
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

function recordStop(recording, timeoutMs = 600) {
  if (!recording) return Promise.resolve(new Blob());
  const { recorder, completed } = recording;
  if (recorder.state !== "inactive") {
    try { recorder.stop(); } catch { /* already stopping */ }
  }
  return Promise.race([
    completed,
    new Promise((resolve) => setTimeout(() => resolve(new Blob(recording.chunks, {
      type: recorder.mimeType || recording.chunks[0]?.type || "audio/webm",
    })), timeoutMs)),
  ]);
}

export function useTranscription() {
  const browser = useSpeechRecognition();
  const [finalTranscript, setFinalTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState(null);
  const [transcribing, setTranscribing] = useState(false);
  const [recordingAudio, setRecordingAudio] = useState(false);
  const [usingLivePreview, setUsingLivePreview] = useState(false);
  const providerRef = useRef("browser");
  const recordingRef = useRef(null);
  const recordedBlobRef = useRef(null);
  const audioOffsetRef = useRef(0);
  const geminiRef = useRef(null);
  const previewActiveRef = useRef(false);
  const browserCancelRef = useRef(browser.cancel);
  browserCancelRef.current = browser.cancel;
  const startControllerRef = useRef(null);
  const requestControllerRef = useRef(null);
  const generationRef = useRef(0);
  const finalTextRef = useRef("");
  const segmentsRef = useRef([]);
  const startTimeRef = useRef(0);

  const stopRecorderSilently = useCallback(() => {
    const recording = recordingRef.current;
    recordingRef.current = null;
    if (recording?.recorder.state === "recording") {
      try { recording.recorder.stop(); } catch { /* already stopped */ }
    }
    setRecordingAudio(false);
  }, []);

  const start = useCallback(async (provider, { stream, startTime, geminiApiKey, supabase = null, preserve = false } = {}) => {
    startControllerRef.current?.abort();
    startControllerRef.current = null;
    requestControllerRef.current?.abort();
    requestControllerRef.current = null;
    generationRef.current += 1;
    providerRef.current = provider;
    startTimeRef.current = startTime ?? performance.now();
    if (!preserve) {
      finalTextRef.current = "";
      segmentsRef.current = [];
      recordedBlobRef.current = null;
      audioOffsetRef.current = 0;
      if (previewActiveRef.current) {
        previewActiveRef.current = false;
        browser.cancel();
      }
      setUsingLivePreview(false);
      stopRecorderSilently();
      setFinalTranscript("");
      setInterimTranscript("");
    }
    setError(null);
    setTranscribing(false);
    if (provider === "browser") {
      previewActiveRef.current = false;
      setUsingLivePreview(false);
      if (!recordingRef.current && stream) {
        const rec = tryStartRecorder(stream);
        recordingRef.current = rec;
        if (rec) {
          audioOffsetRef.current = Math.max(0, (rec.startedAt - startTimeRef.current) / 1000);
          setRecordingAudio(true);
        }
      }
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
      previewActiveRef.current = false;
      setUsingLivePreview(false);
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
          if (browser.supported && !previewActiveRef.current && browser.start(startTimeRef.current, { preserve: true })) {
            previewActiveRef.current = true;
            setUsingLivePreview(true);
            setStatus("Gemini Live connection was interrupted — continuing live captions via browser speech.");
          } else {
            setStatus("Gemini Live connection was interrupted.");
          }
        },
        controller.signal,
        supabase
      );
      if (!controller.signal.aborted && !recordingRef.current) {
        const rec = tryStartRecorder(stream);
        recordingRef.current = rec;
        if (rec) {
          audioOffsetRef.current = Math.max(0, (rec.startedAt - startTimeRef.current) / 1000);
          setRecordingAudio(true);
        }
      }
      return;
    }
    const rec = newRecorder(stream);
    recordingRef.current = rec;
    audioOffsetRef.current = Math.max(0, (rec.startedAt - startTimeRef.current) / 1000);
    setRecordingAudio(true);

    // If the selected model runs after the session (e.g. Whisper / Groq),
    // mirror live captions via Browser speech recognition when available and
    // run the chosen model cleanly on Finish.
    const providerMeta = transcriptionProviders.find((p) => p.id === provider);
    const canPreviewLive = providerMeta?.timing !== "live" && browser.supported;
    const previewStarted = canPreviewLive ? browser.start(startTimeRef.current, { preserve: false }) : false;
    previewActiveRef.current = previewStarted;
    setUsingLivePreview(previewStarted);
    setStatus(provider === "whisper.cpp"
      ? (previewStarted
        ? "Live captions via browser speech — Whisper refines after you finish."
        : "Recording on this device; Whisper transcribes after you finish.")
      : (previewStarted
        ? "Live captions via browser speech — Groq transcribes after you finish."
        : "Recording for Groq; transcription runs after you finish."));
  }, [browser, stopRecorderSilently]);

  const finishInput = useCallback(() => {
    if (providerRef.current === "gemini-live") geminiRef.current?.finishInput();
    if (recordingRef.current?.recorder.state === "recording") {
      try { recordingRef.current.recorder.stop(); } catch { /* already stopping */ }
    }
    setRecordingAudio(false);
  }, []);

  const finishAudio = useCallback(async () => {
    if (recordedBlobRef.current) return recordedBlobRef.current;
    const recording = recordingRef.current;
    recordingRef.current = null;
    setRecordingAudio(false);
    if (!recording) return null;
    try {
      const blob = await recordStop(recording);
      recordedBlobRef.current = blob?.size ? blob : null;
      return recordedBlobRef.current;
    } catch {
      recordedBlobRef.current = null;
      return null;
    }
  }, []);

  const stop = useCallback(async ({ groqApiKey, supabase = null } = {}) => {
    const provider = providerRef.current;
    const audioOffsetSeconds = audioOffsetRef.current;
    if (provider === "browser") {
      const [result, audioBlob] = await Promise.all([
        browser.stop(),
        finishAudio(),
      ]);
      setFinalTranscript(result.transcript);
      return { ...result, audioBlob, audioOffsetSeconds };
    }
    if (provider === "gemini-live") {
      const [geminiResult, previewResult, audioBlob] = await Promise.all([
        geminiRef.current?.stop().then((r) => r || { transcript: "", segments: [], strippedFillers: {} })
          ?? Promise.resolve({ transcript: "", segments: [], strippedFillers: {} }),
        previewActiveRef.current ? browser.stop().catch(() => null) : Promise.resolve(null),
        finishAudio(),
      ]);
      previewActiveRef.current = false;
      setUsingLivePreview(false);
      geminiRef.current = null;
      startControllerRef.current = null;
      const mergedTranscript = [geminiResult.transcript, previewResult?.transcript]
        .map((part) => part?.trim())
        .filter(Boolean)
        .join(" ")
        .trim();
      const mergedSegments = [
        ...(geminiResult.segments ?? []),
        ...(previewResult?.segments ?? []),
      ];
      setFinalTranscript(mergedTranscript);
      setInterimTranscript("");
      return {
        transcript: mergedTranscript,
        segments: mergedSegments,
        strippedFillers: previewResult?.strippedFillers ?? {},
        ...(previewResult?.trailingHints ? { trailingHints: previewResult.trailingHints } : {}),
        audioBlob,
        audioOffsetSeconds,
      };
    }
    setTranscribing(true);
    setStatus(provider === "whisper.cpp" ? "Preparing local transcription…" : "Sending audio to Groq…");
    const runId = generationRef.current;
    const requestController = provider === "groq-whisper" ? new AbortController() : null;
    requestControllerRef.current = requestController;
    const wasPreviewing = previewActiveRef.current;
    previewActiveRef.current = false;
    const previewStopPromise = wasPreviewing ? browser.stop().catch(() => null) : Promise.resolve(null);
    let blob = recordedBlobRef.current;
    try {
      if (!blob) blob = await finishAudio();
      const [result, previewResult] = await Promise.all([
        provider === "whisper.cpp"
          ? transcribeWithWhisper(blob, (message) => {
            if (runId === generationRef.current) setStatus(message);
          })
          : transcribeWithGroq(blob, groqApiKey, requestController.signal, supabase),
        previewStopPromise,
      ]);
      if (runId !== generationRef.current) {
        return { ...result, audioBlob: blob?.size ? blob : null, audioOffsetSeconds };
      }
      // If the primary post-session model returned nothing (or no words), preserve preview text if captured.
      const resolvedTranscript = result.transcript?.trim()
        ? result.transcript
        : (previewResult?.transcript?.trim() || "");
      const resolvedSegments = result.transcript?.trim()
        ? result.segments
        : (previewResult?.segments?.length ? previewResult.segments : result.segments);
      const resolvedFillers = result.transcript?.trim()
        ? {}
        : (previewResult?.strippedFillers ?? {});
      finalTextRef.current = resolvedTranscript;
      segmentsRef.current = resolvedSegments;
      setUsingLivePreview(false);
      setFinalTranscript(resolvedTranscript);
      setInterimTranscript("");
      setStatus("Transcription complete.");
      return {
        transcript: resolvedTranscript,
        segments: resolvedSegments,
        strippedFillers: resolvedFillers,
        ...(previewResult?.trailingHints && !result.transcript?.trim() ? { trailingHints: previewResult.trailingHints } : {}),
        audioBlob: blob?.size ? blob : null,
        audioOffsetSeconds,
      };
    } catch (err) {
      const previewResult = await previewStopPromise;
      const audioBlob = blob?.size ? blob : null;
      if (runId !== generationRef.current) {
        return { transcript: "", segments: [], strippedFillers: {}, error: "aborted", audioBlob, audioOffsetSeconds };
      }
      setUsingLivePreview(false);
      setError(err?.message || "transcription_failed");
      const fallbackText = previewResult?.transcript?.trim() || "";
      return {
        transcript: fallbackText,
        segments: fallbackText ? (previewResult.segments ?? []) : [],
        strippedFillers: fallbackText ? (previewResult.strippedFillers ?? {}) : {},
        ...(fallbackText && previewResult?.trailingHints ? { trailingHints: previewResult.trailingHints } : {}),
        error: err?.message || "transcription_failed",
        audioBlob,
        audioOffsetSeconds,
      };
    } finally {
      if (runId === generationRef.current) {
        setTranscribing(false);
        requestControllerRef.current = null;
        startControllerRef.current = null;
      }
    }
  }, [browser, finishAudio]);

  const cancel = useCallback(() => {
    generationRef.current += 1;
    startControllerRef.current?.abort();
    startControllerRef.current = null;
    requestControllerRef.current?.abort();
    requestControllerRef.current = null;
    recordedBlobRef.current = null;
    audioOffsetRef.current = 0;
    if (previewActiveRef.current) {
      previewActiveRef.current = false;
      browserCancelRef.current();
    }
    setUsingLivePreview(false);
    stopRecorderSilently();
    geminiRef.current?.abort();
    geminiRef.current = null;
  }, [stopRecorderSilently]);

  const reset = useCallback(() => {
    generationRef.current += 1;
    previewActiveRef.current = false;
    setUsingLivePreview(false);
    browser.reset();
    finalTextRef.current = "";
    segmentsRef.current = [];
    recordedBlobRef.current = null;
    audioOffsetRef.current = 0;
    stopRecorderSilently();
    setFinalTranscript("");
    setInterimTranscript("");
    setStatus("");
    setError(null);
  }, [browser, stopRecorderSilently]);

  useEffect(() => () => {
    cancel();
  }, [cancel]);

  const showPreviewText = providerRef.current === "browser" || (usingLivePreview && !transcribing);
  const liveFinal = showPreviewText ? browser.finalTranscript : finalTranscript;
  const liveInterim = showPreviewText ? browser.interimTranscript : interimTranscript;
  const liveFull = showPreviewText ? browser.fullTranscript : `${finalTranscript} ${interimTranscript}`.trim();

  return {
    supported: browser.supported,
    listening: providerRef.current === "browser" ? browser.listening : !transcribing,
    finalTranscript: liveFinal,
    interimTranscript: liveInterim,
    fullTranscript: liveFull,
    error: error || (providerRef.current === "browser" ? browser.error : null),
    connectionState: providerRef.current === "browser"
      ? browser.connectionState
      : transcribing ? "transcribing" : status ? "receiving-audio" : "idle",
    status,
    transcribing,
    recordingAudio,
    usingLivePreview,
    prepare: browser.prepare,
    start,
    finishInput,
    finishAudio,
    stop,
    cancel,
    reset,
    getSegments: () => (providerRef.current === "browser" || usingLivePreview) ? browser.getSegments() : segmentsRef.current.slice(),
    getStrippedFillers: () => providerRef.current === "browser" ? browser.getStrippedFillers() : {},
    getFullTranscript: () => (providerRef.current === "browser" || usingLivePreview) ? browser.getFullTranscript() : finalTextRef.current,
  };
}
