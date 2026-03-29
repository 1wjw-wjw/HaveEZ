import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://wiqqmfiwbtlgpjtdkwgy.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndpcXFtZml3YnRsZ3BqdGRrd2d5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ3NzAxMjgsImV4cCI6MjA5MDM0NjEyOH0.antr-vU-t2NHlIHHuWSaTZ7hPg1ZRMIza5JA3Z1vDMo';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
