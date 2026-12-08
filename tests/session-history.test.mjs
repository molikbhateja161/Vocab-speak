import test from "node:test";
import assert from "node:assert/strict";
import { databaseErrorMessage, savePracticeSession } from "../src/lib/sessionHistory.js";

test("database errors give actionable setup guidance", () => {
  for (const error of [
    { code: "PGRST204", message: "Could not find the 'metrics' column of 'practice_sessions' in the schema cache" },
    { code: "42P01", message: 'relation "public.practice_sessions" does not exist' },
    { code: "PGRST205", message: "Could not find the table 'public.practice_sessions' in the schema cache" },
  ]) assert.match(databaseErrorMessage(error), /supabase\/schema\.sql/);
  assert.match(databaseErrorMessage({ code: "42501", message: "permission denied for table practice_sessions" }), /policies and grants/);
  assert.match(databaseErrorMessage({ message: "Failed to fetch" }), /Could not reach Supabase/);
  assert.equal(databaseErrorMessage({ message: "Something else" }), "Something else");
});

test("saving a session surfaces a friendly schema error and keeps duplicate saves idempotent", async () => {
  const failing = { from: () => ({ insert: () => ({ select: () => ({ single: async () => ({
    data: null, error: { code: "PGRST204", message: "Could not find the 'metrics' column in the schema cache" },
  }) }) }) }) };
  const result = { requestId: "11111111-1111-4111-8111-111111111111", transcript: "hello", durationSeconds: 3 };
  await assert.rejects(savePracticeSession(failing, "user", { id: 1, title: "Topic" }, result, {}), /supabase\/schema\.sql/);

  const duplicate = { from: () => ({
    insert: () => ({ select: () => ({ single: async () => ({ data: null, error: { code: "23505", message: "duplicate" } }) }) }),
    select: () => ({ eq: () => ({ single: async () => ({ data: { id: result.requestId }, error: null }) }) }),
  }) };
  assert.equal(await savePracticeSession(duplicate, "user", { id: 1, title: "Topic" }, result, {}), result.requestId);
});
