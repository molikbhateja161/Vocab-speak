import {
  claimFallbackProviderUsage,
  claimGuestProviderUsage,
  parseGuestApiState,
  verifyRequestUser,
} from "./guest-quota.js";

const MAX_BASE64_AUDIO_CHARS = 3_500_000;
const ALLOWED_MIME_TYPES = new Set([
  "audio/webm",
  "audio/webm;codecs=opus",
  "audio/ogg",
  "audio/ogg;codecs=opus",
  "audio/mp4",
  "audio/wav",
]);

export function sendNoStoreJson(res, status, body) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(body);
}

/**
 * Validates origin, API key, uploaded base64 audio payload, and signed-in /
 * guest quota policy for post-session audio transcription routes.
 * Returns `{ audio, base64, mimeType, apiKey }` or `null` after sending an HTTP error.
 */
export async function authorizeAudioUpload({
  req,
  res,
  env = process.env,
  keyHeader,
  fallbackKey,
  provider,
  dailyLimit,
  claimUsage = claimGuestProviderUsage,
  verifyUser = verifyRequestUser,
}) {
  if (req.method !== "POST") {
    sendNoStoreJson(res, 405, { error: "method_not_allowed" });
    return null;
  }
  const { origin, host } = req.headers;
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        sendNoStoreJson(res, 403, { error: "origin_not_allowed" });
        return null;
      }
    } catch {
      sendNoStoreJson(res, 403, { error: "origin_not_allowed" });
      return null;
    }
  }

  const rawSupplied = req.headers[keyHeader];
  const suppliedKey = typeof rawSupplied === "string" ? rawSupplied.trim() : "";
  if (suppliedKey.length > 256) {
    sendNoStoreJson(res, 400, { error: "invalid_api_key" });
    return null;
  }
  const apiKey = suppliedKey || (typeof fallbackKey === "string" ? fallbackKey.trim() : "");
  if (!apiKey) {
    sendNoStoreJson(res, 503, { error: "provider_not_configured" });
    return null;
  }

  let body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    sendNoStoreJson(res, 400, { error: "invalid_audio" });
    return null;
  }

  if (
    !body ||
    typeof body.audioBase64 !== "string" ||
    body.audioBase64.length > MAX_BASE64_AUDIO_CHARS ||
    !/^[A-Za-z0-9+/]*={0,2}$/.test(body.audioBase64)
  ) {
    sendNoStoreJson(res, body?.audioBase64?.length > MAX_BASE64_AUDIO_CHARS ? 413 : 400, {
      error: body?.audioBase64?.length > MAX_BASE64_AUDIO_CHARS ? "audio_too_large" : "invalid_audio",
    });
    return null;
  }

  const mimeType = typeof body.mimeType === "string" ? body.mimeType.toLowerCase() : "";
  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    sendNoStoreJson(res, 400, { error: "invalid_audio" });
    return null;
  }

  const audio = Buffer.from(body.audioBase64, "base64");
  if (!audio.length || audio.length > 2_600_000) {
    sendNoStoreJson(res, 413, { error: "audio_too_large" });
    return null;
  }

  if (!suppliedKey) {
    const auth = await verifyUser(req, env);
    if (auth.status === "invalid") {
      sendNoStoreJson(res, 401, { error: "sign_in_required" });
      return null;
    }
    if (auth.status === "config_missing") {
      sendNoStoreJson(res, 503, { error: "supabase_server_config_missing" });
      return null;
    }
    if (auth.status === "unavailable") {
      sendNoStoreJson(res, 503, { error: "supabase_unavailable" });
      return null;
    }

    if (!auth.user) {
      const guestState = parseGuestApiState(env);
      if (!guestState.enabled) {
        sendNoStoreJson(res, 401, { error: "guest_api_disabled" });
        return null;
      }
      const usage = await claimUsage({ req, env, provider, limit: dailyLimit });
      if (usage.status === "limited") {
        sendNoStoreJson(res, 429, { error: "daily_limit_reached" });
        return null;
      }
      if (usage.status !== "reserved") {
        if (guestState.explicit && guestState.enabled) {
          const fallback = claimFallbackProviderUsage({ req, provider, limit: dailyLimit });
          if (fallback.status === "limited") {
            sendNoStoreJson(res, 429, { error: "daily_limit_reached" });
            return null;
          }
        } else {
          sendNoStoreJson(res, 503, { error: "usage_limit_not_configured" });
          return null;
        }
      }
    }
  }

  return { audio, base64: body.audioBase64, mimeType, apiKey };
}
