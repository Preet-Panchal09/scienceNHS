-- Deletes expired newsletter abuse-prevention buckets even when no later
-- signup arrives to trigger the inline cleanup in the consume function.

create or replace function public.cleanup_newsletter_rate_limits()
returns bigint
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_deleted bigint;
begin
  delete from public.newsletter_rate_limits
  where expires_at <= clock_timestamp();

  get diagnostics v_deleted = row_count;
  return v_deleted;
end;
$$;

revoke all on function public.cleanup_newsletter_rate_limits()
from public, anon, authenticated;
grant execute on function public.cleanup_newsletter_rate_limits()
to service_role;
