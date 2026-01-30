import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Eğer anahtarlar boşsa konsola hata basması için:
if (!supabaseUrl || !supabaseAnonKey) {
    console.error("HATA: .env.local dosyasındaki bilgiler eksik!");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)