import { LoginForm } from './login-form'
import { SetupNotice } from '../setup-notice'

export const metadata = { title: 'Entrar · Construtor de Quiz' }

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; setup?: string }>
}) {
  const params = await searchParams

  // Só aceitamos caminho interno — evita open redirect via ?next=
  const next =
    params.next && params.next.startsWith('/') && !params.next.startsWith('//')
      ? params.next
      : '/quizzes'

  return (
    <div className="space-y-8">
      <header>
        <h2 className="font-display text-2xl font-semibold">Entrar</h2>
        <p className="mt-1 text-sm text-muted">Acesse o painel dos seus quizzes.</p>
      </header>

      {params.setup ? <SetupNotice /> : null}

      <LoginForm next={next} />
    </div>
  )
}
