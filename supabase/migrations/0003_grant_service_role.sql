-- New Supabase projects no longer grant table access to API roles by default.
-- Only the server (service role) may use these tables; anon stays blocked.

grant select, insert, update, delete on public.discovery_call_requests to service_role;
grant select, insert, update, delete on public.programme_bookings to service_role;
