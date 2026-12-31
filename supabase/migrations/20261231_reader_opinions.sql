-- Reader Opinions: public submissions with administrator moderation.
-- Apply this migration in the Supabase SQL Editor after reviewing it.

create table if not exists public.reader_opinions (
  id uuid primary key default gen_random_uuid(),
  display_name text not null check (char_length(btrim(display_name)) between 2 and 80),
  title text not null check (char_length(btrim(title)) between 5 and 180),
  category text not null check (category in (
    'Philosophy','Society','Religion & Spirituality','History',
    'Politics & Governance','Education','Science & Knowledge',
    'Personal Reflections','Other'
  )),
  language text not null default 'en' check (language in ('en','hi')),
  body text not null check (char_length(btrim(body)) between 30 and 12000),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists reader_opinions_public_idx
  on public.reader_opinions(status, created_at desc);

alter table public.reader_opinions enable row level security;

drop policy if exists "Public can read approved reader opinions" on public.reader_opinions;
create policy "Public can read approved reader opinions"
  on public.reader_opinions for select to anon, authenticated
  using (status = 'approved' or public.is_opinion_admin());

drop policy if exists "Anyone can submit pending reader opinions" on public.reader_opinions;
create policy "Anyone can submit pending reader opinions"
  on public.reader_opinions for insert to anon, authenticated
  with check (status = 'pending');

drop policy if exists "Admins manage reader opinions" on public.reader_opinions;
create policy "Admins manage reader opinions"
  on public.reader_opinions for all to authenticated
  using (public.is_opinion_admin())
  with check (public.is_opinion_admin());

grant select, insert on public.reader_opinions to anon, authenticated;
grant update, delete on public.reader_opinions to authenticated;

create or replace function public.set_reader_opinion_timestamps()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    new.status := 'pending';
    new.created_at := now();
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists reader_opinion_timestamps on public.reader_opinions;
create trigger reader_opinion_timestamps
before insert or update on public.reader_opinions
for each row execute function public.set_reader_opinion_timestamps();
