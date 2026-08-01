import { createBrowserClient } from '@supabase/ssr'

/**
 * Cliente Supabase para uso no navegador (Client Components).
 * Usa a chave anon — todas as regras de RLS continuam valendo.
 *
 * Chame dentro de handlers/effects, nunca no topo do módulo: durante o
 * prerender do build as variáveis podem não estar presentes.
 */
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    throw new Error(
      'Faltam NEXT_PUBLIC_SUPABASE_URL e/ou NEXT_PUBLIC_SUPABASE_ANON_KEY. ' +
        'Cadastre na Vercel em Settings → Environment Variables e faça Redeploy.'
    )
  }

  return createBrowserClient(url, anonKey)
}
