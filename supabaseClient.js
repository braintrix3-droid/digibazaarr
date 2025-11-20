// supabaseClient.js
import { createClient } from '@supabase/supabase-js'

// Replace these with your actual keys 👇
const supabaseUrl = 'https://fuehcfxgnpmfertygora.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ1ZWhjZnhnbnBtZmVydHlnb3JhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2MzA4NTQsImV4cCI6MjA3NzIwNjg1NH0.LTB-hyRgGxZKTVWeJ7imN1UKid1QS62UrU1X1_v5INk'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
