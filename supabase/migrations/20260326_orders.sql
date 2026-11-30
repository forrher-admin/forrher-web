-- ForrHer Shop: lean order intent records (Paystack payment links)
-- Run after Stage 2 core migration.
-- Webhook-confirmed payments can update status later.

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  product_slug text not null,
  product_title text not null,
  amount_label text not null default 'Payment link',
  status text not null default 'checkout_started'
    check (status in ('checkout_started', 'paid', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists orders_user_id_created_at_idx
  on public.orders (user_id, created_at desc);

alter table public.orders enable row level security;

drop policy if exists "orders_select_own" on public.orders;
create policy "orders_select_own"
  on public.orders
  for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "orders_insert_own" on public.orders;
create policy "orders_insert_own"
  on public.orders
  for insert
  to authenticated
  with check (user_id = auth.uid());

grant select, insert on public.orders to authenticated;
