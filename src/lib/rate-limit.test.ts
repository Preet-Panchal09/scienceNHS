import assert from "node:assert/strict";
import test from "node:test";
import {
  consumeNewsletterSignupRateLimit,
  getTrustedRequestIdentity,
  hashRateLimitValue,
  RateLimitStoreError,
} from "./rate-limit.ts";

const options = {
  identityLimit: 10,
  emailLimit: 3,
  windowSeconds: 600,
  secret: "a separate keyed hash secret with 32+ bytes",
};

test("uses Vercel's non-overridable forwarding header in production", () => {
  const request = new Request("https://example.org", {
    headers: {
      "x-vercel-forwarded-for": "203.0.113.8",
      "x-forwarded-for": "198.51.100.20",
    },
  });

  assert.equal(
    getTrustedRequestIdentity(request, { VERCEL: "1", NODE_ENV: "production" }),
    "203.0.113.8"
  );
});

test("does not trust ordinary forwarding headers outside a configured proxy", () => {
  const request = new Request("https://example.org", {
    headers: { "x-forwarded-for": "198.51.100.20", "x-real-ip": "198.51.100.21" },
  });

  assert.equal(getTrustedRequestIdentity(request, { NODE_ENV: "production" }), null);
});

test("supports an explicitly configured header for a trusted self-hosted proxy", () => {
  const request = new Request("https://example.org", {
    headers: { "x-school-client-ip": "2001:db8::8" },
  });

  assert.equal(
    getTrustedRequestIdentity(request, {
      NODE_ENV: "production",
      TRUSTED_PROXY_CLIENT_IP_HEADER: "X-School-Client-IP",
    }),
    "2001:db8::8"
  );
});

test("submits only scoped hashes and limits to the atomic Supabase RPC", async () => {
  const calls: Array<{ name: string; params: Record<string, unknown> }> = [];
  const client = {
    async rpc(name: string, params: Record<string, unknown>) {
      calls.push({ name, params });
      return {
        data: [{ allowed: true, remaining: 2, retry_after_seconds: 0 }],
        error: null,
      };
    },
  };

  const result = await consumeNewsletterSignupRateLimit(
    client,
    "203.0.113.8",
    "student@example.org",
    options
  );

  assert.deepEqual(result, { allowed: true, remaining: 2, retryAfterSeconds: 0 });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, "consume_newsletter_signup_rate_limit");
  assert.deepEqual(calls[0].params, {
    p_identity_hash: hashRateLimitValue("identity", "203.0.113.8", options.secret),
    p_email_hash: hashRateLimitValue("email", "student@example.org", options.secret),
    p_identity_limit: 10,
    p_email_limit: 3,
    p_window_seconds: 600,
  });
  assert.doesNotMatch(JSON.stringify(calls[0]), /student@example\.org/);
});

test("rate-limit hashes are keyed and scope separated", () => {
  const identity = hashRateLimitValue("identity", "203.0.113.8", options.secret);
  const otherKey = hashRateLimitValue(
    "identity",
    "203.0.113.8",
    `${options.secret}!`
  );
  const emailScope = hashRateLimitValue("email", "203.0.113.8", options.secret);

  assert.notEqual(identity, otherKey);
  assert.notEqual(identity, emailScope);
  assert.throws(() => hashRateLimitValue("identity", "203.0.113.8", "short"));
});

test("returns an atomic blocked result and retry delay", async () => {
  const client = {
    async rpc() {
      return {
        data: [{ allowed: false, remaining: 0, retry_after_seconds: 417 }],
        error: null,
      };
    },
  };

  assert.deepEqual(
    await consumeNewsletterSignupRateLimit(
      client,
      "203.0.113.8",
      "student@example.org",
      options
    ),
    { allowed: false, remaining: 0, retryAfterSeconds: 417 }
  );
});

test("fails closed when the shared store reports an error", async () => {
  const client = {
    async rpc() {
      return { data: null, error: { message: "function unavailable" } };
    },
  };

  await assert.rejects(
    consumeNewsletterSignupRateLimit(
      client,
      "203.0.113.8",
      "student@example.org",
      options
    ),
    (error: unknown) =>
      error instanceof RateLimitStoreError && /function unavailable/.test(error.message)
  );
});
