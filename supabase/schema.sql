-- digifire — databáze (Supabase / PostgreSQL)
-- Spusťte celé v Supabase → SQL Editor → New query → Run.
-- Skript je bezpečné spustit znovu (používá IF NOT EXISTS / OR REPLACE).

-- ===================================================================
-- Správci: kdo se smí přihlásit do administrace
-- ===================================================================
create table if not exists admins (
  email text primary key
);
-- TODO: doplňte e-maily správců
insert into admins (email) values ('filipmachala88@gmail.com') on conflict do nothing;

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- Automatická aktualizace sloupce updated_at
create or replace function touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

-- ===================================================================
-- FIRMA (vidí jen správce)
-- ===================================================================
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  company text,
  budget text,
  stage text,
  topics text[] default '{}',
  message text not null,
  status text not null default 'new' check (status in ('new','contacted','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact text, email text, phone text, ico text, web text, note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  customer_id uuid references customers(id) on delete set null,
  status text not null default 'Poptávka' check (status in ('Poptávka','Nabídka','Realizace','Hotovo','Zrušeno')),
  services text[] default '{}',
  price numeric(12,2),
  date date,
  deadline date,
  invoiced boolean not null default false,
  paid boolean not null default false,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  job_id uuid references jobs(id) on delete set null,
  due date,
  priority text check (priority in ('Nízká','Střední','Vysoká')),
  done boolean not null default false,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists notes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  customer_id uuid references customers(id) on delete set null,
  links text[] default '{}',
  body text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists pricing (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text, price text, unit text, note text,
  position int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ===================================================================
-- WEB (čte kdokoli, upravuje jen správce)
-- ===================================================================
create table if not exists portfolio (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  kind text not null default 'ukázka' check (kind in ('ukázka','klient')),
  client text not null,
  category text, text text,
  did text[] default '{}',
  result text, image text, url text,
  position int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null, name text not null, role text, company text, photo text,
  position int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists client_logos (
  id uuid primary key default gen_random_uuid(),
  name text not null, logo text,
  position int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists faq (
  id uuid primary key default gen_random_uuid(),
  q text not null, a text not null,
  position int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists site_settings (
  key text primary key,
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

-- ===================================================================
-- Triggery updated_at
-- ===================================================================
do $$
declare t text;
begin
  foreach t in array array['leads','customers','jobs','tasks','notes','pricing','portfolio','testimonials','client_logos','faq','site_settings'] loop
    execute format('drop trigger if exists %I_touch on %I', t, t);
    execute format('create trigger %I_touch before update on %I for each row execute function touch_updated_at()', t, t);
  end loop;
end $$;

-- ===================================================================
-- Zabezpečení (Row Level Security)
-- ===================================================================
alter table admins enable row level security;
drop policy if exists admins_admin on admins;
create policy admins_admin on admins for all using (is_admin()) with check (is_admin());

-- Firemní tabulky: jen správce
do $$
declare t text;
begin
  foreach t in array array['customers','jobs','tasks','notes','pricing'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists %I_admin on %I', t, t);
    execute format('create policy %I_admin on %I for all using (is_admin()) with check (is_admin())', t, t);
  end loop;
end $$;

-- Poptávky: odeslat může kdokoli (formulář), číst a upravovat jen správce
alter table leads enable row level security;
drop policy if exists leads_insert on leads;
drop policy if exists leads_admin on leads;
create policy leads_insert on leads for insert to anon, authenticated
  with check (status = 'new' and length(name) between 1 and 200 and length(email) between 3 and 200 and length(message) between 1 and 5000);
create policy leads_admin on leads for all using (is_admin()) with check (is_admin());

-- Veřejný obsah: číst kdokoli, upravovat jen správce
do $$
declare t text;
begin
  foreach t in array array['portfolio','testimonials','client_logos','faq','site_settings'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists %I_read on %I', t, t);
    execute format('drop policy if exists %I_admin on %I', t, t);
    execute format('create policy %I_read on %I for select using (true)', t, t);
    execute format('create policy %I_admin on %I for all using (is_admin()) with check (is_admin())', t, t);
  end loop;
end $$;
