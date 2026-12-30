-- DharmaJñāna Opinion: create display-name profiles for existing and future commenters.
-- Names follow the site's existing convention: derive a readable name from the email prefix.
-- Existing custom display names are preserved; only missing/"Reader" names are replaced.

grant select on table public.opinion_profiles to anon, authenticated;
grant insert, update on table public.opinion_profiles to authenticated;

create or replace function public.sync_opinion_commenter_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  commenter_email text;
  commenter_name text;
begin
  select u.email into commenter_email
  from auth.users as u
  where u.id = new.user_id;

  commenter_name := initcap(
    regexp_replace(split_part(coalesce(commenter_email, ''), '@', 1), '[._+-]+', ' ', 'g')
  );

  if nullif(btrim(commenter_name), '') is null then
    commenter_name := 'Reader';
  end if;

  insert into public.opinion_profiles (user_id, display_name, updated_at)
  values (new.user_id, commenter_name, now())
  on conflict (user_id) do update
    set display_name = excluded.display_name,
        updated_at = now()
    where public.opinion_profiles.display_name is null
       or btrim(public.opinion_profiles.display_name) = ''
       or public.opinion_profiles.display_name = 'Reader';

  return new;
end;
$$;

drop trigger if exists opinion_comment_profile_sync on public.opinion_comments;
create trigger opinion_comment_profile_sync
after insert on public.opinion_comments
for each row execute function public.sync_opinion_commenter_profile();

-- Backfill profiles for every existing commenter, including accounts that have not
-- signed in since the profile feature was added.
insert into public.opinion_profiles (user_id, display_name, updated_at)
select distinct
  u.id,
  coalesce(
    nullif(
      initcap(regexp_replace(split_part(coalesce(u.email, ''), '@', 1), '[._+-]+', ' ', 'g')),
      ''
    ),
    'Reader'
  ),
  now()
from auth.users as u
join public.opinion_comments as c on c.user_id = u.id
on conflict (user_id) do update
  set display_name = excluded.display_name,
      updated_at = now()
  where public.opinion_profiles.display_name is null
     or btrim(public.opinion_profiles.display_name) = ''
     or public.opinion_profiles.display_name = 'Reader';
