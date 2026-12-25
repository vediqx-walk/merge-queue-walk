create table public.customers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null,
  email text not null,
  notes text
);
grant select, insert, update, delete on public.customers to anon, authenticated;
