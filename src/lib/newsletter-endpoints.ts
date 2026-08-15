import { normalizeNewsletterEmail } from "./newsletter-consent.ts";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SIGNUP_MAX_BODY_BYTES = 1_024;
const CONFIRMATION_MAX_BODY_BYTES = 2_048;

interface SignupBody {
  email?: unknown;
  website?: unknown;
}

export interface NewsletterSubscribeDependencies {
  getRequestIdentity(request: Request): string | null;
  consumeRateLimit(
    identity: string,
    normalizedEmail: string
  ): Promise<{ allowed: boolean; retryAfterSeconds: number }>;
  isDeliveryConfigured(): boolean;
  createConfirmationToken(email: string): { token: string; expiresAt: number };
  registerConfirmationToken(token: string, expiresAt: number): Promise<void>;
  invalidateConfirmationToken(token: string): Promise<void>;
  confirmationUrl(token: string): string;
  sendConfirmationEmail(email: string, confirmationUrl: string): Promise<void>;
}

export interface NewsletterConfirmationDependencies {
  verifyToken(token: string): string | null;
  isDeliveryConfigured(): boolean;
  claimToken(token: string): Promise<"claimed" | "used" | "invalid">;
  recordDelivery(token: string, status: "succeeded" | "failed"): Promise<void>;
  activateContact(email: string): Promise<void>;
  sendWelcomeEmail(email: string): Promise<void>;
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
  const secFetchSite = request.headers.get("sec-fetch-site");

  if (secFetchSite === "cross-site") return false;

  const origin = request.headers.get("origin");

