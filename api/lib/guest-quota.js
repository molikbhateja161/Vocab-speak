import { createHash, createHmac } from "node:crypto";
import { isIP } from "node:net";
import { createClient } from "@supabase/supabase-js";

const FALLBACK_MAX_KEYS = 2_000;
const fallbackProviderCounts = new Map();
const fallbackCoachingCounts = new Map();
const fallbackCoachingRequests = new Map();
let fallbackRotation = 0;

function utcDayKey() {
  return new Date().toISOString().slice(0, 10);
}

function pruneMapIfLarge(map, max = FALLBACK_MAX_KEYS) {
  if (map.size <= max) return;
  const excess = map.size - max;
  let removed = 0;
  for (const key of map.keys()) {
    map.delete(key);
    if (++removed >= excess) break;
  }
}

export function parseGuestApiState(env = process.env) {
  const raw = env?.GUEST_API ?? env?.GUEST_API_ENABLED ?? env?.VITE_GUEST_API;
  if (typeof raw !== "string") return { enabled: true, explicit: false };
  const normalized = raw.trim().toLowerCase();
  if (!normalized) return { enabled: true, explicit: false };
  if (["false", "0", "no", "off"].includes(normalized)) {
    return { enabled: false, explicit: true };
  }
  if (["true", "1", "yes", "on"].includes(normalized)) {
    return { enabled: true, explicit: true };
  }
  return { enabled: true, explicit: false };
}

export function isGuestApiEnabled(env = process.env) {
  return parseGuestApiState(env).enabled;
}

export async function verifyRequestUser(req, env = process.env, makeClient = createClient) {
  const authorization = typeof req?.headers?.authorization === "string"
    ? req.headers.authorization : "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7).trim() : "";
  if (!token) return { status: "guest", user: null };

  const url = env.SUPABASE_URL;
  const publicKey = env.SUPABASE_PUBLISHABLE_KEY || env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_ANON_KEY;
  if (!url || !publicKey) return { status: "config_missing", user: null };

  try {
    const authClient = makeClient(url, publicKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const { data, error } = await authClient.auth.getUser(token);
    if (error || !data?.user) return { status: "invalid", user: null };
    return { status: "authenticated", user: data.user };
  } catch {
    return { status: "unavailable", user: null };
  }
}

export function guestHashFromRequest(req, secret) {
  const header = req.headers?.["x-real-ip"];
  const address = typeof header === "string" ? header.trim() : req.socket?.remoteAddress || "";
  if (!isIP(address) || !secret) return "";
  return createHmac("sha256", secret).update(address).digest("hex");
}

function fallbackGuestKey(req) {
  const realIp = typeof req?.headers?.["x-real-ip"] === "string" ? req.headers["x-real-ip"].trim() : "";
  const forwarded = typeof req?.headers?.["x-forwarded-for"] === "string"
    ? req.headers["x-forwarded-for"].split(",")[0].trim() : "";
  const raw = realIp || forwarded || req?.socket?.remoteAddress || "local-guest";
  return createHash("sha256").update(raw).digest("hex");
}

export function claimFallbackProviderUsage({ req, provider, limit = 20 }) {
  const today = utcDayKey();
  const key = `${today}:${provider}:${fallbackGuestKey(req)}`;
  pruneMapIfLarge(fallbackProviderCounts);
  const current = fallbackProviderCounts.get(key) ?? 0;
  if (current >= limit) return { status: "limited" };
  fallbackProviderCounts.set(key, current + 1);
  return { status: "reserved" };
}

export function reserveFallbackCoaching({ req, requestId, fingerprint, limit = 5 }) {
  const today = utcDayKey();
  const guestKey = fallbackGuestKey(req);
  const reqKey = `${guestKey}:${requestId}`;
  const existing = fallbackCoachingRequests.get(reqKey);
  if (existing) {
    if (existing.fingerprint !== fingerprint) return { status: "conflict" };
    if (existing.status === "succeeded") return { status: "cached", result: existing.result };
    if (existing.status === "pending" && Date.now() - existing.updatedAt < 120_000) {
      return { status: "pending" };
    }
  }

  const countKey = `${today}:${guestKey}`;
  const count = fallbackCoachingCounts.get(countKey) ?? 0;
  if (count >= limit) return { status: "limited" };

  pruneMapIfLarge(fallbackCoachingCounts);
  pruneMapIfLarge(fallbackCoachingRequests);
  fallbackCoachingCounts.set(countKey, count + 1);
  fallbackCoachingRequests.set(reqKey, {
    fingerprint,
    status: "pending",
    usageDate: today,
    updatedAt: Date.now(),
    result: null,
  });
  fallbackRotation += 1;
  return { status: "reserved", rotation: fallbackRotation };
}

export function finishFallbackCoaching({ req, requestId, result }) {
  const reqKey = `${fallbackGuestKey(req)}:${requestId}`;
  const existing = fallbackCoachingRequests.get(reqKey);
  if (!existing || existing.status !== "pending") return;
  if (!result) {
    const countKey = `${existing.usageDate}:${fallbackGuestKey(req)}`;
    const prev = fallbackCoachingCounts.get(countKey) ?? 0;
    fallbackCoachingCounts.set(countKey, Math.max(0, prev - 1));
    fallbackCoachingRequests.set(reqKey, {
      ...existing,
      status: "failed",
      updatedAt: Date.now(),
      result: null,
    });
    return;
  }
  fallbackCoachingRequests.set(reqKey, {
    ...existing,
    status: "succeeded",
    updatedAt: Date.now(),
    result,
  });
}

export async function claimGuestProviderUsage({
  req,
  env = process.env,
  provider,
  limit,
  makeClient = createClient,
}) {
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SECRET_KEY;
  const guestHash = guestHashFromRequest(req, serviceKey);
  if (!guestHash || !env.SUPABASE_URL || !serviceKey) {
    return { status: "unavailable" };
  }
  try {
    const client = makeClient(env.SUPABASE_URL, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const { data, error } = await client.rpc("claim_guest_provider_usage", {
      p_guest_hash: guestHash,
      p_provider: provider,
      p_daily_limit: limit,
    });
    if (error) return { status: "unavailable" };
    return { status: data ? "reserved" : "limited" };
  } catch {
    return { status: "unavailable" };
  }
}
