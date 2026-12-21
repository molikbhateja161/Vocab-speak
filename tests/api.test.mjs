import test from "node:test";
import assert from "node:assert/strict";
import { createHandler } from "../api/evaluate-session.js";

const requestId = "12345678-1234-4234-8234-123456789abc";
function setup() {
  const env = {
    SUPABASE_URL: "https://example.invalid",
    SUPABASE_PUBLISHABLE_KEY: "synthetic-public",
    SUPABASE_SERVICE_ROLE_KEY: "synthetic-server",
    GEMINI_API_KEY: "synthetic-provider",
  };
  const calls = [];
  const fetches = [];
  const controls = {
    reservation: { status: "reserved", rotation: 1 },
    responses: [{ ok: true, status: 200, json: async () => ({
      candidates: [{ content: { parts: [{ text: JSON.stringify({
        score: 96, onTopic: false, suggestions: ["Answer the prompt.", "Add an example."],
      }) }] } }],
    }) }],
  };
  const handler = createHandler({
    env,
    makeClient: () => ({
      auth: { getUser: async () => ({ data: { user: { id: "test-user" } } }) },
      rpc: async (name, params) => {
        calls.push({ name, params });
        return { data: name.startsWith("reserve") ? controls.reservation : null, error: null };
      },
    }),
    fetchImpl: async (url, options) => {
      fetches.push({ url, options });
      return controls.responses.shift();
    },
  });
  const req = {
    method: "POST",
    headers: { authorization: "Bearer synthetic", host: "example.invalid", origin: "https://example.invalid" },
    body: { requestId, transcript: "A sample answer", topic: "A topic", topicPrompt: "", difficulty: "beginner" },
  };
  async function run(overrides = {}) {
    let status, body;
    await handler({ ...req, ...overrides }, {
      setHeader() {},
      status(value) { status = value; return this; },
      json(value) { body = value; return this; },
    });
    return { status, body };
  }
  return { env, calls, fetches, controls, req, run };
}

test("rejects bad method, origin, missing guest identity, ID, and oversized text before provider access", async () => {
  const s = setup();
  assert.equal((await s.run({ method: "GET" })).status, 405);
  assert.equal((await s.run({ headers: {} })).body.error, "usage_limit_not_configured");
  assert.equal((await s.run({ headers: { ...s.req.headers, origin: "https://other.invalid" } })).status, 403);
  assert.equal((await s.run({ body: { ...s.req.body, requestId: "bad" } })).status, 400);
  assert.equal((await s.run({ body: { ...s.req.body, transcript: "x".repeat(12001) } })).status, 413);
  assert.equal(s.fetches.length, 0);
});

test("reads model configuration at request time and clamps off-topic output", async () => {
  const s = setup();
  s.env.GEMINI_MODEL = "configured-later";
  const response = await s.run();
  assert.equal(response.status, 200);
  assert.equal(response.body.score, 35);
  assert.equal(response.body.model, "configured-later");
  assert.equal(response.body.requestId, requestId);
  assert.ok(s.fetches[0].url.includes("configured-later"));
  assert.equal(s.fetches[0].options.headers["x-goog-api-key"], "synthetic-provider");
  assert.equal(s.calls.at(-1).params.p_result.score, 35);
});

test("personal Gemini key overrides the server default", async () => {
  const s = setup();
  const response = await s.run({
    headers: { ...s.req.headers, "x-gemini-api-key": "personal-provider-key" },
  });
  assert.equal(response.status, 200);
  assert.equal(s.fetches[0].options.headers["x-goog-api-key"], "personal-provider-key");
});

test("guests use the server Gemini key and receive hashed-IP quotas", async () => {
  const s = setup();
  const response = await s.run({
    headers: { host: "example.invalid", origin: "https://example.invalid", "x-real-ip": "203.0.113.8" },
  });
  assert.equal(response.status, 200);
  const reserve = s.calls.find((call) => call.name === "reserve_guest_ai_coaching_request");
  assert.match(reserve.params.p_guest_hash, /^[0-9a-f]{64}$/);
  assert.equal("p_user_id" in reserve.params, false);
  assert.equal(s.fetches[0].options.headers["x-goog-api-key"], "synthetic-provider");
  assert.equal(s.calls.at(-1).name, "finish_guest_ai_coaching_request");
});

test("cached and pending duplicate requests do not call Gemini", async () => {
  const s = setup();
  s.controls.reservation = { status: "cached", result: { score: 70 } };
  assert.equal((await s.run()).body.score, 70);
  s.controls.reservation = { status: "pending" };
  assert.equal((await s.run()).status, 409);
  s.controls.reservation = { status: "limited" };
  assert.equal((await s.run()).status, 429);
  assert.equal(s.fetches.length, 0);
});

test("falls back to the second model without another quota reservation", async () => {
  const s = setup();
  s.env.GEMINI_MODEL = "primary,secondary";
  s.controls.responses.unshift({ ok: false, status: 429 });
  assert.equal((await s.run()).status, 200);
  assert.equal(s.fetches.length, 2);
  assert.ok(s.fetches[1].url.includes("secondary"));
  assert.equal(s.calls.filter((call) => call.name.startsWith("reserve")).length, 1);
});

test("failed provider requests are settled for refund", async () => {
  const s = setup();
  s.controls.responses = [{ ok: false, status: 429 }];
  assert.equal((await s.run()).status, 429);
  assert.equal(s.calls.at(-1).name, "finish_ai_coaching_request");
  assert.equal(s.calls.at(-1).params.p_result, null);
});

test("service role configuration is required and never sent to Gemini", async () => {
  const s = setup();
  delete s.env.SUPABASE_SERVICE_ROLE_KEY;
  assert.equal((await s.run()).status, 503);
  assert.equal(s.fetches.length, 0);
});

test("GUEST_API=false blocks unsigned-in coaching while allowing signed-in users", async () => {
  const s = setup();
  s.env.GUEST_API = "false";
  const guestRes = await s.run({
    headers: { host: "example.invalid", origin: "https://example.invalid", "x-real-ip": "203.0.113.99" },
  });
  assert.equal(guestRes.status, 401);
  assert.equal(guestRes.body.error, "guest_api_disabled");
  assert.equal(s.fetches.length, 0);

  const userRes = await s.run();
  assert.equal(userRes.status, 200);
});

test("GUEST_API=true allows unsigned-in coaching without Supabase service-role guest quota", async () => {
  const s = setup();
  s.env.GUEST_API = "true";
  delete s.env.SUPABASE_URL;
  delete s.env.SUPABASE_PUBLISHABLE_KEY;
  delete s.env.SUPABASE_SERVICE_ROLE_KEY;
  const response = await s.run({
    headers: { host: "example.invalid", origin: "https://example.invalid", "x-real-ip": "203.0.113.77" },
  });
  assert.equal(response.status, 200);
  assert.equal(s.fetches.length, 1);
  assert.equal(s.fetches[0].options.headers["x-goog-api-key"], "synthetic-provider");
});
