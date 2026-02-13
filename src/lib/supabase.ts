import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://uerviojakratgwjmlceu.supabase.co";
const supabaseAnonKey = "sb_publishable_gEapi6Bd_9I33hTTisOB5A_m2cIZfAI";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
