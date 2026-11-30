-- Afilli Pasta & Cafe — çok şubeli menü şeması
-- Supabase → SQL Editor → New query → bu dosyanın tamamını yapıştırıp "Run".
-- Tekrar çalıştırmak güvenlidir (IF NOT EXISTS / DROP POLICY IF EXISTS).

-- ---------- Tablolar ----------
create table if not exists public.categories (
  branch      text        not null,                 -- 'afilli', 'onessa', ...
  id          text        not null,                 -- 'tatli', 'icecek', ...
  name        text        not null,
  icon        text        not null default '',
  sort_order  integer     not null default 0,
  created_at  timestamptz not null default now(),
  primary key (branch, id)
);

create table if not exists public.products (
  id           text          primary key,           -- 'afilli-t1', 'onessa-t1', ...
  branch       text          not null,
  category     text          not null,
  name         text          not null,
  description  text          not null default '',
  price        numeric(10,2) not null check (price >= 0),
  tag          text,
  image        text,
  sort_order   integer       not null default 0,
  is_available boolean       not null default true,
  created_at   timestamptz   not null default now(),
  updated_at   timestamptz   not null default now()
);

create index if not exists products_branch_idx on public.products (branch, sort_order);

create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;

drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products
for each row execute function public.touch_updated_at();

-- ---------- Erişim kuralları (RLS) ----------
-- Herkes menüyü okuyabilir; yalnızca giriş yapmış yönetici yazabilir.
alter table public.categories enable row level security;
alter table public.products   enable row level security;

drop policy if exists "menu read"   on public.categories;
drop policy if exists "menu write"  on public.categories;
drop policy if exists "menu read"   on public.products;
drop policy if exists "menu write"  on public.products;

create policy "menu read"  on public.categories for select using (true);
create policy "menu write" on public.categories for all to authenticated using (true) with check (true);
create policy "menu read"  on public.products   for select using (true);
create policy "menu write" on public.products   for all to authenticated using (true) with check (true);

-- ---------- API izinleri ----------
-- (Projede "Grant API access to new tables automatically" kapalıysa gereklidir.)
grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products to anon, authenticated;
grant insert, update, delete on public.categories, public.products to authenticated;

-- ---------- Ürün görselleri ----------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "product images read"   on storage.objects;
drop policy if exists "product images write"  on storage.objects;
drop policy if exists "product images update" on storage.objects;
drop policy if exists "product images delete" on storage.objects;

create policy "product images read"   on storage.objects for select using (bucket_id = 'product-images');
create policy "product images write"  on storage.objects for insert to authenticated with check (bucket_id = 'product-images');
create policy "product images update" on storage.objects for update to authenticated using (bucket_id = 'product-images');
create policy "product images delete" on storage.objects for delete to authenticated using (bucket_id = 'product-images');
