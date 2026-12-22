import { optionalAuthHeaders } from "./authHeader.js";

const ERROR_MESSAGES = {
  sign_in_required: "Your sign-in needs refreshing. Retry or sign in again; guest feedback is also available.",
  guest_api_disabled: "Guest access with the app's free API keys is disabled. Sign in or add your own Gemini API key in Settings.",
  model_not_configured: "AI feedback is not configured yet. Add GEMINI_API_KEY to Vercel and redeploy.",
  supabase_server_config_missing: "The coaching service cannot verify your account. Check the Supabase Vercel integration settings.",
  supabase_unavailable: "Supabase could not verify your account right now. Try again shortly.",
  coaching_quota_not_configured: "The Supabase schema or server-only Supabase key is not set up for AI feedback. Run the full supabase/schema.sql, confirm SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY is set in Vercel, then try again.",
  usage_limit_not_configured: "Guest feedback limits are not configured yet. Run the updated supabase/schema.sql, then try again.",
  invalid_session_details: "The selected topic or difficulty could not be sent. Try again.",
  daily_limit_reached: "You have used today's 5 AI feedback requests. Try again tomorrow.",
  model_rate_limited: "Gemini is busy or its request quota has been reached. Try again later.",
  model_key_invalid: "Gemini rejected the API key. Check GEMINI_API_KEY in Vercel settings.",
  transcript_too_long: "This transcript is too long to score in one request.",
  model_unavailable: "Gemini could not be reached. Try again in a moment.",
  evaluation_pending: "This evaluation is still running. Wait a moment, then retry.",
  request_id_conflict: "This request belongs to different session details. Start a new session.",
  invalid_request_id: "This session has an invalid evaluation ID. Start a new session.",
  evaluation_settlement_failed: "Feedback could not be finalized. Wait two minutes, then retry this request.",
};

export async function evaluateTranscript({ supabase, transcript, topic, topicPrompt, difficulty, geminiApiKey, requestId, mode = "general", techContext }) {
  const authHeaders = await optionalAuthHeaders(supabase);

  let response;
  try {
    response = await fetch("/api/evaluate-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders,
        ...(geminiApiKey ? { "X-Gemini-Api-Key": geminiApiKey } : {}),
      },
      body: JSON.stringify({
        transcript,
        topic,
        topicPrompt,
        difficulty,
        requestId,
        ...(mode === "tech" ? { mode, techContext } : {}),
      }),
      signal: AbortSignal.timeout(28_000),
    });
  } catch {
    throw new Error("Could not reach the coaching function. Check your connection and retry.");
  }

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(ERROR_MESSAGES[payload.error] || "AI feedback could not be created. Try again later.");
  }
  if (!Number.isFinite(payload.score) || !Array.isArray(payload.suggestions)) {
    throw new Error("Gemini returned an incomplete evaluation. Try again.");
  }
  return {
    score: Math.max(0, Math.min(100, Math.round(payload.score))),
    suggestions: payload.suggestions.filter((item) => typeof item === "string").slice(0, 3),
    onTopic: payload.onTopic,
    model: payload.model,
    rubricVersion: payload.rubricVersion,
    requestId: payload.requestId,
  };
}
