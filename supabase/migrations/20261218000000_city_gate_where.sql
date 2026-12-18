-- Turning the city-by-city rule on or off from the admin portal failed with
-- "UPDATE requires a WHERE clause". Supabase refuses an UPDATE or DELETE that names no rows when it
-- comes through the API, as a guard against wiping a table by accident, and this function's UPDATE
-- had no WHERE. The settings table holds one row, keyed by the column "one", so the UPDATE now names it.
create or replace function public.admin_city_gate(p_on boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if public.meet_admin_role() is distinct from 'owner' then raise exception 'not allowed' using errcode = '42501'; end if;
  update public.meet_city_settings set gate_on = coalesce(p_on, false) where one;
end;
$$;
revoke all on function public.admin_city_gate(boolean) from public, anon;
grant execute on function public.admin_city_gate(boolean) to authenticated;
