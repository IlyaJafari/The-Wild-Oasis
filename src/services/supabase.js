import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://zkwpyrjnbzuhysmcsadh.supabase.co";
const supabaseKey = `sb_publishable_7SHw6TRoDdRLwlxTgpDS1g_b1PypXt_`;
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
