-- Reader Opinions: independent likes and registered-user comments.
-- Apply in Supabase SQL Editor after the existing reader_opinions migration.

create table if not exists public.reader_opinion_likes (
  id uuid primary key default gen_random_uuid(),
  reader_opinion_id uuid not null references public.reader_opinions(id) on delete cascade,
  visitor_key text not null check (char_length(visitor_key) between 20 and 100),
  created_at timestamptz not null default now(),
  unique(reader_opinion_id, visitor_key)
);

create index if not exists reader_opinion_likes_opinion_idx
  on public.reader_opinion_likes(reader_opinion_id);

create table if not exists public.reader_opinion_comments (
  id uuid primary key default gen_random_uuid(),
  reader_opinion_id uuid not null references public.reader_opinions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  parent_id uuid references public.reader_opinion_comments(id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 10000),
  status text not null default 'approved' check (status in ('approved','hidden')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists reader_opinion_comments_opinion_idx
  on public.reader_opinion_comments(reader_opinion_id, created_at);
create index if not exists reader_opinion_comments_parent_idx
  on public.reader_opinion_comments(parent_id);

-- The admin-check helper is used by policies evaluated for anonymous readers.
grant execute on function public.is_opinion_admin() to anon, authenticated;

alter table public.reader_opinion_likes enable row level security;
alter table public.reader_opinion_comments enable row level security;

drop policy if exists "Public can read reader opinion likes" on public.reader_opinion_likes;
create policy "Public can read reader opinion likes"
  on public.reader_opinion_likes for select to anon, authenticated
  using (true);

drop policy if exists "Visitors can like approved reader opinions" on public.reader_opinion_likes;
create policy "Visitors can like approved reader opinions"
  on public.reader_opinion_likes for insert to anon, authenticated
  with check (
    exists (
      select 1 from public.reader_opinions r
      where r.id = reader_opinion_id and r.status = 'approved'
    )
  );

drop policy if exists "Readers see approved opinion comments" on public.reader_opinion_comments;
create policy "Readers see approved opinion comments"
  on public.reader_opinion_comments for select to anon, authenticated
  using (
    status = 'approved'
    or user_id = (select auth.uid())
    or public.is_opinion_admin()
  );

drop policy if exists "Signed-in readers comment on approved opinions" on public.reader_opinion_comments;
create policy "Signed-in readers comment on approved opinions"
  on public.reader_opinion_comments for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and status = 'approved'
    and exists (
      select 1 from public.reader_opinions r
      where r.id = reader_opinion_id and r.status = 'approved'
    )

  );

create or replace function public.guard_reader_opinion_comment_parent()
returns trigger
language plpgsql
security definer
set search_path = ''
as $
begin
  if new.parent_id is not null and not exists (
    select 1 from public.reader_opinion_comments p
    where p.id = new.parent_id
      and p.reader_opinion_id = new.reader_opinion_id
      and p.status = 'approved'
  ) then
    raise exception 'A reply must reference an approved comment on the same reader opinion';
  end if;
  return new;
end;
$;

drop trigger if exists reader_opinion_comment_parent_guard on public.reader_opinion_comments;
create trigger reader_opinion_comment_parent_guard
before insert or update of parent_id, reader_opinion_id
on public.reader_opinion_comments
for each row execute function public.guard_reader_opinion_comment_parent();

create or replace function public.guard_reader_opinion_comment_updates()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not public.is_opinion_admin() then
    if new.reader_opinion_id <> old.reader_opinion_id
       or new.user_id <> old.user_id
       or new.parent_id is distinct from old.parent_id
       or new.status <> old.status then
      raise exception 'Readers may only edit the text of their own comments';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists reader_opinion_comment_update_guard on public.reader_opinion_comments;
create trigger reader_opinion_comment_update_guard
before update on public.reader_opinion_comments
for each row execute function public.guard_reader_opinion_comment_updates();

drop policy if exists "Readers edit own reader opinion comments" on public.reader_opinion_comments;
create policy "Readers edit own reader opinion comments"
  on public.reader_opinion_comments for update to authenticated
  using (user_id = (select auth.uid()) or public.is_opinion_admin())
  with check (user_id = (select auth.uid()) or public.is_opinion_admin());

drop policy if exists "Readers delete own reader opinion comments or admins moderate" on public.reader_opinion_comments;
create policy "Readers delete own reader opinion comments or admins moderate"
  on public.reader_opinion_comments for delete to authenticated
  using (user_id = (select auth.uid()) or public.is_opinion_admin());

drop policy if exists "Admins manage reader opinion comments" on public.reader_opinion_comments;
create policy "Admins manage reader opinion comments"
  on public.reader_opinion_comments for all to authenticated
  using (public.is_opinion_admin())
  with check (public.is_opinion_admin());

grant select, insert on public.reader_opinion_likes to anon, authenticated;
grant select, insert, update, delete on public.reader_opinion_comments to authenticated;
grant select on public.reader_opinion_comments to anon;
