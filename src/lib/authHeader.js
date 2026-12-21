// Reads optional Supabase Bearer token without importing the Vite-only client,
// keeping utility modules runnable directly inside Node unit tests.
export async function optionalAuthHeaders(supabase) {
  try {
    const session = await supabase?.auth?.getSession?.();
    const token = session?.data?.session?.access_token;
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
}
