import { createHash, scryptSync, timingSafeEqual } from "node:crypto";

const KEY_LENGTH = 32;
const SCRYPT_OPTIONS = { N: 16_384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 } as const;

let cachedDigest: { key: string; digest: Buffer } | undefined;

function digestPassword(password: string, pepper: string): Buffer {
  const salt = createHash("sha256")
    .update("snhs-admin-password\0")
    .update(pepper)
    .digest();
  return scryptSync(password, salt, KEY_LENGTH, SCRYPT_OPTIONS);
}

function cacheKey(password: string, pepper: string): string {
  return createHash("sha256").update(pepper).update("\0").update(password).digest("hex");
}

/**
 * Hash both passwords with scrypt and compare the digests in constant time.
 * The environment stores the password; this function never compares the raw strings.
 */
export function passwordsMatch(
  submitted: string,
  expected: string,
  pepper: string
): boolean {
  if (submitted.length === 0 || submitted.length > 256) return false;
  const submittedDigest = digestPassword(submitted, pepper);
  const key = cacheKey(expected, pepper);
  if (!cachedDigest || cachedDigest.key !== key) {
    cachedDigest = { key, digest: digestPassword(expected, pepper) };
  }
  return timingSafeEqual(submittedDigest, cachedDigest.digest);
}
