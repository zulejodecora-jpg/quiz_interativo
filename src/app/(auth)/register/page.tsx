import { RegisterForm } from './register-form'

export const metadata = { title: 'Criar conta · Construtor de Quiz' }

export default function RegisterPage() {
  return (
    <div className="space-y-8">
      <header>
        <h2 className="font-display text-2xl font-semibold">Criar conta</h2>
        <p className="mt-1 text-sm text-muted">
          E-mail e senha. Leva menos de um minuto.
        </p>
      </header>

      <RegisterForm />
    </div>
  )
}
