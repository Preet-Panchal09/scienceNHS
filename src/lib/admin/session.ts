import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE_NAME = "snhs_desk";
export const SESSION_TTL_SECONDS = 60 * 60 * 12;

interface SessionPayload {
  exp: number;
  fid: string;
}

export function passwordFingerprint(password: string): string {
  return createHash("sha256").update(password).digest("hex").slice(0, 32);
}

export function sessionCookieOptions(secure: boolean) {
  return {
    httpOnly: true,
    secure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

function sign(body: string, secret: string): string {
  return createHmac("sha256", secret).update(body).digest("base64url");
}

export function createSessionToken(
  password: string,
  secret: string,
  nowSeconds: number
): string {
  const payload: SessionPayload = {
    exp: nowSeconds + SESSION_TTL_SECONDS,
    fid: passwordFingerprint(password),
  };
  const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  return `${body}.${sign(body, secret)}`;
}

export function verifySessionToken(
  token: string,
  password: string,
  secret: string,
  nowSeconds: number
): boolean {
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [body, signature] = parts;
  if (!body || !signature) return false;

  const expected = Buffer.from(sign(body, secret));
  const actual = Buffer.from(signature);
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return false;

  let payload: SessionPayload;
  try {
    const parsed: unknown = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (
      !parsed ||
      typeof parsed !== "object" ||
      !("exp" in parsed) ||
      !("fid" in parsed)
    ) {
      return false;
    }
    payload = parsed as SessionPayload;
  } catch {
    return false;
  }

  if (typeof payload.exp !== "number" || !Number.isFinite(payload.exp)) return false;
  if (typeof payload.fid !== "string") return false;
  if (payload.exp <= nowSeconds) return false;
  if (payload.exp > nowSeconds + SESSION_TTL_SECONDS + 60) return false;

  const expectedFingerprint = passwordFingerprint(password);
  const left = createHash("sha256").update(payload.fid).digest();
  const right = createHash("sha256").update(expectedFingerprint).digest();
  return timingSafeEqual(left, right);
}
