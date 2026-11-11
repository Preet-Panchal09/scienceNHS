import { createHmac } from "node:crypto";

export const LOGIN_WINDOW_MS = 15 * 60 * 1000;
export const LOGIN_MAX_FAILURES = 5;
export const LOGIN_FAILURE_DELAY_MS = 800;

interface FailureBucket {
  failures: number;
  windowStart: number;
}

const buckets = new Map<string, FailureBucket>();

export interface LoginDecision {
  allowed: boolean;
  retryAfterSeconds: number;
}

export function loginIdentityKey(identity: string, secret: string): string {
  return createHmac("sha256", secret).update(`login\0${identity}`).digest("hex");
}

function prune(now: number): void {
  if (buckets.size < 500) return;
  for (const [key, bucket] of buckets) {
    if (now - bucket.windowStart >= LOGIN_WINDOW_MS) buckets.delete(key);
  }
}

export function loginAttemptDecision(identityKey: string, now: number): LoginDecision {
  prune(now);
  const bucket = buckets.get(identityKey);
  if (!bucket || now - bucket.windowStart >= LOGIN_WINDOW_MS) {
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (bucket.failures < LOGIN_MAX_FAILURES) {
    return { allowed: true, retryAfterSeconds: 0 };
  }
  return {
    allowed: false,
    retryAfterSeconds: Math.max(
      1,
      Math.ceil((bucket.windowStart + LOGIN_WINDOW_MS - now) / 1000)
    ),
  };
}

export function recordLoginFailure(identityKey: string, now: number): void {
  const bucket = buckets.get(identityKey);
  if (!bucket || now - bucket.windowStart >= LOGIN_WINDOW_MS) {
    buckets.set(identityKey, { failures: 1, windowStart: now });
    return;
  }
  bucket.failures += 1;
}

export function recordLoginSuccess(identityKey: string): void {
  buckets.delete(identityKey);
}

export function resetLoginAttempts(): void {
  buckets.clear();
}

export function waitForLoginFailure(
  milliseconds = LOGIN_FAILURE_DELAY_MS
): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}
