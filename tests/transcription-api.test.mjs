import test from "node:test";
import assert from "node:assert/strict";
import { createHandler as createGroqHandler } from "../api/transcribe-groq.js";

function responseFor(handler, overrides = {}) {
  const req = {
    method: "POST",
    headers: {
      host: "example.test",
      origin: "https://example.test",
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
  assert.equal(captured.options.body.get("model"), "whisper-large-v3-turbo");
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
