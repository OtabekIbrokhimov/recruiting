create table if not exists leads (
  id text primary key,
  created_at timestamptz not null default now(),
  full_name text not null,
  phone text not null,
  email text,
  cdl_experience text not null,
  region text,
  status text not null default 'new'
);

create index if not exists leads_created_at_idx on leads (created_at desc);

create table if not exists messages (
  id text primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  company text,
  body text not null,
  status text not null default 'new'
);

create index if not exists messages_created_at_idx on messages (created_at desc);
