-- Shop waitlist while checkout is not available.
-- Anyone can join. Only admins can read entries.

create table if not exists public.shop_waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  product_slug text not null,
  created_at timestamptz not null default now()
);

create index if not exists shop_waitlist_product_slug_idx
  on public.shop_waitlist (product_slug, created_at desc);

alter table public.shop_waitlist enable row level security;

drop policy if exists "shop_waitlist_insert_public" on public.shop_waitlist;
create policy "shop_waitlist_insert_public"
  on public.shop_waitlist
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "shop_waitlist_select_admin" on public.shop_waitlist;
create policy "shop_waitlist_select_admin"
  on public.shop_waitlist
  for select
  to authenticated
  using (public.is_admin());

grant insert on public.shop_waitlist to anon, authenticated;
grant select on public.shop_waitlist to authenticated;
