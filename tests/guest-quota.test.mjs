import test from "node:test";
import assert from "node:assert/strict";
import {
  claimGuestProviderUsage,
  guestHashFromRequest,
  isGuestApiEnabled,
  parseGuestApiState,
} from "../api/lib/guest-quota.js";

test("GUEST_API parses true/false toggles and keeps default enabled cleanly", () => {
  assert.deepEqual(parseGuestApiState({}), { enabled: true, explicit: false });
  assert.deepEqual(parseGuestApiState({ GUEST_API: "true" }), { enabled: true, explicit: true });
  assert.deepEqual(parseGuestApiState({ GUEST_API: "FALSE" }), { enabled: false, explicit: true });
  assert.deepEqual(parseGuestApiState({ GUEST_API_ENABLED: "0" }), { enabled: false, explicit: true });
  assert.equal(isGuestApiEnabled({ GUEST_API: "no" }), false);
  assert.equal(isGuestApiEnabled({ GUEST_API: "on" }), true);
});

test("guest identifiers are keyed hashes and require a valid client IP", () => {
  const request = { headers: { "x-real-ip": "203.0.113.12" } };
  const first = guestHashFromRequest(request, "server-secret");
  assert.match(first, /^[0-9a-f]{64}$/);
  assert.equal(guestHashFromRequest(request, "server-secret"), first);
  assert.notEqual(guestHashFromRequest(request, "different-secret"), first);
  assert.equal(first.includes("203.0.113.12"), false);
  assert.equal(guestHashFromRequest({ headers: {} }, "server-secret"), "");
  assert.equal(guestHashFromRequest({ headers: { "x-real-ip": "not-an-ip" } }, "server-secret"), "");
});

test("provider quota claims send only the hashed guest identity to Supabase", async () => {
  let params;
  const result = await claimGuestProviderUsage({
    req: { headers: { "x-real-ip": "203.0.113.13" } },
    env: { SUPABASE_URL: "https://example.invalid", SUPABASE_SERVICE_ROLE_KEY: "synthetic-secret" },
    provider: "groq_transcription",
    limit: 5,
    makeClient: () => ({
      rpc: async (_name, values) => { params = values; return { data: true, error: null }; },
    }),
  });
  assert.deepEqual(result, { status: "reserved" });
  assert.match(params.p_guest_hash, /^[0-9a-f]{64}$/);
  assert.equal(params.p_guest_hash.includes("203.0.113.13"), false);
  assert.equal(params.p_provider, "groq_transcription");
  assert.equal(params.p_daily_limit, 5);
});

