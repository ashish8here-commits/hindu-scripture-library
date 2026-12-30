-- DharmaJñāna Opinion: publish reader comments immediately.
-- Existing pending comments become public; hidden comments remain hidden.
update public.opinion_comments
set status = 'approved'
where status = 'pending';

alter table public.opinion_comments
  alter column status set default 'approved';

alter table public.opinion_comments
  drop constraint if exists opinion_comments_status_check;

alter table public.opinion_comments
  add constraint opinion_comments_status_check
  check (status in ('approved', 'hidden'));

drop policy if exists "Readers see approved comments" on public.opinion_comments;
drop policy if exists "Readers see published comments" on public.opinion_comments;
create policy "Readers see published comments"
  on public.opinion_comments for select to anon, authenticated
  using (status = 'approved' or user_id = (select auth.uid()) or public.is_opinion_admin());

drop policy if exists "Signed-in readers post comments" on public.opinion_comments;
drop policy if exists "Signed-in readers publish comments" on public.opinion_comments;
create policy "Signed-in readers publish comments"
  on public.opinion_comments for insert to authenticated
  with check (user_id = (select auth.uid()) and status = 'approved');
