-- ARA 56: user-owned preparation data.
-- Enable Supabase Auth in the project before using cloud sync.
create table if not exists public.study_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  exam_name text not null,
  exam_date date,
  preferences jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null,
  planned_minutes integer not null default 45 check (planned_minutes > 0),
  completed_at timestamptz,
  reflection text,
  created_at timestamptz not null default now()
);

create table if not exists public.question_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question_key text not null,
  subject text not null,
  is_correct boolean not null,
  answered_at timestamptz not null default now()
);

create table if not exists public.review_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null,
  prompt text not null,
  explanation text not null,
  next_review_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.essay_drafts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  prompt text,
  body text not null default '',
  self_review jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.study_profiles enable row level security;
alter table public.study_sessions enable row level security;
alter table public.question_attempts enable row level security;
alter table public.review_cards enable row level security;
alter table public.essay_drafts enable row level security;

create policy "Users manage their own study profile" on public.study_profiles
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own study sessions" on public.study_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own question attempts" on public.question_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own review cards" on public.review_cards
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own essay drafts" on public.essay_drafts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
