import test from "node:test";
import assert from "node:assert/strict";
import { evaluateTranscript } from "../src/lib/coach.js";
import { transcribeWithGroq } from "../src/lib/transcription.js";

test("guest coaching sends no authorization and supports a personal Gemini override", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    return {
      ok: true,
      json: async () => ({
        score: 90,
        onTopic: true,
        suggestions: ["Good example.", "Add a transition."],
        model: "test-model",
        rubricVersion: "test",
        requestId: "12345678-1234-4234-8234-123456789abc",
      }),
    };
  };
  try {
    await evaluateTranscript({
      supabase: null,
      transcript: "A sample answer.",
      topic: "A topic",
      topicPrompt: "Discuss the topic.",
      difficulty: "beginner",
      requestId: "12345678-1234-4234-8234-123456789abc",
    });
    assert.equal(calls[0].url, "/api/evaluate-session");
    assert.equal("Authorization" in calls[0].options.headers, false);
    assert.equal("X-Gemini-Api-Key" in calls[0].options.headers, false);

    await evaluateTranscript({
      supabase: null,
      transcript: "A sample answer.",
      topic: "A topic",
      topicPrompt: "Discuss the topic.",
      difficulty: "beginner",
      geminiApiKey: "personal-gemini-key",
      requestId: "12345678-1234-4234-8234-123456789abc",
    });
    assert.equal(calls[1].options.headers["X-Gemini-Api-Key"], "personal-gemini-key");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Groq transcription leaves the app default key to the server", async () => {
  const originalFetch = globalThis.fetch;
  let call;
  globalThis.fetch = async (url, options) => {
    call = { url, options };
    return { ok: true, json: async () => ({ text: "A sample transcript.", segments: [] }) };
  };
  try {
    const result = await transcribeWithGroq(new Blob(["audio"], { type: "audio/webm" }), "");
    assert.equal(result.transcript, "A sample transcript.");
    assert.equal(call.url, "/api/transcribe-groq");
    assert.equal("X-Groq-Api-Key" in call.options.headers, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
