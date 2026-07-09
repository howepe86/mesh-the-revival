import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { config, isSupabaseConfigured } from './config';

/**
 * Lazily-created Supabase client.
 *
 * Returns `null` when credentials aren't configured so the app keeps running on
 * local mock data. Import this anywhere you need direct DB/auth access:
 *
 *   const supabase = getSupabase();
 *   if (supabase) { ... }
 */
let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (client) return client;

  client = createClient(config.supabaseUrl!, config.supabaseAnonKey!, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });

  return client;
}
