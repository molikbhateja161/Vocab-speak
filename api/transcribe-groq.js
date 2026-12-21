import {
  claimFallbackProviderUsage,
  claimGuestProviderUsage,
  parseGuestApiState,
  verifyRequestUser,
} from "./lib/guest-quota.js";

const MAX_BASE64_AUDIO_CHARS = 3_500_000;
const ALLOWED_MIME_TYPES = new Set([
  "audio/webm",
  "audio/webm;codecs=opus",
  "audio/ogg",
  "audio/ogg;codecs=opus",
  "audio/mp4",
  "audio/wav",
]);

function reply(res, status, body) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(body);
}

function parseBody(req) {
  if (typeof req.body === "string") return JSON.parse(req.body);
  return req.body;
}

export function createHandler({
  env = process.env,
  fetchImpl = (...args) => fetch(...args),
  claimUsage = claimGuestProviderUsage,
  verifyUser = verifyRequestUser,
} = {}) {
  return async function handler(req, res) {
    if (req.method !== "POST") return reply(res, 405, { error: "method_not_allowed" });
    const { origin, host } = req.headers;
    if (origin && host) {
      try {
        if (new URL(origin).host !== host) return reply(res, 403, { error: "origin_not_allowed" });
      } catch {
        return reply(res, 403, { error: "origin_not_allowed" });
      }
    }
    const suppliedKey = typeof req.headers["x-groq-api-key"] === "string"
      ? req.headers["x-groq-api-key"].trim() : "";
    if (suppliedKey.length > 256) return reply(res, 400, { error: "invalid_api_key" });
    const apiKey = suppliedKey || env.GROQ_API_KEY?.trim() || "";
    if (!apiKey) return reply(res, 503, { error: "provider_not_configured" });

    let body;
    try { body = parseBody(req); } catch { return reply(res, 400, { error: "invalid_audio" }); }
    if (!body || typeof body.audioBase64 !== "string" ||
      body.audioBase64.length > MAX_BASE64_AUDIO_CHARS ||
      !/^[A-Za-z0-9+/]*={0,2}$/.test(body.audioBase64)) {
      return reply(res, body?.audioBase64?.length > MAX_BASE64_AUDIO_CHARS ? 413 : 400, {
        error: body?.audioBase64?.length > MAX_BASE64_AUDIO_CHARS ? "audio_too_large" : "invalid_audio",
      });
    }
    const mimeType = typeof body.mimeType === "string" ? body.mimeType.toLowerCase() : "";
    if (!ALLOWED_MIME_TYPES.has(mimeType)) return reply(res, 400, { error: "invalid_audio" });

    try {
      const audio = Buffer.from(body.audioBase64, "base64");
      if (!audio.length || audio.length > 2_600_000) {
        return reply(res, 413, { error: "audio_too_large" });
      }
      if (!suppliedKey) {
        const auth = await verifyUser(req, env);
        if (auth.status === "invalid") return reply(res, 401, { error: "sign_in_required" });
        if (auth.status === "config_missing") return reply(res, 503, { error: "supabase_server_config_missing" });
        if (auth.status === "unavailable") return reply(res, 503, { error: "supabase_unavailable" });

        if (!auth.user) {
          const guestState = parseGuestApiState(env);
          if (!guestState.enabled) return reply(res, 401, { error: "guest_api_disabled" });
          const usage = await claimUsage({ req, env, provider: "groq_transcription", limit: 5 });
          if (usage.status === "limited") return reply(res, 429, { error: "daily_limit_reached" });
          if (usage.status !== "reserved") {
            if (guestState.explicit && guestState.enabled) {
              const fallback = claimFallbackProviderUsage({ req, provider: "groq_transcription", limit: 5 });
              if (fallback.status === "limited") return reply(res, 429, { error: "daily_limit_reached" });
            } else {
              return reply(res, 503, { error: "usage_limit_not_configured" });
            }
          }
        }
      }
      const form = new FormData();
      form.append("model", "whisper-large-v3-turbo");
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
        return reply(res, response.status === 401 || response.status === 403 ? 401 :
          response.status === 429 ? 429 :
            response.status === 413 ? 413 : 502, {
          error: response.status === 401 || response.status === 403 ? "invalid_api_key" :
            response.status === 429 ? "provider_rate_limited" :
              response.status === 413 ? "audio_too_large" : "model_unavailable",
        });
      }
      const result = await response.json();
      return reply(res, 200, {
        text: typeof result.text === "string" ? result.text.slice(0, 20_000) : "",
        segments: Array.isArray(result.segments) ? result.segments.slice(0, 2_000).map((segment) => ({
          start: Number.isFinite(segment.start) ? segment.start : 0,
          end: Number.isFinite(segment.end) ? segment.end : 0,
          text: typeof segment.text === "string" ? segment.text.slice(0, 2_000) : "",
        })) : [],
      });
    } catch {
      return reply(res, 502, { error: "model_unavailable" });
    }
  };
}

export default createHandler();
