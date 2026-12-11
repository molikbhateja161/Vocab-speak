const SCHEMA_HELP = "Your Supabase database schema is missing or out of date. Run the full supabase/schema.sql file in the Supabase SQL Editor, wait a few seconds, then try again.";

export function databaseErrorMessage(error) {
  const text = `${error?.code ?? ""} ${error?.message ?? ""} ${error?.details ?? ""}`;
  if (/PGRST20[45]|\b42P01\b|\b42703\b|schema cache|does not exist/i.test(text)) return SCHEMA_HELP;
  if (/\b42501\b|permission denied|row-level security/i.test(text)) {
    return "Supabase denied access to your history. Re-run supabase/schema.sql to restore its policies and grants, then sign in again.";
  }
  if (/PGRST30\d|JWT|not authenticated/i.test(text)) {
    return "Your sign-in expired. Sign out and sign in again, then retry.";
  }
  if (/failed to fetch|networkerror|load failed/i.test(text)) {
    return "Could not reach Supabase. Check the Supabase URL and publishable key configured for this deployment.";
  }
  return error?.message || "The database request failed. Please try again.";
}

function databaseError(error) {
  const friendly = new Error(databaseErrorMessage(error));
  friendly.code = error?.code;
  friendly.cause = error;
  return friendly;
}

export async function savePracticeSession(client, userId, topic, result, stats) {
  const metrics = { ...(stats ?? {}) };
  delete metrics.annotated;
  const { data, error } = await client.from("practice_sessions").insert({
    id: result.requestId,
    user_id: userId,
    topic_id: String(topic.id ?? ""),
    topic_title: topic.title,
    topic_prompt: topic.prompt,
    topic_category: topic.category ?? "",
    topic_difficulty: topic.difficulty ?? "",
    transcript: result.transcript ?? "",
    duration_seconds: Math.round(result.durationSeconds ?? 0),
    metrics,
    metrics_version: 2,
  }).select("id").single();
  if (error && error.code !== "23505") throw databaseError(error);
  if (data?.id) return data.id;
  // A retry after an uncertain network result must not create another session.
  const existing = await client.from("practice_sessions").select("id")
    .eq("id", result.requestId).single();
  if (existing.error) throw databaseError(existing.error);
  return existing.data.id;
}

export async function saveSessionEvaluation(client, id, evaluation) {
  const { error } = await client.from("practice_sessions")
    .update({ ai_evaluation: evaluation }).eq("id", id).select("id").single();
  if (error) throw databaseError(error);
}

export async function getPracticeSessions(client) {
  const { data, error } = await client
    .from("practice_sessions")
    .select("id, topic_title, topic_prompt, topic_category, topic_difficulty, transcript, duration_seconds, created_at, metrics, metrics_version, ai_evaluation")
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) throw databaseError(error);
  return data;
}

export async function deletePracticeSession(client, id) {
  const { error } = await client.from("practice_sessions").delete().eq("id", id);
  if (error) throw databaseError(error);
}
