import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "node:crypto";

const TOKEN_VERSION = "v2";
const TOKEN_PURPOSE = "newsletter-confirmation";
const DEFAULT_TOKEN_LIFETIME_MS = 24 * 60 * 60 * 1_000;
const MIN_SECRET_BYTES = 32;

export interface NewsletterConfirmationTokenClaims {
  email: string;
  expiresAt: number;
}

interface ConfirmationTokenPayload extends NewsletterConfirmationTokenClaims {
  v: string;
  purpose: string;
  email: string;
  expiresAt: number;
  nonce: string;
}

export function normalizeNewsletterEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isNewsletterConfirmationSecretValid(secret: string): boolean {
  return Buffer.byteLength(secret, "utf8") >= MIN_SECRET_BYTES;
}

function encryptionKey(secret: string): Buffer {
  return createHash("sha256").update(secret, "utf8").digest();
}

export function createNewsletterConfirmationToken(
  email: string,
  secret: string,
  options: { now?: number; lifetimeMs?: number; nonce?: string } = {}
): string {
  if (!isNewsletterConfirmationSecretValid(secret)) {
    throw new Error(
      `NEWSLETTER_CONFIRMATION_SECRET must be at least ${MIN_SECRET_BYTES} bytes.`
    );
  }

  const now = options.now ?? Date.now();
  const payload: ConfirmationTokenPayload = {
    v: TOKEN_VERSION,
    purpose: TOKEN_PURPOSE,
    email: normalizeNewsletterEmail(email),
    expiresAt: now + (options.lifetimeMs ?? DEFAULT_TOKEN_LIFETIME_MS),
    nonce: options.nonce ?? randomBytes(16).toString("base64url"),
  };
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", encryptionKey(secret), iv);
  cipher.setAAD(Buffer.from(TOKEN_PURPOSE, "utf8"));
  const ciphertext = Buffer.concat([
    cipher.update(JSON.stringify(payload), "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();

  return [
    TOKEN_VERSION,
    iv.toString("base64url"),
    ciphertext.toString("base64url"),
    tag.toString("base64url"),
  ].join(".");
}

export function readNewsletterConfirmationToken(
  token: string,
  secret: string,
  now = Date.now()
): NewsletterConfirmationTokenClaims | null {
  if (
    !isNewsletterConfirmationSecretValid(secret) ||
    token.length > 1_024 ||
    !/^v2\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)
  ) {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 4 || parts[0] !== TOKEN_VERSION) return null;

  try {
    const iv = Buffer.from(parts[1], "base64url");
    const ciphertext = Buffer.from(parts[2], "base64url");
    const tag = Buffer.from(parts[3], "base64url");
    if (iv.length !== 12 || tag.length !== 16 || ciphertext.length === 0) {
      return null;
    }

    const decipher = createDecipheriv("aes-256-gcm", encryptionKey(secret), iv);
    decipher.setAAD(Buffer.from(TOKEN_PURPOSE, "utf8"));
    decipher.setAuthTag(tag);
    const plaintext = Buffer.concat([
      decipher.update(ciphertext),
      decipher.final(),
    ]).toString("utf8");
    const parsed = JSON.parse(plaintext) as Partial<ConfirmationTokenPayload>;
    if (
      parsed.v !== TOKEN_VERSION ||
      parsed.purpose !== TOKEN_PURPOSE ||
      typeof parsed.email !== "string" ||
      parsed.email !== normalizeNewsletterEmail(parsed.email) ||
      parsed.email.length === 0 ||
      parsed.email.length > 254 ||
      typeof parsed.expiresAt !== "number" ||
      !Number.isSafeInteger(parsed.expiresAt) ||
      parsed.expiresAt <= now ||
      typeof parsed.nonce !== "string" ||
      parsed.nonce.length < 16
    ) {
      return null;
    }

    return { email: parsed.email, expiresAt: parsed.expiresAt };
  } catch {
    return null;
  }
}

export function verifyNewsletterConfirmationToken(
  token: string,
  secret: string,
  now = Date.now()
): string | null {
  return readNewsletterConfirmationToken(token, secret, now)?.email ?? null;
}
