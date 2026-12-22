import { optionalAuthHeaders } from "./authHeader.js";

export const WHISPER_MODEL_ID = "base.en-q5_1";
let localWhisper;
let localWhisperLoading;
let localWhisperBusy = false;
const whisperProgressListeners = new Set();

function emitWhisperProgress(message, progress = null, phase = "preparing") {
  for (const listener of whisperProgressListeners) {
    try { listener(message, progress, phase); } catch { /* UI observers must not interrupt model loading. */ }
  }
}

function observeWhisperProgress(listener) {
  if (typeof listener !== "function") return () => {};
  whisperProgressListeners.add(listener);
  return () => whisperProgressListeners.delete(listener);
}

export function assertWhisperEnvironment() {
  if (!globalThis.crossOriginIsolated || typeof SharedArrayBuffer === "undefined") {
    throw new Error("whisper_isolation_required");
  }
}

function apiError(message) {
  const messages = {
    sign_in_required: "Your sign-in needs refreshing. Sign in again or add a personal API key in Settings.",
    guest_api_disabled: "Guest access with the app's free API keys is disabled. Sign in or add your own personal key in Settings.",
    missing_api_key: "Add a personal provider API key in Settings or ask the app owner to configure the server key.",
    provider_not_configured: "This provider has no server key configured. Add a personal key in Settings or ask the app owner to configure one.",
    usage_limit_not_configured: "Shared transcription is unavailable because the API cannot verify guest limits. The app owner must apply supabase/schema.sql and configure SUPABASE_URL plus SUPABASE_SECRET_KEY (or SUPABASE_SERVICE_ROLE_KEY) for the API.",
    daily_limit_reached: "This network reached today's shared-key limit for this provider. Try tomorrow or add your personal key.",
    invalid_api_key: "The provider rejected this API key. Check it in Settings.",
    model_unavailable: "The transcription provider could not be reached. Try again.",
    provider_rate_limited: "The provider is rate-limiting requests. Try again later.",
    audio_too_large: "This recording is too large for transcription. Try a shorter session.",
    invalid_audio: "The recording format could not be transcribed.",
    microphone_unavailable: "Microphone capture is unavailable. Check your microphone permission and selected input.",
    audio_context_blocked: "Your browser blocked live audio capture. Start again and allow microphone audio.",
    recording_not_supported: "This browser cannot record audio for the selected transcription provider.",
    recording_failed: "The microphone recording could not be finalized. Try another session.",
    empty_recording: "No audio was captured. Check the microphone and try again.",
    whisper_isolation_required: "Local Whisper needs a secure, cross-origin-isolated page. Open the app directly in a new tab and reload. If this persists, the host must enable COOP/COEP headers.",
    whisper_not_supported: "This browser cannot run local Whisper. Use a current desktop Chrome, Edge, or Firefox, or select another transcription provider.",
    whisper_model_download_failed: "The Whisper model could not download. Check your connection and access to huggingface.co, then try again.",
    whisper_model_failed: "The local Whisper model could not initialize. Reload the page or try another provider if this device is low on memory.",
    whisper_audio_decode_failed: "The browser could not decode the recording for local Whisper. Try a current browser or another transcription provider.",
    whisper_inference_failed: "Local Whisper could not process this recording. Keep the tab open, reload, and try a shorter session or another provider.",
    whisper_busy: "Local Whisper is still processing another recording. Wait for it to finish before trying again.",
  };
  return messages[message] || "Transcription failed. Your session timer and audio metrics were kept.";
}

function audioBase64(blob) {
  return blob.arrayBuffer().then((buffer) => {
    const bytes = new Uint8Array(buffer);
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
    }
    return btoa(binary);
  });
}

export async function transcribeWithWhisper(blob, onProgress = () => {}) {
  if (!blob?.size) throw new Error("empty_recording");
  assertWhisperEnvironment();
  if (localWhisperBusy) throw new Error("whisper_busy");
  localWhisperBusy = true;
  const stopObserving = observeWhisperProgress(onProgress);
  try {
    return await runLocalWhisper(blob);
  } finally {
    stopObserving();
    localWhisperBusy = false;
  }
}

export async function prepareWhisper(onProgress = () => {}) {
  assertWhisperEnvironment();
  const stopObserving = observeWhisperProgress(onProgress);
  try {
    if (localWhisper) {
      emitWhisperProgress("Whisper Base is ready.", 100, "ready");
      return localWhisper;
    }
    return await loadLocalWhisper();
  } finally {
    stopObserving();
  }
}

async function loadLocalWhisper() {
  if (localWhisper) {
    emitWhisperProgress("Whisper Base is ready.", 100, "ready");
    return localWhisper;
  }
  if (localWhisperLoading) return localWhisperLoading;
  localWhisperLoading = initializeLocalWhisper();
  try {
    localWhisper = await localWhisperLoading;
    return localWhisper;
  } finally {
    localWhisperLoading = null;
  }
}

