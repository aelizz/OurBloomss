create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  -- TODO: description, price, image_url, category, stock
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "Anyone can read products"
  on public.products for select
  to anon, authenticated
  using ( ____ );