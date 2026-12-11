-- Waitlist for a programme before sales open (name + email only).
-- Rows are written only by the server (service-role key).

create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  programme text not null,
  name text not null,
  email text not null,
  consent_at timestamptz not null
);

comment on table public.waitlist_signups is
  'Waitlist sign-ups. Contains personal data — access via the Supabase dashboard or the service role only.';

-- One row per email per programme, whatever the letter case.
create unique index if not exists waitlist_signups_programme_email_idx
  on public.waitlist_signups (programme, lower(email));

-- Row Level Security on, with no policies: the public (anon) key can neither
-- read nor write.
alter table public.waitlist_signups enable row level security;

grant select, insert, update, delete on public.waitlist_signups to service_role;
