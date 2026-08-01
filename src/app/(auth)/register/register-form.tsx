'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LoaderCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Field, Input } from '@/components/ui/field'
import { isValidEmail } from '@/lib/utils'

export function RegisterForm() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (busy) return

    if (!isValidEmail(email)) {
      setError('Informe um e-mail válido.')
      return
    }
    if (password.length < 6) {
      setError('A senha precisa ter ao menos 6 caracteres.')
      return
    }

    setBusy(true)
    setError(null)
    setNotice(null)

    try {
      const supabase = createClient()
      const { data, error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      })

      if (authError) {
        setError(authError.message)
        setBusy(false)
        return
      }

      // Com "Confirm email" desligado o Supabase já devolve sessão ativa.
      if (data.session) {
        router.replace('/quizzes')
        router.refresh()
        return
      }

      setNotice(
        'Conta criada. Confirme o e-mail que enviamos e depois faça login — ' +
          'ou desligue "Confirm email" em Supabase → Authentication → Providers.'
      )
      setBusy(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha inesperada ao criar a conta.')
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

        <Field label="Senha" hint="mínimo 6 caracteres">
          <Input
            type="password"
            autoComplete="new-password"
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

      {notice ? (
        <p className="rounded-sm border border-signal/40 bg-signal/10 px-3 py-2 text-sm text-signal">
          {notice}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={busy} className="w-full">
        {busy ? <LoaderCircle size={16} className="animate-spin" /> : null}
        {busy ? 'Criando…' : 'Criar conta'}
      </Button>

      <p className="text-sm text-muted">
        Já tem conta?{' '}
        <Link href="/login" className="text-paper underline underline-offset-4 hover:text-pulse">
          Entrar
        </Link>
      </p>
    </form>
  )
}
