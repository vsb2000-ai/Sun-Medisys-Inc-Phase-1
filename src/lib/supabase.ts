import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SB_PROJECT_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SB_ANON_KEY || "";

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase credentials not configured. Backend features will not work.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
