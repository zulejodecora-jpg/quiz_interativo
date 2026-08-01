import { createClient as createSupabaseClient } from '@supabase/supabase-js'

/**
 * Cliente Supabase com a service_role key: IGNORA TODAS AS POLICIES DE RLS.
 *
 * Use exclusivamente em Route Handlers e Server Actions — nunca em Client
 * Component, nunca em código que chegue ao navegador. É por aqui que gravamos
 * leads e eventos de visitantes anônimos.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceKey) {
    throw new Error(
      'Faltam NEXT_PUBLIC_SUPABASE_URL e/ou SUPABASE_SERVICE_ROLE_KEY. ' +
        'Cadastre na Vercel em Settings → Environment Variables e faça Redeploy.'
    )
  }

  return createSupabaseClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
}
