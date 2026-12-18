-- Save for later uses upsert (insert or update). Grant UPDATE so first and
-- repeat saves both succeed under RLS.

drop policy if exists "saved_items_update_own" on public.saved_items;
create policy "saved_items_update_own"
  on public.saved_items
  for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

grant update on public.saved_items to authenticated;
