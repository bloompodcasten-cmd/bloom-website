-- Reserve a Blooming Era seat atomically, so two people clicking at the same
-- moment can never both get the last seat. Run in the Supabase SQL editor.

create or replace function public.reserve_seat(
  p_programme text,
  p_seats integer,
  p_plan text,
  p_expires_at timestamptz
)
returns table (booking_id uuid, reason text)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_taken integer;
  v_held integer;
  v_id uuid;
begin
  -- One reservation at a time per programme; released at the end of the call.
  perform pg_advisory_xact_lock(hashtext('reserve_seat:' || p_programme));

  select
    count(*) filter (
      where status in ('paid', 'instalments_active', 'completed', 'payment_failed')
    ),
    count(*) filter (where status = 'pending' and expires_at > now())
  into v_taken, v_held
  from programme_bookings
  where programme = p_programme;

  if v_taken >= p_seats then
    return query select null::uuid, 'sold_out'::text;
    return;
  end if;

  if v_taken + v_held >= p_seats then
    return query select null::uuid, 'held'::text;
    return;
  end if;

  insert into programme_bookings (programme, plan, status, expires_at)
  values (p_programme, p_plan, 'pending', p_expires_at)
  returning id into v_id;

  return query select v_id, null::text;
end;
$$;

revoke all on function public.reserve_seat(text, integer, text, timestamptz)
  from public, anon, authenticated;
grant execute on function public.reserve_seat(text, integer, text, timestamptz)
  to service_role;
