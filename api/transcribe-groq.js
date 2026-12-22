import { authorizeAudioUpload, sendNoStoreJson } from "./lib/audio-request.js";
import { claimGuestProviderUsage, verifyRequestUser } from "./lib/guest-quota.js";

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
        keyHeader: "x-groq-api-key",
        fallbackKey: env.GROQ_API_KEY,
        provider: "groq_transcription",
        dailyLimit: 5,
        claimUsage,
        verifyUser,
      });
      if (!authorized) return;

      const { audio, mimeType, apiKey } = authorized;
      const form = new FormData();
      form.append("model", "whisper-large-v3");
      form.append("response_format", "verbose_json");
      form.append("language", "en");
      const extension = mimeType.includes("webm") ? "webm" :
        mimeType.includes("ogg") ? "ogg" :
          mimeType.includes("mp4") ? "mp4" : "wav";
      form.append("file", new Blob([audio], { type: mimeType }), `session.${extension}`);
      const response = await fetchImpl("https://api.groq.com/openai/v1/audio/transcriptions", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}` },
        body: form,
        signal: AbortSignal.timeout(24_000),
      });
      if (!response.ok) {
        return sendNoStoreJson(res, response.status === 401 || response.status === 403 ? 401 :
          response.status === 429 ? 429 :
            response.status === 413 ? 413 : 502, {
          error: response.status === 401 || response.status === 403 ? "invalid_api_key" :
            response.status === 429 ? "provider_rate_limited" :
              response.status === 413 ? "audio_too_large" : "model_unavailable",
        });
      }
      const result = await response.json();
      return sendNoStoreJson(res, 200, {
        text: typeof result.text === "string" ? result.text.slice(0, 20_000) : "",
        segments: Array.isArray(result.segments) ? result.segments.slice(0, 2_000).map((segment) => ({
          start: Number.isFinite(segment.start) ? segment.start : 0,
          end: Number.isFinite(segment.end) ? segment.end : 0,
          text: typeof segment.text === "string" ? segment.text.slice(0, 2_000) : "",
        })) : [],
      });
    } catch {
      return sendNoStoreJson(res, 502, { error: "model_unavailable" });
    }
  };
}

export default createHandler();
