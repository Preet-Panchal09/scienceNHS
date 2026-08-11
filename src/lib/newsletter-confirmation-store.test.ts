import assert from "node:assert/strict";
import test from "node:test";
import {
  consumeNewsletterConfirmationToken,
  hashNewsletterConfirmationToken,
  invalidateNewsletterConfirmationToken,
  NewsletterConfirmationStoreError,
  recordNewsletterConfirmationDelivery,
  registerNewsletterConfirmationToken,
} from "./newsletter-confirmation-store.ts";

interface RpcCall {
  name: string;
  params: Record<string, unknown>;
}

function clientReturning(data: unknown, error: { message?: string } | null = null) {
  const calls: RpcCall[] = [];
  return {
    calls,
    client: {
      async rpc(name: string, params: Record<string, unknown>) {
        calls.push({ name, params });
        return { data, error };
      },
    },
  };
}

test("confirmation store sends only a token fingerprint to Supabase", async () => {
  const token = "v2.secret-bearing-token";
  const expiresAt = Date.now() + 60_000;
  const { client, calls } = clientReturning(null);

  await registerNewsletterConfirmationToken(client, token, expiresAt);

  assert.equal(calls[0].name, "register_newsletter_confirmation_token");
  assert.deepEqual(calls[0].params, {
    p_token_hash: hashNewsletterConfirmationToken(token),
    p_expires_at: new Date(expiresAt).toISOString(),
  });
  assert.doesNotMatch(JSON.stringify(calls[0]), /secret-bearing-token/);
});

test("confirmation store preserves atomic claim outcomes", async () => {
  for (const outcome of ["claimed", "used", "invalid"] as const) {
    const { client } = clientReturning(outcome);
    assert.equal(
      await consumeNewsletterConfirmationToken(client, "signed-token"),
      outcome
    );
  }
});

test("confirmation delivery and invalidation use service-role RPCs", async () => {
  const { client, calls } = clientReturning(null);
  await recordNewsletterConfirmationDelivery(client, "signed-token", "failed");
  await invalidateNewsletterConfirmationToken(client, "signed-token");

  assert.deepEqual(
    calls.map((call) => call.name),
    [
      "record_newsletter_confirmation_delivery",
      "invalidate_newsletter_confirmation_token",
    ]
  );
  assert.equal(
    calls[0].params.p_token_hash,
    hashNewsletterConfirmationToken("signed-token")
  );
});

test("confirmation store fails closed on RPC and response errors", async () => {
  const failed = clientReturning(null, { message: "database unavailable" });
  await assert.rejects(
    consumeNewsletterConfirmationToken(failed.client, "signed-token"),
    NewsletterConfirmationStoreError
  );

  const malformed = clientReturning("unexpected");
  await assert.rejects(
    consumeNewsletterConfirmationToken(malformed.client, "signed-token"),
    NewsletterConfirmationStoreError
  );
});
