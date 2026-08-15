import { createHmac } from "node:crypto";
import { isIP } from "node:net";

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface NewsletterRateLimitOptions {
  identityLimit: number;
  emailLimit: number;
  windowSeconds: number;
  secret: string;
}

interface RateLimitRpcRow {
  allowed: unknown;
  remaining: unknown;
  retry_after_seconds: unknown;
}

interface RateLimitRpcClient {
  rpc(
    functionName: "consume_newsletter_signup_rate_limit",
    params: {
      p_identity_hash: string;
      p_email_hash: string;
      p_identity_limit: number;
      p_email_limit: number;
      p_window_seconds: number;
    }
  ): PromiseLike<{ data: unknown; error: { message?: string } | null }>;
}

export class RateLimitStoreError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RateLimitStoreError";
  }
}

function assertOptions(options: NewsletterRateLimitOptions): void {
  if (!Number.isInteger(options.identityLimit) || options.identityLimit < 1) {
    throw new Error(`Invalid identityLimit: ${options.identityLimit}`);
  }

  if (!Number.isInteger(options.emailLimit) || options.emailLimit < 1) {
    throw new Error(`Invalid emailLimit: ${options.emailLimit}`);
  }

  if (!Number.isInteger(options.windowSeconds) || options.windowSeconds < 1) {
    throw new Error(`Invalid windowSeconds: ${options.windowSeconds}`);
  }

  if (Buffer.byteLength(options.secret, "utf8") < 32) {
    throw new Error("NEWSLETTER_RATE_LIMIT_SECRET is missing or too short.");
  }
}

function firstValidIp(value: string | null): string | null {
  const candidate = value?.split(",", 1)[0]?.trim();
  return candidate && isIP(candidate) ? candidate : null;
}

/**
 * Returns only an address supplied by infrastructure configured to overwrite
 * caller-provided values. Ordinary forwarding headers are deliberately ignored.
 */
export function getTrustedRequestIdentity(
  request: Request,
  environment: NodeJS.ProcessEnv = process.env
): string | null {
  if (environment.VERCEL === "1") {
    return firstValidIp(request.headers.get("x-vercel-forwarded-for"));
  }

  const trustedProxyHeader = environment.TRUSTED_PROXY_CLIENT_IP_HEADER
    ?.trim()
    .toLowerCase();
  if (trustedProxyHeader && /^[a-z0-9-]+$/.test(trustedProxyHeader)) {
    return firstValidIp(request.headers.get(trustedProxyHeader));
  }

  if (environment.NODE_ENV !== "production") {
    return "local-development";
  }

  return null;
}

export function hashRateLimitValue(
  scope: "identity" | "email",
  value: string,
  secret: string
): string {
  if (Buffer.byteLength(secret, "utf8") < 32) {
    throw new Error("NEWSLETTER_RATE_LIMIT_SECRET must be at least 32 bytes.");
  }
  return createHmac("sha256", secret)
    .update(`${scope}\0${value}`)
    .digest("hex");
}

function parseRpcResult(data: unknown): RateLimitResult {
  const row = Array.isArray(data) ? data[0] : data;
  if (!row || typeof row !== "object") {
    throw new RateLimitStoreError("Supabase returned no rate-limit result.");
  }

  const value = row as RateLimitRpcRow;
  const remaining = Number(value.remaining);
  const retryAfterSeconds = Number(value.retry_after_seconds);
  if (
    typeof value.allowed !== "boolean" ||
    !Number.isInteger(remaining) ||
    remaining < 0 ||
    !Number.isInteger(retryAfterSeconds) ||
    retryAfterSeconds < 0
  ) {
    throw new RateLimitStoreError("Supabase returned an invalid rate-limit result.");
  }

  return { allowed: value.allowed, remaining, retryAfterSeconds };
}

export async function consumeNewsletterSignupRateLimit(
  client: RateLimitRpcClient,
  identity: string,
  normalizedEmail: string,
  options: NewsletterRateLimitOptions
): Promise<RateLimitResult> {
  assertOptions(options);
  const { data, error } = await client.rpc(
    "consume_newsletter_signup_rate_limit",
    {
      p_identity_hash: hashRateLimitValue("identity", identity, options.secret),
      p_email_hash: hashRateLimitValue("email", normalizedEmail, options.secret),
      p_identity_limit: options.identityLimit,
      p_email_limit: options.emailLimit,
      p_window_seconds: options.windowSeconds,
    }
  );

  if (error) {
    throw new RateLimitStoreError(
      `Supabase rate-limit RPC failed: ${error.message ?? "unknown error"}`
    );
  }

  return parseRpcResult(data);
}
