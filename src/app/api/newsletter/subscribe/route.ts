import {
  isNewsletterSenderForDomain,
  NEWSLETTER_SENDING_DOMAIN,
  NEWSLETTER_SITE_ORIGIN,
} from "@/lib/newsletter";
import {
  createNewsletterSubscribeHandler,
} from "@/lib/newsletter-endpoints";
import {
  createNewsletterConfirmationToken,
  isNewsletterConfirmationSecretValid,
  readNewsletterConfirmationToken,
} from "@/lib/newsletter-consent";
import {
  invalidateNewsletterConfirmationToken,
  registerNewsletterConfirmationToken,
} from "@/lib/newsletter-confirmation-store";
import {
  consumeNewsletterSignupRateLimit,
  getTrustedRequestIdentity,
} from "@/lib/rate-limit";
import { sendNewsletterConfirmationEmail } from "@/lib/resend-marketing";
import { siteUrl } from "@/lib/site";
import { getSupabaseServiceRoleClient } from "@/lib/supabase/service-role";

const RATE_LIMIT = {
  identityLimit: 10,
  emailLimit: 3,
  windowSeconds: 10 * 60,
};

function deliveryConfiguration() {
  const apiKey = process.env.RESEND_API_KEY ?? "";
  const from = process.env.NEWSLETTER_FROM ?? "";
  const segmentId = process.env.RESEND_NEWSLETTER_SEGMENT_ID ?? "";
  const confirmationSecret = process.env.NEWSLETTER_CONFIRMATION_SECRET ?? "";
  return { apiKey, from, segmentId, confirmationSecret };
}

export const POST = createNewsletterSubscribeHandler({
  getRequestIdentity: getTrustedRequestIdentity,
  consumeRateLimit(identity, email) {
    return consumeNewsletterSignupRateLimit(
      getSupabaseServiceRoleClient(),
      identity,
      email,
      {
        ...RATE_LIMIT,
        secret: process.env.NEWSLETTER_RATE_LIMIT_SECRET ?? "",
      }
    );
  },
  isDeliveryConfigured() {
  const { apiKey, from, segmentId, confirmationSecret } =
    deliveryConfiguration();

  const checks = {
    hasApiKey: Boolean(apiKey),
    hasFrom: Boolean(from),
    hasSegmentId: Boolean(segmentId),
    validConfirmationSecret:
      isNewsletterConfirmationSecretValid(confirmationSecret),
    validSenderDomain: isNewsletterSenderForDomain(
      from,
      NEWSLETTER_SENDING_DOMAIN
    ),
    correctSiteOrigin: siteUrl === NEWSLETTER_SITE_ORIGIN,
  };

  console.log("Newsletter delivery configuration:", checks);

  return Object.values(checks).every(Boolean);
},
  createConfirmationToken(email) {
    const secret = deliveryConfiguration().confirmationSecret;
    const token = createNewsletterConfirmationToken(
      email,
      secret
    );
    const claims = readNewsletterConfirmationToken(token, secret);
    if (!claims) throw new Error("Could not read the newly created confirmation token.");
    return { token, expiresAt: claims.expiresAt };
  },
  registerConfirmationToken(token, expiresAt) {
    return registerNewsletterConfirmationToken(
      getSupabaseServiceRoleClient(),
      token,
      expiresAt
    );
  },
  invalidateConfirmationToken(token) {
    return invalidateNewsletterConfirmationToken(
      getSupabaseServiceRoleClient(),
      token
    );
  },
  confirmationUrl(token) {
    const url = new URL("/api/newsletter/confirm", siteUrl);
    url.searchParams.set("token", token);
    return url.toString();
  },
  async sendConfirmationEmail(email, confirmationUrl) {
    const { apiKey, from, segmentId } = deliveryConfiguration();
    await sendNewsletterConfirmationEmail(
      { to: email, from, confirmationUrl },
      { apiKey, segmentId }
    );
  },
});
