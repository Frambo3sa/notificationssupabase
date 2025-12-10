import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://vnbymgytfucnhzdnrvub.supabase.co"; 
const SUPABASE_KEY = "sb_publishable_J9up21Ao5gbrmEQlSs3RuQ_i_3d8S23";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
