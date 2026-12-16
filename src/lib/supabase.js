import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY;

// createClient throws when given undefined values, which would crash the
// entire React tree before anything renders. Provide placeholders so the
// app boots; sign-in stays broken until the env vars are set.
export const supabase =
  url && anon
    ? createClient(url, anon, {
        auth: { persistSession: true, autoRefreshToken: true },
      })
    : null;
