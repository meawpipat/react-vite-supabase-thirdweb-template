import { createClient } from '@supabase/supabase-js'

// These environment variables should be set in your environment
// For development, you can create a .env.local file with:

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Enable auto refresh
    autoRefreshToken: true,
    // Persist session in localStorage
    persistSession: true,
    // Detect session from URL (useful for OAuth providers like Google)
    detectSessionInUrl: true
  }
})