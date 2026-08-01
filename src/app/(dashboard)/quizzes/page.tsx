import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'

export const metadata = { title: 'Meus quizzes · Construtor de Quiz' }

// Depende de cookie de sessão — nunca pode ser pré-renderizada no build.
export const dynamic = 'force-dynamic'

async function signOut() {
  'use server'
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}

/**
 * Placeholder da Fase 1 — a lista de quizzes, a sidebar e o CRUD chegam na
 * Fase 2. Aqui só confirmamos que a sessão atravessou o middleware.
 */
export default async function QuizzesPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <div className="rounded-sm border border-line bg-slate">
        <div className="rule-strip-lit" />
        <div className="space-y-6 p-8">
          <div>
            <p className="font-display text-[11px] uppercase tracking-[0.3em] text-pulse">
              Fase 1 concluída
            </p>
            <h1 className="mt-2 font-display text-2xl font-semibold">
              Fundação no ar
            </h1>
          </div>

          <p className="text-sm leading-relaxed text-muted">
            Sessão ativa como{' '}
            <span className="text-paper">{user.email}</span>. O banco, os
            clientes Supabase, os tipos e o middleware de sessão estão prontos.
            A lista de quizzes e o CRUD entram na Fase 2.
          </p>

          <form action={signOut}>
            <Button type="submit" variant="outline" size="sm">
              Sair
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
