import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl) {
  throw new Error(
    'NEXT_PUBLIC_SUPABASE_URL belum diatur. ' +
    'Tambahkan ke file .env.local (contoh: https://xxx.supabase.co)'
  );
}

if (!supabaseAnonKey) {
  throw new Error(
    'NEXT_PUBLIC_SUPABASE_ANON_KEY belum diatur. ' +
    'Tambahkan ke file .env.local (dapatkan dari Supabase Dashboard -> Project Settings -> API)'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
