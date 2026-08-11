import { createHash } from "node:crypto";

export type NewsletterConfirmationClaim = "claimed" | "used" | "invalid";
export type NewsletterConfirmationDelivery = "succeeded" | "failed";

interface ConfirmationStoreClient {
  rpc(
    functionName:
      | "register_newsletter_confirmation_token"
      | "consume_newsletter_confirmation_token"
      | "record_newsletter_confirmation_delivery"
      | "invalidate_newsletter_confirmation_token",
    params: Record<string, unknown>
  ): PromiseLike<{ data: unknown; error: { message?: string } | null }>;
}

export class NewsletterConfirmationStoreError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NewsletterConfirmationStoreError";
  }
}

export function hashNewsletterConfirmationToken(token: string): string {
  return createHash("sha256").update(token, "utf8").digest("hex");
}

function requireSuccess(
  action: string,
  error: { message?: string } | null
): void {
  if (!error) return;
  throw new NewsletterConfirmationStoreError(
    `${action}: ${error.message ?? "unknown Supabase error"}`
  );
}

export async function registerNewsletterConfirmationToken(
  client: ConfirmationStoreClient,
  token: string,
  expiresAt: number
): Promise<void> {
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= Date.now()) {
    throw new Error("Confirmation token expiry must be in the future.");
  }
  const { error } = await client.rpc(
    "register_newsletter_confirmation_token",
    {
      p_token_hash: hashNewsletterConfirmationToken(token),
      p_expires_at: new Date(expiresAt).toISOString(),
    }
  );
  requireSuccess("Could not register newsletter confirmation", error);
}

export async function consumeNewsletterConfirmationToken(
  client: ConfirmationStoreClient,
  token: string
): Promise<NewsletterConfirmationClaim> {
  const { data, error } = await client.rpc(
    "consume_newsletter_confirmation_token",
    { p_token_hash: hashNewsletterConfirmationToken(token) }
  );
  requireSuccess("Could not consume newsletter confirmation", error);
  if (data === "claimed" || data === "used" || data === "invalid") {
    return data;
  }
  throw new NewsletterConfirmationStoreError(
    "Supabase returned an invalid newsletter confirmation result."
  );
}

export async function recordNewsletterConfirmationDelivery(
  client: ConfirmationStoreClient,
  token: string,
  status: NewsletterConfirmationDelivery
): Promise<void> {
  const { error } = await client.rpc(
    "record_newsletter_confirmation_delivery",
    {
      p_token_hash: hashNewsletterConfirmationToken(token),
      p_status: status,
    }
  );
  requireSuccess("Could not record newsletter confirmation delivery", error);
}

export async function invalidateNewsletterConfirmationToken(
  client: ConfirmationStoreClient,
  token: string
): Promise<void> {
  const { error } = await client.rpc(
    "invalidate_newsletter_confirmation_token",
    { p_token_hash: hashNewsletterConfirmationToken(token) }
  );
  requireSuccess("Could not invalidate newsletter confirmation", error);
}
