import { createClient } from "@supabase/supabase-js";

// Hodnoty z .env.local (lokálně) / Vercel → Environment Variables (produkce).
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/** True, když je Supabase nastavené. Bez něj web běží s výchozím obsahem z content.ts. */
export const supabaseReady = Boolean(url && key);

export const supabase = createClient(url || "https://placeholder.supabase.co", key || "placeholder", {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});
