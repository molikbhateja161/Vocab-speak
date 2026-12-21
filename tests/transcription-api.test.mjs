import test from "node:test";
import assert from "node:assert/strict";
import { createHandler as createLiveTokenHandler } from "../api/live-transcription-token.js";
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

test("Gemini Live token route checks method, origin, and caller-provided key", async () => {
  const calls = [];
  const handler = createLiveTokenHandler({
    now: () => 0,
    fetchImpl: async (url, options) => {
      calls.push({ url, options });
      return { ok: true, json: async () => ({ name: "auth_tokens/short-lived" }) };
    },
  });
  assert.equal((await responseFor(handler, { method: "GET" })).status, 405);
  assert.equal((await responseFor(handler, {
    headers: { host: "example.test", origin: "https://attacker.test", "x-gemini-api-key": "synthetic" },
  })).status, 403);
  assert.equal((await responseFor(handler, {
    headers: { host: "example.test", origin: "https://example.test" },
  })).body.error, "provider_not_configured");

  const result = await responseFor(handler);
  assert.equal(result.status, 200);
  assert.equal(result.body.token, "auth_tokens/short-lived");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://generativelanguage.googleapis.com/v1alpha/auth_tokens");
  assert.equal(calls[0].options.headers["x-goog-api-key"], "synthetic-gemini-key");
  const tokenConfig = JSON.parse(calls[0].options.body);
  assert.equal(tokenConfig.uses, 1);
  assert.equal(tokenConfig.liveConnectConstraints.model, "gemini-3.5-transcribe-live");
  assert.deepEqual(tokenConfig.liveConnectConstraints.config.responseModalities, ["TEXT"]);
});

test("Gemini Live uses the server key by default and enforces guest quota", async () => {
  let captured;
  let claimed;
  const handler = createLiveTokenHandler({
    env: { GEMINI_API_KEY: "synthetic-server-gemini" },
    now: () => 0,
    claimUsage: async (params) => { claimed = params; return { status: "reserved" }; },
    fetchImpl: async (url, options) => {
      captured = { url, options };
      return { ok: true, json: async () => ({ name: "auth_tokens/server-default" }) };
    },
  });
  const result = await responseFor(handler, {
    headers: { host: "example.test", origin: "https://example.test", "x-real-ip": "203.0.113.10" },
  });
  assert.equal(result.status, 200);
  assert.equal(captured.options.headers["x-goog-api-key"], "synthetic-server-gemini");
  assert.equal(claimed.provider, "gemini_live");
  assert.equal(claimed.limit, 20);
});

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
    GEMINI_API_KEY: "server-gemini",
    GROQ_API_KEY: "server-groq",
    GUEST_API: "false",
  };
  const liveHandler = createLiveTokenHandler({
    env,
    verifyUser: async (req) => (req.headers.authorization === "Bearer valid"
      ? { status: "authenticated", user: { id: "u1" } }
      : { status: "guest", user: null }),
    fetchImpl: async () => ({ ok: true, json: async () => ({ name: "auth_tokens/live-1" }) }),
  });
  const groqHandler = createGroqHandler({
    env,
    verifyUser: async (req) => (req.headers.authorization === "Bearer valid"
      ? { status: "authenticated", user: { id: "u1" } }
      : { status: "guest", user: null }),
    fetchImpl: async () => ({ ok: true, json: async () => ({ text: "Signed in transcript" }) }),
  });

  const guestLive = await responseFor(liveHandler, {
    headers: { host: "example.test", origin: "https://example.test" },
  });
  assert.equal(guestLive.status, 401);
  assert.equal(guestLive.body.error, "guest_api_disabled");

  const guestGroq = await responseFor(groqHandler, {
    headers: { host: "example.test", origin: "https://example.test" },
    body: { audioBase64: "YQ==", mimeType: "audio/webm" },
  });
  assert.equal(guestGroq.status, 401);
  assert.equal(guestGroq.body.error, "guest_api_disabled");

  const byoLive = await responseFor(liveHandler);
  assert.equal(byoLive.status, 200);

  const authedLive = await responseFor(liveHandler, {
    headers: { host: "example.test", origin: "https://example.test", authorization: "Bearer valid" },
  });
  assert.equal(authedLive.status, 200);

  const authedGroq = await responseFor(groqHandler, {
    headers: { host: "example.test", origin: "https://example.test", authorization: "Bearer valid" },
    body: { audioBase64: "YQ==", mimeType: "audio/webm" },
  });
  assert.equal(authedGroq.status, 200);
});

test("GUEST_API=true allows unsigned-in transcription using server keys even when Supabase guest quota is unavailable", async () => {
  const env = {
    GEMINI_API_KEY: "server-gemini",
    GROQ_API_KEY: "server-groq",
    GUEST_API: "true",
  };
  const liveHandler = createLiveTokenHandler({
    env,
    fetchImpl: async () => ({ ok: true, json: async () => ({ name: "auth_tokens/guest-live" }) }),
  });
  const groqHandler = createGroqHandler({
    env,
    fetchImpl: async () => ({ ok: true, json: async () => ({ text: "Guest transcript" }) }),
  });

  const guestLive = await responseFor(liveHandler, {
    headers: { host: "example.test", origin: "https://example.test", "x-real-ip": "203.0.113.50" },
  });
  assert.equal(guestLive.status, 200);
  assert.equal(guestLive.body.token, "auth_tokens/guest-live");

  const guestGroq = await responseFor(groqHandler, {
    headers: { host: "example.test", origin: "https://example.test", "x-real-ip": "203.0.113.51" },
    body: { audioBase64: "YQ==", mimeType: "audio/webm" },
  });
  assert.equal(guestGroq.status, 200);
  assert.equal(guestGroq.body.text, "Guest transcript");
});

test("Gemini Live token route forwards provider error details safely", async () => {
  const handler = createLiveTokenHandler({
    env: { GEMINI_API_KEY: "server-gemini", GUEST_API: "true" },
    fetchImpl: async () => ({
      ok: false,
      status: 403,
      json: async () => ({ error: { message: "Model gemini-3.5-transcribe-live not enabled for project" } }),
    }),
  });
  const res = await responseFor(handler, {
    headers: { host: "example.test", origin: "https://example.test", "x-real-ip": "203.0.113.52" },
  });
  assert.equal(res.status, 403);
  assert.equal(res.body.error, "model_unavailable");
  assert.match(res.body.detail, /not enabled/);
});
