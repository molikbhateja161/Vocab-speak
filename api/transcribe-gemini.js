import { authorizeAudioUpload, sendNoStoreJson } from "./lib/audio-request.js";
import { claimGuestProviderUsage, verifyRequestUser } from "./lib/guest-quota.js";

const DEFAULT_MODEL = "gemini-transcribe-1";

function parseOffsetSeconds(value) {
  if (typeof value === "number" && Number.isFinite(value)) return Math.max(0, value);
  if (typeof value === "string") {
    const parsed = Number.parseFloat(value.replace(/s$/i, "").trim());
    if (Number.isFinite(parsed)) return Math.max(0, parsed);
  }
  return null;
}

function safeErrorDetail(payload) {
  const raw = payload?.error?.message || payload?.message || "";
  if (typeof raw !== "string") return "";
  return raw.replace(/\s+/g, " ").trim().slice(0, 180);
}

function extractGeminiTranscription(payload) {
  const candidate = Array.isArray(payload?.candidates) ? payload.candidates[0] : null;
  const parts = Array.isArray(candidate?.content?.parts) ? candidate.content.parts : [];
  const textParts = [];
  const rawWords = [];

  for (const part of parts) {
    if (typeof part?.text === "string" && part.text.trim()) {
      textParts.push(part.text.trim());
    }
    const partWords = part?.audioTranscription?.words || part?.audio_transcription?.words;
    if (Array.isArray(partWords)) rawWords.push(...partWords);
  }

  const metaWords = candidate?.metadata?.audioTranscription?.words || candidate?.metadata?.audio_transcription?.words;
  if (!rawWords.length && Array.isArray(metaWords)) {
    rawWords.push(...metaWords);
  }

  const segments = rawWords
    .slice(0, 5_000)
    .map((entry) => {
      const word = typeof entry?.word === "string" ? entry.word.trim() : "";
      if (!word) return null;
      const start = parseOffsetSeconds(entry.startOffset ?? entry.start_offset) ?? 0;
      const end = parseOffsetSeconds(entry.endOffset ?? entry.end_offset) ?? start;
      return {
        start,
        end: Math.max(start, end),
        text: word.slice(0, 200),
      };
    })
    .filter(Boolean);

  const text = (textParts.join(" ").trim() || segments.map((s) => s.text).join(" ").trim()).slice(0, 20_000);
  return { text, segments };
}

export function createHandler({
  env = process.env,
  fetchImpl = (...args) => fetch(...args),
  claimUsage = claimGuestProviderUsage,
  verifyUser = verifyRequestUser,
} = {}) {
  return async function handler(req, res) {
    try {
      const authorized = await authorizeAudioUpload({
        req,
        res,
        env,
        keyHeader: "x-gemini-api-key",
        fallbackKey: env.GEMINI_API_KEY,
        provider: "gemini_live",
        dailyLimit: 20,
        claimUsage,
        verifyUser,
      });
      if (!authorized) return;

      const { base64, mimeType, apiKey } = authorized;
      const baseMimeType = mimeType.split(";")[0];
      const model = env.GEMINI_TRANSCRIBE_MODEL?.trim() || DEFAULT_MODEL;
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

      const response = await fetchImpl(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              inlineData: {
                mimeType: baseMimeType,
                data: base64,
              },
            }],
          }],
          generationConfig: {
            audioTranscriptionConfig: {
              mode: "VERBATIM",
              wordTimestamp: true,
              languageCodes: ["en-US"],
            },
          },
        }),
        signal: AbortSignal.timeout(26_000),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        const detail = safeErrorDetail(payload);
        const keyRejected = response.status === 401 ||
          (response.status === 403 && !/model|permission|enabled|not found/i.test(detail));
        const status = keyRejected ? 401 :
          response.status === 429 ? 429 :
            response.status === 413 ? 413 : 502;
        const error = keyRejected ? "invalid_api_key" :
          response.status === 429 ? "provider_rate_limited" :
            response.status === 413 ? "audio_too_large" : "model_unavailable";
        return sendNoStoreJson(res, status, detail ? { error, detail } : { error });
      }

      const { text, segments } = extractGeminiTranscription(payload);
      return sendNoStoreJson(res, 200, { text, segments });
    } catch {
      return sendNoStoreJson(res, 502, { error: "model_unavailable" });
    }
  };
}

export default createHandler();
