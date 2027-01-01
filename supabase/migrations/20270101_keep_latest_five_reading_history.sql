-- Keep only the five most recently read sections for each user.
-- Existing older records are permanently removed when this migration runs.

with ranked_history as (
  select id,
         row_number() over (
           partition by user_id
           order by last_read_at desc, id desc
         ) as position
  from public.reading_history
)
delete from public.reading_history
where id in (
  select id from ranked_history where position > 5
);

create or replace function public.keep_latest_five_reading_history()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(new.user_id::text, 0));

  delete from public.reading_history
  where user_id = new.user_id
    and id not in (
      select id
      from public.reading_history
      where user_id = new.user_id
      order by last_read_at desc, id desc
      limit 5
    );

  return null;
end;
$$;

drop trigger if exists keep_latest_five_reading_history
  on public.reading_history;

create trigger keep_latest_five_reading_history
after insert or update of last_read_at
on public.reading_history
for each row
execute function public.keep_latest_five_reading_history();

revoke all on function public.keep_latest_five_reading_history() from public;
