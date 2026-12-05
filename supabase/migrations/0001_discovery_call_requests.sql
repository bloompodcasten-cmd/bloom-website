-- Requests for a free discovery call ("afklaringssamtale") before joining a programme.
-- Run this in the Supabase SQL editor (or with the Supabase CLI).

create table if not exists public.discovery_call_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  programme text not null default 'blooming-era',
  name text not null,
  email text not null,
  phone text not null,
  age integer not null check (age between 16 and 120),
  occupation text not null,
  longing text not null,
  obstacles text not null,
  intention text not null,
  other_notes text,
  consent_at timestamptz not null,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'booked', 'enrolled', 'declined'))
);

comment on table public.discovery_call_requests is
  'Applications for a free discovery call. Contains personal data — access via the Supabase dashboard or the service role only.';

-- Row Level Security on, with no policies: the public (anon) key can neither
-- read nor write. The website inserts rows server-side with the service role.
alter table public.discovery_call_requests enable row level security;

create index if not exists discovery_call_requests_created_at_idx
  on public.discovery_call_requests (created_at desc);
