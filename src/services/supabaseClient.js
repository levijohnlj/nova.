/**
 * Supabase Client Configuration & Security Gateway
 * 
 * NOTE: Only the public anon key is consumed in the browser client.
 * All write mutations are guarded by Supabase Row-Level Security (RLS) policies.
 * Never expose the service_role key in frontend client bundles.
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const getSupabaseConfig = () => ({
  configured: isSupabaseConfigured,
  url: supabaseUrl ? supabaseUrl.replace(/^(https?:\/\/[^.]+).*/, '$1***') : 'Not Configured (Demo Mode Active)'
});
