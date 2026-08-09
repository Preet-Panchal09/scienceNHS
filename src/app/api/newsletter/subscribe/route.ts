import {
  isNewsletterSenderForDomain,
  NEWSLETTER_SENDING_DOMAIN,
  NEWSLETTER_SITE_ORIGIN,
} from "@/lib/newsletter";
import { sendNewsletterWelcomeEmail, upsertNewsletterContact } from "@/lib/resend-marketing";
import { siteUrl } from "@/lib/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ message: "This request could not be accepted." }, { status: 403 });
  }

  const body = (await request.json().catch(() => null)) as
    | { email?: unknown; website?: unknown }
    | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

  if (body?.website) {
    return Response.json({ message: "You’re on the list. Look for the next monthly edition." });
  }
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const newsletterFrom = process.env.NEWSLETTER_FROM;
  const segmentId = process.env.RESEND_NEWSLETTER_SEGMENT_ID;
  if (!resendApiKey || !newsletterFrom || !segmentId) {
    console.error("Newsletter signup is missing Resend marketing configuration.");
    return Response.json(
      { message: "We couldn’t add you just now. Please try again." },
      { status: 503 }
    );
  }
  if (!isNewsletterSenderForDomain(newsletterFrom, NEWSLETTER_SENDING_DOMAIN)) {
    console.error(`NEWSLETTER_FROM must use the verified ${NEWSLETTER_SENDING_DOMAIN} domain.`);
    return Response.json(
      { message: "We couldn’t add you just now. Please try again." },
      { status: 503 }
    );
  }
  if (siteUrl !== NEWSLETTER_SITE_ORIGIN) {
    console.error(`NEXT_PUBLIC_SITE_URL must be ${NEWSLETTER_SITE_ORIGIN} for newsletter delivery.`);
    return Response.json(
      { message: "We couldn’t add you just now. Please try again." },
      { status: 503 }
    );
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
    return Response.json(
      { message: "We couldn’t add you just now. Please try again." },
      { status: 503 }
    );
  }

  return Response.json({ message: "You’re on the list. Check your inbox for a welcome email." });
}
