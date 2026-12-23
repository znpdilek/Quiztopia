import { createClient } from "@supabase/supabase-js";

// anon key tarayıcıda görünmek üzere tasarlanmıştır; veriyi RLS politikaları korur.
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || "https://anijbpnrmiwxtubecxgf.supabase.co";
const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFuaWpicG5ybWl3eHR1YmVjeGdmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3MzY4NzYsImV4cCI6MjA5NDMxMjg3Nn0.N1oWWibtgB1Ib0rqUbN-Y96bENkSOpTmeuUF2rfa4Qs";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
