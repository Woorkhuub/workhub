import { createBrowserClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Missing Supabase env variables. Sjekk at NEXT_PUBLIC_SUPABASE_URL og ' +
    'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY finnes i .env.local'
  )
}

export const createClient = () => 
  createBrowserClient(supabaseUrl, supabaseKey)