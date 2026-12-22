import test from "node:test";
import assert from "node:assert/strict";
import { createHandler as createGeminiHandler } from "../api/transcribe-gemini.js";
import { createHandler as createGroqHandler } from "../api/transcribe-groq.js";

function responseFor(handler, overrides = {}) {
  const req = {
    method: "POST",
    headers: {
      host: "example.test",
      origin: "https://example.test",
      "x-gemini-api-key": "synthetic-gemini-key",
      "x-groq-api-key": "synthetic-groq-key",
    },
    body: {},
    ...overrides,
  };
  let status;
  let body;
  const res = {
    setHeader() {},
    status(value) { status = value; return this; },
    json(value) { body = value; return this; },
  };
  return handler(req, res).then(() => ({ status, body }));
}

test("Groq route validates requests and returns only transcript text and timestamps", async () => {
  let captured;
  const handler = createGroqHandler({
    fetchImpl: async (url, options) => {
      captured = { url, options };
      return {
        ok: true,
        json: async () => ({
          text: "A short answer.",
          segments: [{ start: 0.1, end: 1.3, text: "A short answer." }],
          secret: "provider metadata that should not be forwarded",
        }),
      };
    },
  });

  assert.equal((await responseFor(handler, { method: "GET" })).status, 405);
  assert.equal((await responseFor(handler, { headers: { host: "example.test" } })).body.error, "provider_not_configured");
  assert.equal((await responseFor(handler, {
    body: { audioBase64: "not base64", mimeType: "audio/webm" },
  })).status, 400);

  const result = await responseFor(handler, {
    body: { audioBase64: "YQ==", mimeType: "audio/webm;codecs=opus" },
  });
  assert.equal(result.status, 200);
  assert.equal(result.body.text, "A short answer.");
  assert.deepEqual(result.body.segments, [{ start: 0.1, end: 1.3, text: "A short answer." }]);
  assert.equal("secret" in result.body, false);
  assert.equal(captured.url, "https://api.groq.com/openai/v1/audio/transcriptions");
  assert.equal(captured.options.headers.Authorization, "Bearer synthetic-groq-key");
  assert.equal(captured.options.body.get("model"), "whisper-large-v3");
  assert.equal(captured.options.body.get("response_format"), "verbose_json");
});

test("Groq uses the server key by default and personal keys override it", async () => {
  let captured;
  let claimed;
  let claimCount = 0;
  const handler = createGroqHandler({
    env: { GROQ_API_KEY: "synthetic-server-groq" },
    claimUsage: async (params) => { claimCount++; claimed = params; return { status: "reserved" }; },
    fetchImpl: async (url, options) => {
      captured = { url, options };
      return { ok: true, json: async () => ({ text: "default key transcript" }) };
    },
  });
  const body = { audioBase64: "YQ==", mimeType: "audio/webm" };
  const defaultResult = await responseFor(handler, {
    headers: { host: "example.test", origin: "https://example.test", "x-real-ip": "203.0.113.11" },
    body,
  });
  assert.equal(defaultResult.status, 200);
  assert.equal(captured.options.headers.Authorization, "Bearer synthetic-server-groq");
  assert.equal(claimed.provider, "groq_transcription");
  assert.equal(claimed.limit, 5);

  const personalResult = await responseFor(handler, {
    headers: { host: "example.test", origin: "https://example.test", "x-groq-api-key": "personal-groq-key" },
    body,
  });
  assert.equal(personalResult.status, 200);
  assert.equal(captured.options.headers.Authorization, "Bearer personal-groq-key");
  assert.equal(claimCount, 1);
});

test("Groq route enforces a bounded audio upload and maps provider errors", async () => {
  const handler = createGroqHandler({
    fetchImpl: async () => ({ ok: false, status: 429 }),
  });
  assert.equal((await responseFor(handler, {
    body: { audioBase64: "A".repeat(3_500_001), mimeType: "audio/webm" },
  })).status, 413);
  assert.equal((await responseFor(handler, {
    body: { audioBase64: "YQ==", mimeType: "audio/webm" },
  })).body.error, "provider_rate_limited");
});

test("GUEST_API=false blocks unsigned-in transcription server keys while signed-in and BYO keys work", async () => {
  const env = {
    GROQ_API_KEY: "server-groq",
    GUEST_API: "false",
  };
  const groqHandler = createGroqHandler({
    env,
    verifyUser: async (req) => (req.headers.authorization === "Bearer valid"
      ? { status: "authenticated", user: { id: "u1" } }
      : { status: "guest", user: null }),
    fetchImpl: async () => ({ ok: true, json: async () => ({ text: "Signed in transcript" }) }),
  });

  const guestGroq = await responseFor(groqHandler, {
    headers: { host: "example.test", origin: "https://example.test" },
    body: { audioBase64: "YQ==", mimeType: "audio/webm" },
  });
  assert.equal(guestGroq.status, 401);
  assert.equal(guestGroq.body.error, "guest_api_disabled");

  const byoGroq = await responseFor(groqHandler, {
    body: { audioBase64: "YQ==", mimeType: "audio/webm" },
  });
  assert.equal(byoGroq.status, 200);

  const authedGroq = await responseFor(groqHandler, {
    headers: { host: "example.test", origin: "https://example.test", authorization: "Bearer valid" },
    body: { audioBase64: "YQ==", mimeType: "audio/webm" },
  });
  assert.equal(authedGroq.status, 200);
});

