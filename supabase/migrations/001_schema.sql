-- ═══════════════════════════════════════════════════════════
-- QUIZZES
-- ═══════════════════════════════════════════════════════════
create table if not exists quizzes (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  title         text not null default 'Novo Quiz',
  slug          text not null unique,
  published     boolean not null default false,
  quiz_data     jsonb,               -- { version, pages[], settings }
  views_count   int not null default 0,
  meta_title       text,
  meta_description text,
  og_image_url     text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists idx_quizzes_user on quizzes(user_id);
create index if not exists idx_quizzes_slug on quizzes(slug);

-- ═══════════════════════════════════════════════════════════
-- LEADS — uma linha por sessão de quiz
-- ═══════════════════════════════════════════════════════════
create table if not exists quiz_leads (
  id               uuid primary key default gen_random_uuid(),
  quiz_id          uuid not null references quizzes(id) on delete cascade,
  user_id          uuid not null references auth.users(id) on delete cascade,
  started_at       timestamptz not null default now(),
  last_activity_at timestamptz not null default now(),
  status           text not null default 'in_progress'
                   check (status in ('in_progress','completed','abandoned')),
  current_page_id  text,
  score            int  not null default 0,
  result_shown     text,
  answers          jsonb not null default '{}',
  name             text,
  email            text,
  phone            text,
  utm_source       text,
  utm_medium       text,
  utm_campaign     text
);

create index if not exists idx_leads_quiz    on quiz_leads(quiz_id);
create index if not exists idx_leads_user    on quiz_leads(user_id);
create index if not exists idx_leads_started on quiz_leads(started_at desc);

-- ═══════════════════════════════════════════════════════════
-- EVENTOS — rastreio granular de cada interação
-- ═══════════════════════════════════════════════════════════
create table if not exists quiz_lead_events (
  id         uuid primary key default gen_random_uuid(),
  lead_id    uuid not null references quiz_leads(id) on delete cascade,
  quiz_id    uuid not null references quizzes(id) on delete cascade,
  user_id    uuid not null references auth.users(id) on delete cascade,
  page_id    text not null,
  block_id   text,
  event_type text not null check (event_type in (
    'page_viewed','choice_selected','text_entered',
    'button_clicked','form_submitted','quiz_completed'
  )),
  value      jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists idx_events_lead on quiz_lead_events(lead_id);
create index if not exists idx_events_quiz on quiz_lead_events(quiz_id);

-- ═══════════════════════════════════════════════════════════
-- LOG DE WEBHOOKS
-- ═══════════════════════════════════════════════════════════
create table if not exists quiz_webhook_logs (
  id          uuid primary key default gen_random_uuid(),
  quiz_id     uuid not null references quizzes(id) on delete cascade,
  lead_id     uuid references quiz_leads(id) on delete set null,
  block_id    text not null,
  url         text not null,
  status_code int,
  success     boolean not null default false,
  error       text,
  created_at  timestamptz not null default now()
);

create index if not exists idx_webhook_logs_quiz on quiz_webhook_logs(quiz_id);

-- ═══════════════════════════════════════════════════════════
-- RLS
-- ═══════════════════════════════════════════════════════════
alter table quizzes           enable row level security;
alter table quiz_leads        enable row level security;
alter table quiz_lead_events  enable row level security;
alter table quiz_webhook_logs enable row level security;

-- Dono gerencia seus próprios quizzes
create policy "quizzes_owner" on quizzes
  for all using (user_id = auth.uid());

-- Qualquer um lê quiz publicado (a página pública precisa disso)
create policy "quizzes_public_read" on quizzes
  for select using (published = true);

-- Dono lê e apaga seus leads
create policy "leads_owner_select" on quiz_leads
  for select using (user_id = auth.uid());
create policy "leads_owner_delete" on quiz_leads
  for delete using (user_id = auth.uid());

create policy "events_owner_select" on quiz_lead_events
  for select using (user_id = auth.uid());
create policy "events_owner_delete" on quiz_lead_events
  for delete using (user_id = auth.uid());

create policy "webhook_logs_owner_select" on quiz_webhook_logs
  for select using (
    quiz_id in (select id from quizzes where user_id = auth.uid())
  );

-- ═══════════════════════════════════════════════════════════
-- RPC atômico para contar visualizações
-- ═══════════════════════════════════════════════════════════
create or replace function increment_quiz_views(p_quiz_id uuid)
returns void language sql security definer as $$
  update quizzes set views_count = views_count + 1 where id = p_quiz_id;
$$;
