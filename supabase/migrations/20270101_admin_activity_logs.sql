-- Admin activity audit log
-- Apply this migration in the Supabase SQL Editor.
-- Logs are append-only for application roles; only admins can read them.

create table if not exists public.admin_activity_logs (
  id uuid primary key default gen_random_uuid(),
  admin_user_id uuid not null,
  action text not null check (action in ('create', 'update', 'delete')),
  target_type text not null,
  target_id text,
  created_at timestamptz not null default now()
);

create index if not exists admin_activity_logs_created_at_idx
  on public.admin_activity_logs (created_at desc);

alter table public.admin_activity_logs enable row level security;

drop policy if exists "Admins can read activity logs" on public.admin_activity_logs;
create policy "Admins can read activity logs"
  on public.admin_activity_logs
  for select
  to authenticated
  using (public.is_opinion_admin());

revoke all on table public.admin_activity_logs from public, anon, authenticated;
grant select on table public.admin_activity_logs to authenticated;
grant insert on table public.admin_activity_logs to service_role;

create or replace function public.capture_admin_activity()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor uuid;
  v_row jsonb;
  v_action text;
begin
  v_actor := auth.uid();

  if v_actor is null or not exists (
    select 1
    from public.opinion_admins
    where user_id = v_actor
  ) then
    if TG_OP = 'DELETE' then
      return OLD;
    end if;
    return NEW;
  end if;

  if TG_OP = 'DELETE' then
    v_row := to_jsonb(OLD);
    v_action := 'delete';
  elsif TG_OP = 'INSERT' then
    v_row := to_jsonb(NEW);
    v_action := 'create';
  else
    if to_jsonb(NEW) is not distinct from to_jsonb(OLD) then
      return NEW;
    end if;
    v_row := to_jsonb(NEW);
    v_action := 'update';
  end if;

  insert into public.admin_activity_logs (
    admin_user_id,
    action,
    target_type,
    target_id
  )
  values (
    v_actor,
    v_action,
    TG_TABLE_NAME,
    coalesce(v_row ->> 'id', v_row ->> 'user_id')
  );

  if TG_OP = 'DELETE' then
    return OLD;
  end if;
  return NEW;
end;
$$;

revoke all on function public.capture_admin_activity() from public, anon, authenticated;

do $$
declare
  v_table text;
  v_tables text[] := array[
    'opinion_admins',
    'opinion_articles',
    'opinion_comments',
    'reader_opinions',
    'reader_opinion_comments',
    'scriptures',
    'text_sections',
    'verses',
    'translations'
  ];
begin
  foreach v_table in array v_tables loop
    if to_regclass('public.' || v_table) is not null then
      execute format(
        'drop trigger if exists capture_admin_activity on public.%I',
        v_table
      );
      execute format(
        'create trigger capture_admin_activity
         after insert or update or delete on public.%I
         for each row execute function public.capture_admin_activity()',
        v_table
      );
    end if;
  end loop;
end;
$$;
