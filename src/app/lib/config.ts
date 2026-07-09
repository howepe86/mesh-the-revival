/**
 * Centralized runtime configuration.
 *
 * All environment access flows through here so the rest of the app never reads
 * `import.meta.env` directly. This makes it trivial to swap the demo (mock)
 * backend for a real one (Supabase) by only setting env vars.
 */

export const config = {
  appName: import.meta.env.VITE_APP_NAME ?? 'Mesh',
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL,
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
} as const;

/**
 * True when Supabase credentials are present. When false, the app runs entirely
 * on local mock data + localStorage (the current demo behavior).
 */
export const isSupabaseConfigured = Boolean(
  config.supabaseUrl && config.supabaseAnonKey,
);

/**
 * Which data backend the app should use. Extend this union as new providers are
 * added (e.g. 'firebase').
 */
export type DataBackend = 'local' | 'supabase';

export const activeBackend: DataBackend = isSupabaseConfigured
  ? 'supabase'
  : 'local';
