import type { ReactNode } from 'react'

/**
 * Casca das telas de autenticação: trilho da marca à esquerda, formulário à
 * direita. Em telas estreitas o trilho vira um cabeçalho curto.
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="relative flex shrink-0 flex-col justify-between border-b border-line bg-slate px-6 py-6 md:w-[38%] md:max-w-md md:border-b-0 md:border-r md:px-10 md:py-12">
        <div className="rule-strip-lit absolute inset-x-0 top-0" />

        <div className="pt-4">
          <p className="font-display text-[13px] uppercase tracking-[0.3em] text-pulse">
            Construtor
          </p>
          <h1 className="mt-2 font-display text-3xl leading-tight font-semibold md:text-4xl">
            Quiz
            <br className="hidden md:block" /> Interativo
          </h1>
        </div>

        <p className="mt-8 hidden max-w-xs text-sm leading-relaxed text-muted md:block">
          Monte o funil de perguntas, publique o link e acompanhe onde cada lead
          parou de responder.
        </p>
      </aside>

      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </div>
  )
}
