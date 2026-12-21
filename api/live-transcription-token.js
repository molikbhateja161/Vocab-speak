import {
  claimFallbackProviderUsage,
  claimGuestProviderUsage,
  parseGuestApiState,
  verifyRequestUser,
} from "./lib/guest-quota.js";

const MODEL = "gemini-3.5-transcribe-live";

function reply(res, status, body) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(body);
}

export function createHandler({
  env = process.env,
  fetchImpl = (...args) => fetch(...args),
  now = () => Date.now(),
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
    const suppliedKey = typeof req.headers["x-gemini-api-key"] === "string"
      ? req.headers["x-gemini-api-key"].trim() : "";
    if (suppliedKey.length > 256) return reply(res, 400, { error: "invalid_api_key" });
    const apiKey = suppliedKey || env.GEMINI_API_KEY?.trim() || "";
    if (!apiKey) return reply(res, 503, { error: "provider_not_configured" });

    if (!suppliedKey) {
      const auth = await verifyUser(req, env);
      if (auth.status === "invalid") return reply(res, 401, { error: "sign_in_required" });
      if (auth.status === "config_missing") return reply(res, 503, { error: "supabase_server_config_missing" });
      if (auth.status === "unavailable") return reply(res, 503, { error: "supabase_unavailable" });

      if (!auth.user) {
        const guestState = parseGuestApiState(env);
        if (!guestState.enabled) return reply(res, 401, { error: "guest_api_disabled" });
        const usage = await claimUsage({ req, env, provider: "gemini_live", limit: 20 });
        if (usage.status === "limited") return reply(res, 429, { error: "daily_limit_reached" });
        if (usage.status !== "reserved") {
          if (guestState.explicit && guestState.enabled) {
            const fallback = claimFallbackProviderUsage({ req, provider: "gemini_live", limit: 20 });
            if (fallback.status === "limited") return reply(res, 429, { error: "daily_limit_reached" });
          } else {
            return reply(res, 503, { error: "usage_limit_not_configured" });
          }
        }
      }
    }

    try {
      const liveModel = env.GEMINI_LIVE_MODEL?.trim() || MODEL;
      const timestamp = now();
      const response = await fetchImpl("https://generativelanguage.googleapis.com/v1alpha/auth_tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          uses: 1,
          expireTime: new Date(timestamp + 5 * 60_000).toISOString(),
          newSessionExpireTime: new Date(timestamp + 60_000).toISOString(),
          liveConnectConstraints: {
            model: liveModel,
            config: {
              responseModalities: ["TEXT"],
              inputAudioTranscription: { mode: "VERBATIM" },
            },
          },
        }),
        signal: AbortSignal.timeout(8_000),
      });
      if (!response.ok) {
        const errPayload = await response.json().catch(() => ({}));
        const detail = typeof errPayload?.error?.message === "string"
          ? errPayload.error.message.slice(0, 240)
          : "";
        if (response.status === 429) {
          return reply(res, 429, { error: "provider_rate_limited", ...(detail ? { detail } : {}) });
        }
        if (response.status === 401 || response.status === 403) {
          const isAccessIssue = response.status === 403 && !/api key|invalid|expired/i.test(detail);
          return reply(res, response.status, {
            error: isAccessIssue ? "model_unavailable" : "invalid_api_key",
            ...(detail ? { detail } : {}),
          });
        }
        return reply(res, 502, {
          error: "model_unavailable",
          ...(detail ? { detail } : {}),
        });
      }
      const payload = await response.json();
      if (typeof payload.name !== "string" || !payload.name) {
        return reply(res, 502, { error: "model_unavailable" });
      }
      return reply(res, 200, { token: payload.name, model: liveModel });
    } catch {
      return reply(res, 502, { error: "model_unavailable" });
    }
  };
}

export default createHandler();
