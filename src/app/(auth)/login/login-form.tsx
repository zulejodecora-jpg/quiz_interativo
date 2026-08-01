'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LoaderCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Field, Input } from '@/components/ui/field'

export function LoginForm({ next }: { next: string }) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (busy) return

    setBusy(true)
    setError(null)

    try {
      const supabase = createClient()
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (authError) {
        setError(
          authError.message === 'Invalid login credentials'
            ? 'E-mail ou senha incorretos.'
            : authError.message
        )
        setBusy(false)
        return
      }

      router.replace(next)
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha inesperada ao entrar.')
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-4">
        <Field label="E-mail">
          <Input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="voce@exemplo.com"
          />
        </Field>

        <Field label="Senha">
          <Input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </Field>
      </div>

      {error ? (
        <p className="rounded-sm border border-pulse/40 bg-pulse/10 px-3 py-2 text-sm text-pulse">
          {error}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={busy} className="w-full">
        {busy ? <LoaderCircle size={16} className="animate-spin" /> : null}
        {busy ? 'Entrando…' : 'Entrar'}
      </Button>

      <p className="text-sm text-muted">
        Ainda não tem conta?{' '}
        <Link href="/register" className="text-paper underline underline-offset-4 hover:text-pulse">
          Criar conta
        </Link>
      </p>
    </form>
  )
}
