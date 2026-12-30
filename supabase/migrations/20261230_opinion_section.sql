-- DharmaJnana Opinion section: initial Supabase schema
-- Run this file in the Supabase SQL Editor after reviewing it.
-- The administrator role is assigned manually to an existing auth.users UUID.
-- Never expose a service-role key in the browser.

create extension if not exists pgcrypto;

create table if not exists public.opinion_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_opinion_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.opinion_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_opinion_admin() from public;
grant execute on function public.is_opinion_admin() to authenticated;

create table if not exists public.opinion_articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  category text not null,
  cover_image_url text,
  content_html text not null default '',
  content_hi text,
  content_en text,
  status text not null default 'draft'
    check (status in ('draft','published','archived')),
  published_at timestamptz,
  updated_at timestamptz not null default now(),
  view_count bigint not null default 0 check (view_count >= 0),
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create index if not exists opinion_articles_public_idx
  on public.opinion_articles(status, published_at desc);
create index if not exists opinion_articles_category_idx
  on public.opinion_articles(category, published_at desc);

create table if not exists public.opinion_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  avatar_url text,
  updated_at timestamptz not null default now()
);

create table if not exists public.opinion_comments (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.opinion_articles(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  parent_id uuid references public.opinion_comments(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 10000),
  status text not null default 'pending' check (status in ('pending','approved','hidden')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists opinion_comments_article_idx
  on public.opinion_comments(article_id, created_at);
create index if not exists opinion_comments_parent_idx
  on public.opinion_comments(parent_id);

create table if not exists public.opinion_likes (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.opinion_articles(id) on delete cascade,
  visitor_key text not null check (char_length(visitor_key) between 20 and 100),
  created_at timestamptz not null default now(),
  unique(article_id, visitor_key)
);

alter table public.opinion_admins enable row level security;
alter table public.opinion_articles enable row level security;
alter table public.opinion_profiles enable row level security;
alter table public.opinion_comments enable row level security;
alter table public.opinion_likes enable row level security;

drop policy if exists "Admins can read admin assignments" on public.opinion_admins;
create policy "Admins can read admin assignments"
  on public.opinion_admins for select to authenticated
  using (user_id = (select auth.uid()) or public.is_opinion_admin());

drop policy if exists "Public can read published and archived opinions" on public.opinion_articles;
create policy "Public can read published and archived opinions"
  on public.opinion_articles for select to anon, authenticated
  using (status in ('published','archived') or public.is_opinion_admin());

drop policy if exists "Admins manage opinions" on public.opinion_articles;
create policy "Admins manage opinions"
  on public.opinion_articles for all to authenticated
  using (public.is_opinion_admin())
  with check (public.is_opinion_admin());

drop policy if exists "Profiles visible to readers" on public.opinion_profiles;
create policy "Profiles visible to readers"
  on public.opinion_profiles for select to anon, authenticated
  using (true);

drop policy if exists "Users manage own opinion profile" on public.opinion_profiles;
create policy "Users manage own opinion profile"
  on public.opinion_profiles for all to authenticated
  using (user_id = (select auth.uid()) or public.is_opinion_admin())
  with check (user_id = (select auth.uid()) or public.is_opinion_admin());

drop policy if exists "Readers see approved comments" on public.opinion_comments;
create policy "Readers see approved comments"
  on public.opinion_comments for select to anon, authenticated
  using (status = 'approved' or user_id = (select auth.uid()) or public.is_opinion_admin());

drop policy if exists "Signed-in readers post comments" on public.opinion_comments;
create policy "Signed-in readers post comments"
  on public.opinion_comments for insert to authenticated
  with check (user_id = (select auth.uid()) and status = 'pending');

-- Non-admins may edit their own comment text, but cannot approve, hide,
-- reassign, or otherwise change moderation status.
create or replace function public.guard_opinion_comment_updates()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not public.is_opinion_admin() then
    if new.user_id <> old.user_id
       or new.article_id <> old.article_id
       or new.parent_id is distinct from old.parent_id
       or new.status <> old.status then
      raise exception 'Readers may only edit the text of their own comments';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists opinion_comment_update_guard on public.opinion_comments;
create trigger opinion_comment_update_guard
before update on public.opinion_comments
for each row execute function public.guard_opinion_comment_updates();

drop policy if exists "Readers edit own comments" on public.opinion_comments;
create policy "Readers edit own comments"
  on public.opinion_comments for update to authenticated
  using (user_id = (select auth.uid()) or public.is_opinion_admin())
  with check (user_id = (select auth.uid()) or public.is_opinion_admin());

drop policy if exists "Readers delete own comments or admins moderate" on public.opinion_comments;
create policy "Readers delete own comments or admins moderate"
  on public.opinion_comments for delete to authenticated
  using (user_id = (select auth.uid()) or public.is_opinion_admin());

drop policy if exists "Public can read like totals" on public.opinion_likes;
create policy "Public can read like totals"
  on public.opinion_likes for select to anon, authenticated
  using (true);

drop policy if exists "Visitors can like opinions" on public.opinion_likes;
create policy "Visitors can like opinions"
  on public.opinion_likes for insert to anon, authenticated
  with check (true);

-- Increment views without granting public users arbitrary article updates.
create or replace function public.increment_opinion_view(article_slug text)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.opinion_articles
  set view_count = view_count + 1
  where slug = article_slug and status in ('published','archived');
$$;
revoke all on function public.increment_opinion_view(text) from public;
grant execute on function public.increment_opinion_view(text) to anon, authenticated;

-- Optional cover-image storage. Upload/delete is restricted to admins.
insert into storage.buckets (id, name, public)
values ('opinion-covers', 'opinion-covers', true)
on conflict (id) do nothing;

drop policy if exists "Opinion cover images are public" on storage.objects;
create policy "Opinion cover images are public"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'opinion-covers');

drop policy if exists "Admins upload opinion covers" on storage.objects;
create policy "Admins upload opinion covers"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'opinion-covers' and public.is_opinion_admin());

drop policy if exists "Admins update opinion covers" on storage.objects;
create policy "Admins update opinion covers"
  on storage.objects for update to authenticated
  using (bucket_id = 'opinion-covers' and public.is_opinion_admin())
  with check (bucket_id = 'opinion-covers' and public.is_opinion_admin());

drop policy if exists "Admins delete opinion covers" on storage.objects;
create policy "Admins delete opinion covers"
  on storage.objects for delete to authenticated
  using (bucket_id = 'opinion-covers' and public.is_opinion_admin());
