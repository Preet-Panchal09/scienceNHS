import { createHash } from "node:crypto";
import {
  isNewsletterSenderForDomain,
  NEWSLETTER_SENDING_DOMAIN,
  NEWSLETTER_SITE_ORIGIN,
} from "@/lib/newsletter";
import {
  sendNewsletterWelcomeEmail,
  upsertNewsletterContact,
} from "@/lib/resend-marketing";
import { consumeRateLimit } from "@/lib/rate-limit";
import { siteUrl } from "@/lib/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 1_024;
const RATE_LIMIT = { limit: 5, windowMs: 10 * 60 * 1_000 };

interface SignupBody {
  email?: unknown;
  website?: unknown;
}

function json(message: string, status = 200, headers?: HeadersInit) {
  return Response.json(
    { message },
    {
      status,
      headers: {
        "cache-control": "private, no-store",
        ...headers,
      },
    }
  );
}

function hasTrustedOrigin(request: Request): boolean {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;

  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

async function readSignupBody(request: Request): Promise<
  | { body: SignupBody }
  | { error: "invalid" | "too-large" }
> {
  const declaredLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return { error: "too-large" };
  }

  if (!request.body) return { error: "invalid" };

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let received = 0;
  let text = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    received += value.byteLength;
    if (received > MAX_BODY_BYTES) {
      await reader.cancel();
      return { error: "too-large" };
    }
    text += decoder.decode(value, { stream: true });
  }
  text += decoder.decode();

  try {
    const body = JSON.parse(text) as unknown;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return { error: "invalid" };
    }
    return { body: body as SignupBody };
  } catch {
    return { error: "invalid" };
  }
}

function clientKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0];
  const address = (forwardedFor ?? request.headers.get("x-real-ip") ?? "unknown")
    .trim()
    .slice(0, 128);
  return createHash("sha256").update(address).digest("hex");
}

export async function POST(request: Request) {
  if (!hasTrustedOrigin(request)) {
    return json("This request could not be accepted.", 403);
  }

  if (request.headers.get("content-type")?.split(";", 1)[0] !== "application/json") {
    return json("This request must use JSON.", 415);
  }

  const parsed = await readSignupBody(request);
  if ("error" in parsed) {
    return parsed.error === "too-large"
      ? json("This request was too large.", 413)
      : json("Please enter a valid email address.", 400);
  }

  const { body } = parsed;
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

  if (body.website) {
    return json("You’re on the list. Look for the next monthly edition.");
  }
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return json("Please enter a valid email address.", 400);
  }

  const rateLimit = consumeRateLimit(clientKey(request), RATE_LIMIT);
  if (!rateLimit.allowed) {
    return json(
      "Too many signup attempts. Please wait a few minutes and try again.",
      429,
      { "retry-after": String(rateLimit.retryAfterSeconds) }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const newsletterFrom = process.env.NEWSLETTER_FROM;
  const segmentId = process.env.RESEND_NEWSLETTER_SEGMENT_ID;
  if (!resendApiKey || !newsletterFrom || !segmentId) {
    console.error("Newsletter signup is missing Resend marketing configuration.");
    return json("We couldn’t add you just now. Please try again.", 503);
  }
  if (!isNewsletterSenderForDomain(newsletterFrom, NEWSLETTER_SENDING_DOMAIN)) {
    console.error(
      `NEWSLETTER_FROM must use the verified ${NEWSLETTER_SENDING_DOMAIN} domain.`
    );
    return json("We couldn’t add you just now. Please try again.", 503);
  }
  if (siteUrl !== NEWSLETTER_SITE_ORIGIN) {
    console.error(
      `NEXT_PUBLIC_SITE_URL must be ${NEWSLETTER_SITE_ORIGIN} for newsletter delivery.`
    );
    return json("We couldn’t add you just now. Please try again.", 503);
  }

  try {
    const config = { apiKey: resendApiKey, segmentId };
    await upsertNewsletterContact(email, config);
    await sendNewsletterWelcomeEmail(
      { to: email, from: newsletterFrom, siteOrigin: siteUrl },
      config
    );
  } catch (error) {
    console.error("Newsletter subscription failed", error);
    return json("We couldn’t add you just now. Please try again.", 503);
  }

  return json("You’re on the list. Check your inbox for a welcome email.");
}
