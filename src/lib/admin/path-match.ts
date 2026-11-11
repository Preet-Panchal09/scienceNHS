import { createHash, timingSafeEqual } from "node:crypto";

/** Compare a requested URL segment with the configured path without short-circuiting. */
export function pathMatches(requested: string, configured: string): boolean {
  if (requested.length > 200 || configured.length > 200) return false;
  const actual = createHash("sha256").update(requested).digest();
  const expected = createHash("sha256").update(configured).digest();
  return timingSafeEqual(actual, expected);
}
