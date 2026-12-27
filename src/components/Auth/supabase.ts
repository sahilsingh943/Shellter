import { createClient } from '@supabase/supabase-js'

const url: string | undefined = import.meta.env.VITE_SUPABASE_URL
const key: string | undefined = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

/** Null until both values are in .env.local; the rest of the site works without them. */
export const supabase = url && key ? createClient(url, key) : null

/** Whether a Google or GitHub sign in is switched on in the project. */
export async function isProviderEnabled(id: string) {
  const response = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: key! } })
  const settings: { external?: Record<string, boolean> } = await response.json()
  return settings.external?.[id] === true
}
