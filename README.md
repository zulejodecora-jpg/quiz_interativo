# Construtor de Quiz Interativo

SaaS para montar quizzes de captura de leads: editor visual, página pública e
painel de leads com funil de abandono.

## Modo de trabalho

Este projeto **não roda localmente**. O fluxo é
**código → GitHub → Vercel → testar na URL pública**. Não existe `.env.local`.

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript) |
| Estilo | Tailwind CSS v4 |
| Banco + Auth | Supabase (`@supabase/supabase-js`, `@supabase/ssr`) |
| Drag and drop | `@dnd-kit/*` |
| Ícones | `lucide-react` |
| Gráficos | `recharts` |
| Deploy | Vercel |

Sem ORM. Sem Redux. O acesso ao banco é direto pelo cliente Supabase.

## Variáveis de ambiente (só na Vercel)

| Variável | Onde pegar |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Settings → API → anon public |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Settings → API → service_role |
| `NEXT_PUBLIC_APP_URL` | URL do projeto na Vercel |

A `service_role` ignora todas as policies de RLS: use apenas em Server Actions
e Route Handlers, nunca em componente client.

## Banco

O schema completo vive em `supabase/migrations/001_schema.sql` e é aplicado
manualmente pelo SQL Editor do Supabase.

Escrita pública (leads e eventos de visitantes anônimos) não usa policy de
INSERT público: passa por Route Handlers no servidor com a `service_role`.

## Estado atual

- **Fase 1 — Fundação:** concluída (clientes Supabase, tipos, migration,
  middleware de sessão, telas de login e registro).
- Fases 2 a 6: pendentes.
