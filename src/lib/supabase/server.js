import { createClient } from "@supabase/supabase-js";

/**
 * Returns a Supabase client configured with the service role key.
 * This is for administrative database operations (bypassing RLS).
 * It is synchronous and does not require cookie storage.
 */
export function getSupabaseServerClient() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error("Missing Supabase server environment variables.");
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

/**
 * Returns a stateless Supabase client configured with the anon key.
 * Session cookies (`sb-access-token`, `sb-refresh-token`) are managed explicitly
 * in Server Actions so Server Components can safely read sessions without mutating cookies.
 */
export async function getSupabaseAuthClient() {
  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error("Missing Supabase server environment variables.");
  }

  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
