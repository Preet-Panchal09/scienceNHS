interface RateLimitBucket {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

interface RateLimitOptions {
  limit: number;
  windowMs: number;
  maxKeys?: number;
}

const buckets = new Map<string, RateLimitBucket>();

function makeRoom(now: number, maxKeys: number): void {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }

  while (buckets.size >= maxKeys) {
    const oldestKey = buckets.keys().next().value as string | undefined;
    if (!oldestKey) break;
    buckets.delete(oldestKey);
  }
}

export function consumeRateLimit(
  key: string,
  { limit, windowMs, maxKeys = 5_000 }: RateLimitOptions,
  now = Date.now()
): RateLimitResult {
  if (limit < 1 || windowMs < 1 || maxKeys < 1) {
    throw new Error("Rate-limit values must be positive.");
  }

  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    makeRoom(now, maxKeys);
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: limit - 1,
      retryAfterSeconds: 0,
    };
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1_000)),
    };
  }

  current.count += 1;
  return {
    allowed: true,
    remaining: limit - current.count,
    retryAfterSeconds: 0,
  };
}
