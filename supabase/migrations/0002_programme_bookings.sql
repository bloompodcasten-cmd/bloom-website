-- Paid seats on BLOOM programmes (Stripe Checkout).
-- Rows are written only by the server (service-role key) and the Stripe webhook.

create table if not exists public.programme_bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  programme text not null,
  plan text not null check (plan in ('full', 'instalments')),
  status text not null default 'pending'
    check (status in (
      'pending',            -- checkout opened, seat held until expires_at
      'paid',               -- paid in full
      'instalments_active', -- first instalment paid, the rest scheduled
      'completed',          -- all instalments paid
      'payment_failed',     -- a later instalment failed
      'expired',            -- checkout abandoned
      'cancelled'
    )),
  expires_at timestamptz not null,
  stripe_checkout_session_id text unique,
  stripe_customer_id text,
  stripe_subscription_schedule_id text,
  customer_name text,
  customer_email text,
  amount_paid_ore integer not null default 0,
  -- Instalment invoices already counted, so retried webhooks are not added twice.
  stripe_paid_invoice_ids text[] not null default '{}'
);

alter table public.programme_bookings enable row level security;
-- No policies: the public (anon) key cannot read or write this table.

create index if not exists programme_bookings_programme_status_idx
  on public.programme_bookings (programme, status);