test("GUEST_API=true allows unsigned-in transcription using server keys even when Supabase guest quota is unavailable", async () => {
  const env = {
    GROQ_API_KEY: "server-groq",
    GUEST_API: "true",
  };
  const groqHandler = createGroqHandler({
    env,
    fetchImpl: async () => ({ ok: true, json: async () => ({ text: "Guest transcript" }) }),
  });

  const guestGroq = await responseFor(groqHandler, {
    headers: { host: "example.test", origin: "https://example.test", "x-real-ip": "203.0.113.51" },
    body: { audioBase64: "YQ==", mimeType: "audio/webm" },
  });
  assert.equal(guestGroq.status, 200);
  assert.equal(guestGroq.body.text, "Guest transcript");
});

test("Gemini Transcribe 1 route validates audio, parses word timestamps, and allows guest or personal keys", async () => {
  let captured;
  let claimed;
  const handler = createGeminiHandler({
    env: { GEMINI_API_KEY: "synthetic-server-gemini", GUEST_API: "true" },
    claimUsage: async (params) => { claimed = params; return { status: "reserved" }; },
    fetchImpl: async (url, options) => {
      captured = { url, options };
      return {
        ok: true,
        json: async () => ({
          candidates: [{
            content: {
              parts: [{
                text: "Clear speech.",
                audioTranscription: {
                  words: [
                    { word: "Clear", startOffset: "0.150s", endOffset: "0.450s" },
                    { word: "speech.", startOffset: "0.500s", endOffset: "0.950s" },
                  ],
                },
              }],
            },
          }],
        }),
      };
    },
  });

  assert.equal((await responseFor(handler, { method: "GET" })).status, 405);
  assert.equal((await responseFor(handler, {
    headers: { host: "example.test", origin: "https://attacker.test", "x-gemini-api-key": "k" },
    body: { audioBase64: "YQ==", mimeType: "audio/webm" },
  })).status, 403);

  const guestRes = await responseFor(handler, {
    headers: { host: "example.test", origin: "https://example.test", "x-real-ip": "203.0.113.70" },
    body: { audioBase64: "YQ==", mimeType: "audio/webm;codecs=opus" },
  });
  assert.equal(guestRes.status, 200);
  assert.equal(guestRes.body.text, "Clear speech.");
  assert.deepEqual(guestRes.body.segments, [
    { start: 0.15, end: 0.45, text: "Clear" },
    { start: 0.5, end: 0.95, text: "speech." },
  ]);
  assert.equal(claimed.provider, "gemini_live");
  assert.equal(captured.url, "https://generativelanguage.googleapis.com/v1beta/models/gemini-transcribe-1:generateContent");
  assert.equal(captured.options.headers["x-goog-api-key"], "synthetic-server-gemini");
  const sentBody = JSON.parse(captured.options.body);
  assert.equal(sentBody.contents[0].parts[0].inlineData.mimeType, "audio/webm");
  assert.equal(sentBody.generationConfig.audioTranscriptionConfig.mode, "VERBATIM");
  assert.equal(sentBody.generationConfig.audioTranscriptionConfig.wordTimestamp, true);

  const personalRes = await responseFor(handler, {
    body: { audioBase64: "YQ==", mimeType: "audio/wav" },
  });
  assert.equal(personalRes.status, 200);
  assert.equal(captured.options.headers["x-goog-api-key"], "synthetic-gemini-key");
});

test("Gemini Transcribe 1 respects GUEST_API=false and forwards safe error detail", async () => {
  const disabledHandler = createGeminiHandler({
    env: { GEMINI_API_KEY: "server-gemini", GUEST_API: "false" },
    verifyUser: async () => ({ status: "guest", user: null }),
  });
  const blocked = await responseFor(disabledHandler, {
    headers: { host: "example.test", origin: "https://example.test" },
    body: { audioBase64: "YQ==", mimeType: "audio/webm" },
  });
  assert.equal(blocked.status, 401);
  assert.equal(blocked.body.error, "guest_api_disabled");

  const errorHandler = createGeminiHandler({
    env: { GEMINI_API_KEY: "server-gemini", GUEST_API: "true" },
    fetchImpl: async () => ({
      ok: false,
      status: 403,
      json: async () => ({ error: { message: "Model gemini-transcribe-1 requires allowlist" } }),
    }),
  });
  const errRes = await responseFor(errorHandler, {
    headers: { host: "example.test", origin: "https://example.test", "x-real-ip": "203.0.113.71" },
    body: { audioBase64: "YQ==", mimeType: "audio/webm" },
  });
  assert.equal(errRes.status, 502);
  assert.equal(errRes.body.error, "model_unavailable");
  assert.match(errRes.body.detail, /allowlist/);
});
