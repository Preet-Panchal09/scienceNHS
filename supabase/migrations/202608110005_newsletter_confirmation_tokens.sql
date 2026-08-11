-- Single-use double-opt-in state. Only server-side service-role RPCs can touch
-- token fingerprints; email addresses remain encrypted inside the signed link.

create table if not exists public.newsletter_confirmation_tokens (
  token_hash text primary key check (token_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default clock_timestamp(),
  expires_at timestamptz not null,
  consumed_at timestamptz,
  delivery_status text not null default 'pending'
    check (delivery_status in ('pending', 'processing', 'succeeded', 'failed')),
  delivery_updated_at timestamptz not null default clock_timestamp(),
  check (expires_at > created_at),
  check ((consumed_at is null) = (delivery_status = 'pending'))
);

create index if not exists newsletter_confirmation_tokens_expires_at_idx
on public.newsletter_confirmation_tokens (expires_at);

alter table public.newsletter_confirmation_tokens enable row level security;
revoke all on table public.newsletter_confirmation_tokens
from public, anon, authenticated;

create or replace function public.register_newsletter_confirmation_token(
  p_token_hash text,
  p_expires_at timestamptz
)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_now timestamptz := clock_timestamp();
begin
  if p_token_hash !~ '^[0-9a-f]{64}$'
    or p_expires_at <= v_now
    or p_expires_at > v_now + interval '48 hours' then
    raise exception 'Invalid newsletter confirmation registration';
  end if;

  insert into public.newsletter_confirmation_tokens (
    token_hash,
    created_at,
    expires_at,
    delivery_updated_at
  ) values (
    p_token_hash,
    v_now,
    p_expires_at,
    v_now
  );
end;
$$;

create or replace function public.consume_newsletter_confirmation_token(
  p_token_hash text
)
returns text
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_now timestamptz := clock_timestamp();
  v_claimed_hash text;
begin
  if p_token_hash !~ '^[0-9a-f]{64}$' then
    return 'invalid';
  end if;

  -- This conditional update is the single linearization point. Concurrent
  -- requests can never both transition the same token out of pending.
  update public.newsletter_confirmation_tokens
  set consumed_at = v_now,
      delivery_status = 'processing',
      delivery_updated_at = v_now
  where token_hash = p_token_hash
    and consumed_at is null
    and expires_at > v_now
  returning token_hash into v_claimed_hash;

  if v_claimed_hash is not null then
    return 'claimed';
  end if;

  if exists (
    select 1
    from public.newsletter_confirmation_tokens
    where token_hash = p_token_hash
      and consumed_at is not null
  ) then
    return 'used';
  end if;

  return 'invalid';
end;
$$;

create or replace function public.record_newsletter_confirmation_delivery(
  p_token_hash text,
  p_status text
)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  if p_token_hash !~ '^[0-9a-f]{64}$'
    or p_status not in ('succeeded', 'failed') then
    raise exception 'Invalid newsletter confirmation delivery update';
  end if;

  update public.newsletter_confirmation_tokens
  set delivery_status = p_status,
      delivery_updated_at = clock_timestamp()
  where token_hash = p_token_hash
    and consumed_at is not null
    and delivery_status = 'processing';
end;
$$;

create or replace function public.invalidate_newsletter_confirmation_token(
  p_token_hash text
)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  if p_token_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid newsletter confirmation invalidation';
  end if;

  delete from public.newsletter_confirmation_tokens
  where token_hash = p_token_hash
    and consumed_at is null;
end;
$$;

revoke all on function public.register_newsletter_confirmation_token(text, timestamptz)
from public, anon, authenticated;
revoke all on function public.consume_newsletter_confirmation_token(text)
from public, anon, authenticated;
revoke all on function public.record_newsletter_confirmation_delivery(text, text)
from public, anon, authenticated;
revoke all on function public.invalidate_newsletter_confirmation_token(text)
from public, anon, authenticated;

grant execute on function public.register_newsletter_confirmation_token(text, timestamptz)
to service_role;
grant execute on function public.consume_newsletter_confirmation_token(text)
to service_role;
grant execute on function public.record_newsletter_confirmation_delivery(text, text)
to service_role;
grant execute on function public.invalidate_newsletter_confirmation_token(text)
to service_role;

-- Expand the existing daily privacy cleanup without changing its API.
create or replace function public.cleanup_newsletter_rate_limits()
returns bigint
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_rate_limits_deleted bigint;
  v_tokens_deleted bigint;
begin
  delete from public.newsletter_rate_limits
  where expires_at <= clock_timestamp();
  get diagnostics v_rate_limits_deleted = row_count;

  delete from public.newsletter_confirmation_tokens
  where expires_at <= clock_timestamp();
  get diagnostics v_tokens_deleted = row_count;

  return v_rate_limits_deleted + v_tokens_deleted;
end;
$$;

revoke all on function public.cleanup_newsletter_rate_limits()
from public, anon, authenticated;
grant execute on function public.cleanup_newsletter_rate_limits()
to service_role;
