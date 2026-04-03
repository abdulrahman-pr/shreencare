-- Run this in Supabase SQL Editor

create table if not exists public.products (
  id text primary key,
  name text not null,
  description text not null default '',
  description_ar text not null default '',
  images jsonb not null default '[]'::jsonb,
  price numeric not null default 0,
  currency text not null default 'EGP',
  category text not null default 'skin-care',
  brand text not null default 'SHREENcare',
  is_trending boolean not null default false,
  is_new_arrival boolean not null default false,
  in_stock boolean not null default true,
  discount_percent integer not null default 0,
  created_at bigint not null,
  updated_at bigint not null
);

create table if not exists public.categories (
  id text primary key,
  name text not null,
  image text not null default ''
);

create table if not exists public.reviews (
  id text primary key,
  product_id text not null references public.products(id) on delete cascade,
  rating integer not null default 5,
  comment text not null default '',
  account_name text not null default 'Anonymous',
  avatar text not null default '',
  created_at bigint not null
);

alter table public.products enable row level security;
alter table public.categories enable row level security;
alter table public.reviews enable row level security;

drop policy if exists "public read products" on public.products;
drop policy if exists "public write products" on public.products;
drop policy if exists "public read categories" on public.categories;
drop policy if exists "public write categories" on public.categories;
drop policy if exists "public read reviews" on public.reviews;
drop policy if exists "public write reviews" on public.reviews;

create policy "public read products"
on public.products for select
using (true);

create policy "public write products"
on public.products for all
using (true)
with check (true);

create policy "public read categories"
on public.categories for select
using (true);

create policy "public write categories"
on public.categories for all
using (true)
with check (true);

create policy "public read reviews"
on public.reviews for select
using (true);

create policy "public write reviews"
on public.reviews for all
using (true)
with check (true);

