import assert from "node:assert/strict";
import test from "node:test";
import {
  createNewsletterConfirmationToken,
  isNewsletterConfirmationSecretValid,
  normalizeNewsletterEmail,
  verifyNewsletterConfirmationToken,
} from "./newsletter-consent.ts";

const secret = "a secure confirmation secret with 32+ bytes";

test("newsletter confirmation tokens encrypt, normalize, and recover an email", () => {
  const token = createNewsletterConfirmationToken(" Student@Example.org ", secret, {
    now: 1_000,
    lifetimeMs: 5_000,
    nonce: "fixed-test-nonce-1234",
  });

  assert.equal(
    verifyNewsletterConfirmationToken(token, secret, 5_999),
    "student@example.org"
  );
  assert.doesNotMatch(token, /student/i);
  assert.doesNotMatch(
    token,
    new RegExp(Buffer.from("student@example.org").toString("base64url"))
  );
  assert.equal(normalizeNewsletterEmail(" Student@Example.org "), "student@example.org");
});

test("newsletter confirmation tokens reject tampering and expiry", () => {
  const token = createNewsletterConfirmationToken("student@example.org", secret, {
    now: 1_000,
    lifetimeMs: 5_000,
    nonce: "fixed-test-nonce-1234",
  });
  const [version, iv, ciphertext, tag] = token.split(".");

  assert.equal(
    verifyNewsletterConfirmationToken(
      `${version}.${iv}.${ciphertext}x.${tag}`,
      secret,
      2_000
    ),
    null
  );
  assert.equal(verifyNewsletterConfirmationToken(`${token}\"`, secret, 2_000), null);
  assert.equal(verifyNewsletterConfirmationToken(token, `${secret}!`, 2_000), null);
  assert.equal(verifyNewsletterConfirmationToken(token, secret, 6_000), null);
});

test("newsletter confirmation secrets must contain at least 32 bytes", () => {
  assert.equal(isNewsletterConfirmationSecretValid("too-short"), false);
  assert.equal(isNewsletterConfirmationSecretValid(secret), true);
  assert.throws(() => createNewsletterConfirmationToken("student@example.org", "too-short"));
});
