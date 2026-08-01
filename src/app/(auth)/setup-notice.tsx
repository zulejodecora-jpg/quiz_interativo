import { TriangleAlert } from 'lucide-react'

/** Mostrado quando as variáveis do Supabase não chegaram ao build. */
export function SetupNotice() {
  return (
    <div className="flex gap-3 rounded-sm border border-warn/40 bg-warn/10 px-3 py-3 text-sm">
      <TriangleAlert size={18} className="mt-0.5 shrink-0 text-warn" />
      <div className="space-y-1">
        <p className="font-medium text-paper">Configuração pendente</p>
        <p className="text-muted">
          As variáveis do Supabase ainda não chegaram a este deploy. Cadastre-as
          na Vercel em Settings → Environment Variables e faça um Redeploy.
        </p>
      </div>
    </div>
  )
}