async function initializeLocalWhisper() {
  emitWhisperProgress("Checking browser support for Whisper…", null, "preparing");
  const { ModelManager, WhisperWasmService, convertFromFile } =
    await import("@timur00kh/whisper.wasm");
  const whisper = new WhisperWasmService({ logLevel: 3 });
  if (!await whisper.checkWasmSupport()) throw new Error("whisper_not_supported");
  const manager = new ModelManager({ logLevel: 3 });
  let previousPercent = -1;
  emitWhisperProgress("Downloading Whisper Base in the background…", 0, "downloading");
  const model = await manager.loadModel(WHISPER_MODEL_ID, true, (percent) => {
    if (Math.round(percent) === previousPercent) return;
    previousPercent = Math.round(percent);
    emitWhisperProgress(
      `Downloading Whisper Base in the background (${Math.round(percent)}%)…`,
      Math.round(percent),
      "downloading"
    );
  }).catch(() => { throw new Error("whisper_model_download_failed"); });
  emitWhisperProgress("Setting up Whisper Base…", 100, "initializing");
  await whisper.initModel(model).catch(() => { throw new Error("whisper_model_failed"); });
  if (!whisper.instance) throw new Error("whisper_model_failed");
  // Reuse the runtime: creating a new 512 MB WASM heap and worker pool for
  // every practice session can exhaust the browser after only a few attempts.
  const runtime = { whisper, convertFromFile };
  emitWhisperProgress("Whisper Base is ready.", 100, "ready");
  return runtime;
}

async function runLocalWhisper(blob) {
  const { whisper, convertFromFile } = await loadLocalWhisper();
  emitWhisperProgress("Preparing local audio…", null, "transcribing");
  const file = new File([blob], "practice-audio.webm", {
    type: blob.type || "audio/webm",
  });
  const { audioData } = await convertFromFile(file, { normalize: true })
    .catch(() => { throw new Error("whisper_audio_decode_failed"); });
  emitWhisperProgress("Transcribing on this device…", null, "transcribing");
  const { segments } = await whisper.transcribe(audioData, undefined, {
    language: "en",
    threads: Math.max(1, Math.min(4, navigator.hardwareConcurrency || 2)),
  }).catch(() => {
    // A WASM trap leaves this runtime unusable; do not reuse it on retry.
    localWhisper = null;
    throw new Error("whisper_inference_failed");
  });
  return {
    transcript: segments.map((segment) => segment.text.trim()).filter(Boolean).join(" ").trim(),
    segments: segments.map((segment) => ({
      text: segment.text.trim(),
      ...(Number.isFinite(segment.timeStart) ? { startedAt: Math.max(0, segment.timeStart / 1000) } : {}),
      endedAt: Math.max(0, segment.timeEnd / 1000),
    })).filter((segment) => segment.text),
  };
}

async function postAudioTranscription({ endpoint, blob, apiKeyHeader, apiKey, signal, supabase = null }) {
  if (!blob?.size) throw new Error("empty_recording");
  const key = apiKey?.trim();
  const authHeaders = await optionalAuthHeaders(supabase);
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders,
      ...(key ? { [apiKeyHeader]: key } : {}),
    },
    body: JSON.stringify({
      audioBase64: await audioBase64(blob),
      mimeType: blob.type || "audio/webm",
    }),
    signal: signal
      ? AbortSignal.any([signal, AbortSignal.timeout(28_000)])
      : AbortSignal.timeout(28_000),
  }).catch(() => {
    throw new Error("model_unavailable");
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(payload.error || "model_unavailable");
    if (typeof payload.detail === "string" && payload.detail) err.detail = payload.detail;
    throw err;
  }
  const segments = Array.isArray(payload.segments)
    ? payload.segments.map((segment) => ({
      text: typeof segment.text === "string" ? segment.text.trim() : "",
      ...(Number.isFinite(segment.start) ? { startedAt: Math.max(0, segment.start) } : {}),
      endedAt: Number.isFinite(segment.end) ? Math.max(0, segment.end) : 0,
    })).filter((segment) => segment.text)
    : [];
  const transcript = typeof payload.text === "string" ? payload.text.trim() : "";
  return {
    transcript,
    segments: segments.length ? segments : (transcript ? [{ text: transcript, endedAt: 0 }] : []),
  };
}

export function transcribeWithGroq(blob, apiKey, signal, supabase = null) {
  return postAudioTranscription({
    endpoint: "/api/transcribe-groq",
    blob,
    apiKeyHeader: "X-Groq-Api-Key",
    apiKey,
    signal,
    supabase,
  });
}

export function transcribeWithGemini(blob, apiKey, signal, supabase = null) {
  return postAudioTranscription({
    endpoint: "/api/transcribe-gemini",
    blob,
    apiKeyHeader: "X-Gemini-Api-Key",
    apiKey,
    signal,
    supabase,
  });
}

export function transcriptionErrorMessage(error) {
  const base = apiError(error?.message);
  if (typeof error?.detail === "string" && error.detail.trim()) {
    return `${base} (${error.detail.trim()})`;
  }
  return base;
}

export const transcriptionProviders = [
  { id: "browser", label: "Browser speech", timing: "live" },
  { id: "whisper.cpp", label: "Whisper.cpp · on-device", timing: "after session" },
  { id: "gemini-transcribe", label: "Gemini Transcribe 1", timing: "after session" },
  { id: "groq-whisper", label: "Groq Whisper Large V3", timing: "after session" },
];
