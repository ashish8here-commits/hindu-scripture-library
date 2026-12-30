-- DharmaJnana: secure Registered Users directory for administrators.
-- The browser must never query auth.users directly.

create or replace function public.admin_list_registered_users()
returns table (
  user_id uuid,
  email text,
  display_name text,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
    from public.opinion_admins a
    where a.user_id = (select auth.uid())
  ) then
    raise exception 'Administrator access required'
      using errcode = '42501';
  end if;

  return query
  select
    u.id,
    u.email::text,
    nullif(btrim(u.raw_user_meta_data ->> 'display_name'), ''),
    u.created_at
  from auth.users u
  order by u.created_at desc;
end;
$$;

revoke all on function public.admin_list_registered_users() from public;
grant execute on function public.admin_list_registered_users() to authenticated;
