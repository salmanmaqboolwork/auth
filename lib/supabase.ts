"use client";

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(
  supabaseUrl || "https://cjzagssluqgtijshejer.supabase.co",
  supabaseAnonKey || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNqemFnc3NsdXFndGlqc2hlamVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI2MDY2MTAsImV4cCI6MjA1ODE4MjYxMH0.80zFsqFzicDzNowWcuyOiMH_fuVHRhpCfLMq8O1uqPk",
  {
  auth: {
    persistSession: true,
    autoRefreshToken: true
  }
}
);
