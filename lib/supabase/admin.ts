import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import {
  SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY,
  SUPABASE_URL,
} from "./env";

/** Service-role client for admin/server-only operations. Bypasses RLS. */
export function createClient() {
  return createSupabaseClient(SUPABASE_URL!, SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Server-side read client. Prefers the service-role key when present,
 * otherwise falls back to the public anon key (RLS allows public reads).
 */
export function createReadClient() {
  const key = SUPABASE_SERVICE_ROLE_KEY || SUPABASE_ANON_KEY;
  return createSupabaseClient(SUPABASE_URL!, key!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
