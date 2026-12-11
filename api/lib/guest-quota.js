import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { createClient } from "@supabase/supabase-js";

export function guestHashFromRequest(req, secret) {
  const header = req.headers?.["x-real-ip"];
  const address = typeof header === "string" ? header.trim() : req.socket?.remoteAddress || "";
  if (!isIP(address) || !secret) return "";
  return createHmac("sha256", secret).update(address).digest("hex");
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
