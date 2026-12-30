-- Personal reading history for signed-in DharmaJnana readers.
create table if not exists public.reading_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  scripture_id uuid not null,
  section_id uuid not null,
  scripture_title text not null,
  section_title text not null,
  language text not null default 'all',
  last_read_at timestamptz not null default now(),
  constraint reading_history_user_section_language_key
    unique (user_id, section_id, language)
);

create index if not exists reading_history_user_last_read_idx
  on public.reading_history (user_id, last_read_at desc);

alter table public.reading_history enable row level security;

drop policy if exists "Readers can view their own reading history" on public.reading_history;
create policy "Readers can view their own reading history"
  on public.reading_history for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Readers can add their own reading history" on public.reading_history;
create policy "Readers can add their own reading history"
  on public.reading_history for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists "Readers can update their own reading history" on public.reading_history;
create policy "Readers can update their own reading history"
  on public.reading_history for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "Readers can delete their own reading history" on public.reading_history;
create policy "Readers can delete their own reading history"
  on public.reading_history for delete to authenticated
  using (user_id = (select auth.uid()));

grant select, insert, update, delete on public.reading_history to authenticated;
