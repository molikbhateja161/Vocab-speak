import { useCallback, useEffect, useRef, useState } from "react";
import { useSpeechRecognition } from "./useSpeechRecognition.js";
import {
  assertWhisperEnvironment,
  transcribeWithGemini,
  transcribeWithGroq,
  transcribeWithWhisper,
  transcriptionProviders,
} from "../lib/transcription.js";

const AFTER_SESSION_STATUS = {
  "whisper.cpp": {
    preview: "Live captions via browser speech — Whisper refines after you finish.",
    record: "Recording on this device; Whisper transcribes after you finish.",
    finish: "Preparing local transcription…",
  },
  "gemini-transcribe": {
    preview: "Live captions via browser speech — Gemini Transcribe 1 refines after you finish.",
    record: "Recording for Gemini Transcribe 1; transcription runs after you finish.",
    finish: "Sending audio to Gemini Transcribe 1…",
  },
  "groq-whisper": {
    preview: "Live captions via browser speech — Groq transcribes after you finish.",
    record: "Recording for Groq; transcription runs after you finish.",
    finish: "Sending audio to Groq…",
  },
};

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
  const previewActiveRef = useRef(false);
  const browserCancelRef = useRef(browser.cancel);
  browserCancelRef.current = browser.cancel;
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

  const start = useCallback(async (provider, { stream, startTime, preserve = false } = {}) => {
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
    const afterMeta = AFTER_SESSION_STATUS[provider] || AFTER_SESSION_STATUS["groq-whisper"];
    setStatus(previewStarted ? afterMeta.preview : afterMeta.record);
  }, [browser, stopRecorderSilently]);

  const finishInput = useCallback(() => {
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

  const stop = useCallback(async ({ geminiApiKey, groqApiKey, supabase = null } = {}) => {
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
    const afterMeta = AFTER_SESSION_STATUS[provider] || AFTER_SESSION_STATUS["groq-whisper"];
    setTranscribing(true);
    setStatus(afterMeta.finish);
    const runId = generationRef.current;
    const requestController = provider === "whisper.cpp" ? null : new AbortController();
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
          : provider === "gemini-transcribe"
            ? transcribeWithGemini(blob, geminiApiKey, requestController.signal, supabase)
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
        errorDetail: err?.detail || "",
        audioBlob,
        audioOffsetSeconds,
      };
    } finally {
      if (runId === generationRef.current) {
        setTranscribing(false);
        requestControllerRef.current = null;
      }
    }
  }, [browser, finishAudio]);

  const cancel = useCallback(() => {
    generationRef.current += 1;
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
