-- Shared fixed-window quotas for the public newsletter form. The function is
-- intentionally callable only by the service role used inside the route.

create table if not exists public.newsletter_rate_limits (
  scope text not null check (scope in ('identity', 'email')),
  key_hash text not null check (key_hash ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz not null,
  attempt_count integer not null check (attempt_count > 0),
  expires_at timestamptz not null,
  primary key (scope, key_hash, window_started_at)
);

create index if not exists newsletter_rate_limits_expires_at_idx
on public.newsletter_rate_limits (expires_at);

alter table public.newsletter_rate_limits enable row level security;
revoke all on table public.newsletter_rate_limits from public, anon, authenticated;

create or replace function public.consume_newsletter_signup_rate_limit(
  p_identity_hash text,
  p_email_hash text,
  p_identity_limit integer,
  p_email_limit integer,
  p_window_seconds integer
)
returns table (
  allowed boolean,
  remaining integer,
  retry_after_seconds integer
)
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_now timestamptz := clock_timestamp();
  v_window_started_at timestamptz;
  v_expires_at timestamptz;
  v_identity_count integer;
  v_email_count integer := 0;
begin
  if p_identity_hash !~ '^[0-9a-f]{64}$'
    or p_email_hash !~ '^[0-9a-f]{64}$'
    or p_identity_limit not between 1 and 100
    or p_email_limit not between 1 and 100
    or p_window_seconds not between 1 and 86400 then
    raise exception 'Invalid newsletter rate-limit arguments';
  end if;

  v_window_started_at := to_timestamp(
    floor(extract(epoch from v_now) / p_window_seconds) * p_window_seconds
  );
  v_expires_at := v_window_started_at + make_interval(secs => p_window_seconds);

  -- The index makes this inexpensive, while bounding storage even if an
  -- attacker rotates addresses or email values.
  delete from public.newsletter_rate_limits where expires_at <= v_now;

  insert into public.newsletter_rate_limits as limits (
    scope,
    key_hash,
    window_started_at,
    attempt_count,
    expires_at
  ) values (
    'identity',
    p_identity_hash,
    v_window_started_at,
    1,
    v_expires_at
  )
  on conflict (scope, key_hash, window_started_at) do update
    set attempt_count = limits.attempt_count + 1
  returning attempt_count into v_identity_count;

  -- Do not create arbitrary email buckets once an identity is already blocked.
  if v_identity_count <= p_identity_limit then
    insert into public.newsletter_rate_limits as limits (
      scope,
      key_hash,
      window_started_at,
      attempt_count,
      expires_at
    ) values (
      'email',
      p_email_hash,
      v_window_started_at,
      1,
      v_expires_at
    )
    on conflict (scope, key_hash, window_started_at) do update
      set attempt_count = limits.attempt_count + 1
    returning attempt_count into v_email_count;
  end if;

  allowed := v_identity_count <= p_identity_limit
    and v_email_count <= p_email_limit;
  remaining := case
    when not allowed then 0
    else least(
      greatest(p_identity_limit - v_identity_count, 0),
      greatest(p_email_limit - v_email_count, 0)
    )
  end;
  retry_after_seconds := case
    when allowed then 0
    else greatest(1, ceil(extract(epoch from (v_expires_at - v_now)))::integer)
  end;

  return next;
end;
$$;

revoke all on function public.consume_newsletter_signup_rate_limit(
  text,
  text,
  integer,
  integer,
  integer
) from public, anon, authenticated;
grant execute on function public.consume_newsletter_signup_rate_limit(
  text,
  text,
  integer,
  integer,
  integer
) to service_role;
