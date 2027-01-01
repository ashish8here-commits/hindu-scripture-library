-- Daily Mantra Path: one row per completed devotional practice session.
-- Apply this migration in the Supabase SQL Editor after reviewing it.

create table if not exists public.mantra_practice_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  practice_id text not null check (
    practice_id in ('gayatri','mahamrityunjaya','om','hare-krishna','hanuman-chalisa')
  ),
  repetition_count integer not null check (repetition_count between 1 and 108),
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  practice_date date not null default (current_date),
  completed_at timestamptz not null default now(),
  constraint hanuman_chalisa_single_recitation check (
    practice_id <> 'hanuman-chalisa' or repetition_count = 1
  )
);

create index if not exists mantra_practice_sessions_user_date_idx
  on public.mantra_practice_sessions (user_id, practice_date desc);

alter table public.mantra_practice_sessions enable row level security;

drop policy if exists "Users can read their own mantra sessions"
  on public.mantra_practice_sessions;
create policy "Users can read their own mantra sessions"
  on public.mantra_practice_sessions
  for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Users can insert their own mantra sessions"
  on public.mantra_practice_sessions;
create policy "Users can insert their own mantra sessions"
  on public.mantra_practice_sessions
  for insert to authenticated
  with check (user_id = (select auth.uid()));

grant select, insert on public.mantra_practice_sessions to authenticated;
revoke update, delete on public.mantra_practice_sessions from anon, authenticated;