  // Some same-origin form submissions can legitimately send
  // Origin: null. Only accept that case when Fetch Metadata confirms
  // the request is same-origin.
  if (origin === "null") {
    return secFetchSite === "same-origin";
  }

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
  if (
    Number.isFinite(declaredLength) &&
    declaredLength > SIGNUP_MAX_BODY_BYTES
  ) {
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
    if (received > SIGNUP_MAX_BODY_BYTES) {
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

export function createNewsletterSubscribeHandler(
  dependencies: NewsletterSubscribeDependencies
) {
  return async function POST(request: Request): Promise<Response> {
    if (!hasTrustedOrigin(request)) {
      return json("This request could not be accepted.", 403);
    }

    if (
      request.headers.get("content-type")?.split(";", 1)[0] !==
      "application/json"
    ) {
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
      typeof body.email === "string"
        ? normalizeNewsletterEmail(body.email)
        : "";

    if (body.website) {
      return json("Check your inbox for a confirmation link.");
    }
    if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
      return json("Please enter a valid email address.", 400);
    }

    const requestIdentity = dependencies.getRequestIdentity(request);
    if (!requestIdentity) {
      console.error(
        "Newsletter signup could not determine a trusted request identity."
      );
      return json("We couldn't add you just now. Please try again.", 503);
    }

    try {
      const rateLimit = await dependencies.consumeRateLimit(
        requestIdentity,
        email
      );
      if (!rateLimit.allowed) {
        return json(
          "Too many signup attempts. Please wait a few minutes and try again.",
          429,
          { "retry-after": String(rateLimit.retryAfterSeconds) }
        );
      }
    } catch (error) {
      console.error("Newsletter signup rate limiting failed", error);
      return json("We couldn't add you just now. Please try again.", 503);
    }

    if (!dependencies.isDeliveryConfigured()) {
      console.error("Newsletter signup is missing Resend marketing configuration.");
      return json("We couldn't add you just now. Please try again.", 503);
    }

    try {
      const { token, expiresAt } = dependencies.createConfirmationToken(email);
      await dependencies.registerConfirmationToken(token, expiresAt);
      try {
        await dependencies.sendConfirmationEmail(
          email,
          dependencies.confirmationUrl(token)
        );
      } catch (error) {
        try {
          await dependencies.invalidateConfirmationToken(token);
        } catch (invalidationError) {
          console.error(
            "Newsletter confirmation invalidation failed",
            invalidationError
          );
        }
        throw error;
      }
    } catch (error) {
      console.error("Newsletter subscription failed", error);
      return json("We couldn't add you just now. Please try again.", 503);
    }

    return json(
      "Check your inbox for a confirmation link. You are not subscribed until you confirm."
    );
  };
}

function confirmationPage(
  title: string,
  message: string,
  options: { status?: number; token?: string } = {}
): Response {
  const form = options.token
    ? `<form method="post" action="/api/newsletter/confirm"><input type="hidden" name="token" value="${options.token}"><button type="submit">Confirm newsletter signup</button></form>`
    : `<p><a href="/">Return to the Science NHS website</a></p>`;
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>${title}</title></head><body><main><h1>${title}</h1><p>${message}</p>${form}</main></body></html>`,
    {
      status: options.status ?? 200,
      headers: {
        "cache-control": "private, no-store",
        "content-type": "text/html; charset=utf-8",
        "content-security-policy":
          "default-src 'none'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
        "referrer-policy": "no-referrer",
        "x-content-type-options": "nosniff",
      },
    }
  );
}

export function createNewsletterConfirmationHandlers(
  dependencies: NewsletterConfirmationDependencies
) {
  async function GET(request: Request): Promise<Response> {
    const token = new URL(request.url).searchParams.get("token") ?? "";
    if (!dependencies.verifyToken(token)) {
      return confirmationPage(
        "This confirmation link is not valid",
        "The link may have expired or already been changed. Submit the newsletter form again to receive a new link.",
        { status: 400 }
      );
    }

    return confirmationPage(
      "Confirm your newsletter signup",
      "Select the button below to join the monthly Center Grove Science NHS newsletter.",
      { token }
    );
  }

  async function POST(request: Request): Promise<Response> {
    if (!hasTrustedOrigin(request)) {
  console.error("Newsletter confirmation origin check failed", {
    origin: request.headers.get("origin"),
    secFetchSite: request.headers.get("sec-fetch-site"),
    urlOrigin: new URL(request.url).origin,
  });

  return confirmationPage(
    "Confirmation not accepted",
    "Please open the link from your email again.",
    { status: 403 }
  );
}
    if (
      request.headers.get("content-type")?.split(";", 1)[0] !==
      "application/x-www-form-urlencoded"
    ) {
      return confirmationPage(
        "Confirmation not accepted",
        "Please open the link from your email again.",
        { status: 415 }
      );
    }
    const declaredLength = Number(request.headers.get("content-length"));
    if (
      Number.isFinite(declaredLength) &&
      declaredLength > CONFIRMATION_MAX_BODY_BYTES
    ) {
      return confirmationPage(
        "Confirmation not accepted",
        "Please open the link from your email again.",
        { status: 413 }
      );
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > CONFIRMATION_MAX_BODY_BYTES) {
      return confirmationPage(
        "Confirmation not accepted",
        "Please open the link from your email again.",
        { status: 413 }
      );
    }

    const token = new URLSearchParams(rawBody).get("token") ?? "";
    const email = dependencies.verifyToken(token);
    if (!email) {
      return confirmationPage(
        "This confirmation link is not valid",
        "The link may have expired or already been changed. Submit the newsletter form again to receive a new link.",
        { status: 400 }
      );
    }

    if (!dependencies.isDeliveryConfigured()) {
      console.error(
        "Newsletter confirmation is missing valid delivery configuration."
      );
      return confirmationPage(
        "We could not confirm your signup",
        "Please try the confirmation link again in a few minutes.",
        { status: 503 }
      );
    }

    let claim: "claimed" | "used" | "invalid";
    try {
      claim = await dependencies.claimToken(token);
    } catch (error) {
      console.error("Newsletter confirmation claim failed", error);
      return confirmationPage(
        "We could not confirm your signup",
        "Please try again in a few minutes.",
        { status: 503 }
      );
    }
    if (claim !== "claimed") {
      return confirmationPage(
        "This confirmation link is not valid",
        "The link may have expired, changed, or already been used. Submit the newsletter form again to receive a new link.",
        { status: 400 }
      );
    }

    try {
      await dependencies.activateContact(email);
    } catch (error) {
      console.error("Newsletter confirmation failed", error);
      try {
        await dependencies.recordDelivery(token, "failed");
      } catch (recordError) {
        console.error("Newsletter confirmation failure recording failed", recordError);
      }
      return confirmationPage(
        "We could not confirm your signup",
        "Submit the newsletter form again to receive a new confirmation link.",
        { status: 503 }
      );
    }

    try {
      await dependencies.recordDelivery(token, "succeeded");
    } catch (error) {
      // Consumption is already terminal. Recording is operational telemetry and
      // must never invite a second contact activation.
      console.error("Newsletter confirmation success recording failed", error);
    }
    try {
      await dependencies.sendWelcomeEmail(email);
    } catch (error) {
      // The consent-critical contact operation succeeded. A missing welcome
      // email must not turn the single-use token into a reactivation capability.
      console.error("Newsletter welcome email failed", error);
    }

    return confirmationPage(
      "Your newsletter signup is confirmed",
      "You are on the list. Look for a welcome email and the next monthly edition."
    );
  }

  return { GET, POST };
}
