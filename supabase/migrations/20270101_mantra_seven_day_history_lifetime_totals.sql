-- Daily Mantra Sadhna: retain seven calendar days of session detail,
-- while preserving cumulative lifetime repetition totals separately.

create table if not exists public.mantra_practice_totals (
  user_id uuid not null references auth.users(id) on delete cascade,
  practice_id text not null check (
    practice_id in ('gayatri','mahamrityunjaya','om','hare-krishna','hanuman-chalisa')
  ),
  total_count bigint not null default 0 check (total_count >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, practice_id)
);

alter table public.mantra_practice_totals enable row level security;

drop policy if exists "Users can read their own mantra totals"
  on public.mantra_practice_totals;
create policy "Users can read their own mantra totals"
  on public.mantra_practice_totals
  for select to authenticated
  using (user_id = (select auth.uid()));

grant select on public.mantra_practice_totals to authenticated;
revoke insert, update, delete on public.mantra_practice_totals from anon, authenticated;

-- Rebuild lifetime totals from every session before pruning old session detail.
insert into public.mantra_practice_totals (user_id, practice_id, total_count, updated_at)
select user_id, practice_id, coalesce(sum(repetition_count), 0), now()
from public.mantra_practice_sessions
group by user_id, practice_id
on conflict (user_id, practice_id) do update
set total_count = excluded.total_count,
    updated_at = now();

-- Hanuman Chalisa repetition_count represents complete recitations (1, 7, 21, 100),
-- not individual verses. Remove the earlier one-recitation-only constraint.
alter table public.mantra_practice_sessions
  drop constraint if exists hanuman_chalisa_single_recitation;

create or replace function public.record_mantra_practice_and_prune_history()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.mantra_practice_totals (user_id, practice_id, total_count, updated_at)
  values (new.user_id, new.practice_id, new.repetition_count, now())
  on conflict (user_id, practice_id) do update
  set total_count = public.mantra_practice_totals.total_count + excluded.total_count,
      updated_at = now();

  -- India-local calendar date: retain today and the preceding six days.
  delete from public.mantra_practice_sessions
  where user_id = new.user_id
    and practice_date < ((now() at time zone 'Asia/Kolkata')::date - 6);

  return new;
end;
$$;

drop trigger if exists record_mantra_practice_and_prune_history
  on public.mantra_practice_sessions;

create trigger record_mantra_practice_and_prune_history
after insert on public.mantra_practice_sessions
for each row
execute function public.record_mantra_practice_and_prune_history();

-- Prune existing expired session details only after lifetime totals are safely backfilled.
delete from public.mantra_practice_sessions
where practice_date < ((now() at time zone 'Asia/Kolkata')::date - 6);

revoke all on function public.record_mantra_practice_and_prune_history() from public;


-- Run cleanup daily at 00:00 India time (18:30 UTC), including for
-- users who have not started a new session recently.
create extension if not exists pg_cron with schema pg_catalog;

select cron.unschedule(jobid)
from cron.job
where jobname = 'prune-old-mantra-practice-history';

select cron.schedule(
  'prune-old-mantra-practice-history',
  '30 18 * * *',
  $job$
    delete from public.mantra_practice_sessions
    where practice_date < ((now() at time zone 'Asia/Kolkata')::date - 6);
  $job$
);
