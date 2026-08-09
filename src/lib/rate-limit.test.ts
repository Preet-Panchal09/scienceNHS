import assert from "node:assert/strict";
import test from "node:test";
import { consumeRateLimit } from "./rate-limit.ts";

test("rate limits a key until its fixed window expires", () => {
  const key = `test-${crypto.randomUUID()}`;
  const options = { limit: 2, windowMs: 10_000 };

  assert.deepEqual(consumeRateLimit(key, options, 1_000), {
    allowed: true,
    remaining: 1,
    retryAfterSeconds: 0,
  });
  assert.equal(consumeRateLimit(key, options, 2_000).allowed, true);

  const blocked = consumeRateLimit(key, options, 2_001);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.retryAfterSeconds, 9);

  assert.equal(consumeRateLimit(key, options, 11_000).allowed, true);
});
