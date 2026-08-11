import {
  isNewsletterSenderForDomain,
  NEWSLETTER_SENDING_DOMAIN,
  NEWSLETTER_SITE_ORIGIN,
} from "@/lib/newsletter";
import { createNewsletterConfirmationHandlers } from "@/lib/newsletter-endpoints";
import {
  isNewsletterConfirmationSecretValid,
  verifyNewsletterConfirmationToken,
} from "@/lib/newsletter-consent";
import {
  consumeNewsletterConfirmationToken,
  recordNewsletterConfirmationDelivery,
} from "@/lib/newsletter-confirmation-store";
import {
  activateNewsletterContactAfterConfirmation,
  sendNewsletterWelcomeEmail,
} from "@/lib/resend-marketing";
import { siteUrl } from "@/lib/site";
import { getSupabaseServiceRoleClient } from "@/lib/supabase/service-role";

function deliveryConfiguration() {
  const apiKey = process.env.RESEND_API_KEY ?? "";
  const from = process.env.NEWSLETTER_FROM ?? "";
  const segmentId = process.env.RESEND_NEWSLETTER_SEGMENT_ID ?? "";
  const confirmationSecret = process.env.NEWSLETTER_CONFIRMATION_SECRET ?? "";
  return { apiKey, from, segmentId, confirmationSecret };
}

const handlers = createNewsletterConfirmationHandlers({
  verifyToken(token) {
    const secret = deliveryConfiguration().confirmationSecret;
    return isNewsletterConfirmationSecretValid(secret)
      ? verifyNewsletterConfirmationToken(token, secret)
      : null;
  },
  isDeliveryConfigured() {
    const { apiKey, from, segmentId } = deliveryConfiguration();
    return Boolean(
      apiKey &&
        from &&
        segmentId &&
        isNewsletterSenderForDomain(from, NEWSLETTER_SENDING_DOMAIN) &&
        siteUrl === NEWSLETTER_SITE_ORIGIN
    );
  },
  claimToken(token) {
    return consumeNewsletterConfirmationToken(
      getSupabaseServiceRoleClient(),
      token
    );
  },
  recordDelivery(token, status) {
    return recordNewsletterConfirmationDelivery(
      getSupabaseServiceRoleClient(),
      token,
      status
    );
  },
  async activateContact(email) {
    const { apiKey, segmentId } = deliveryConfiguration();
    await activateNewsletterContactAfterConfirmation(email, {
      apiKey,
      segmentId,
    });
  },
  async sendWelcomeEmail(email) {
    const { apiKey, from, segmentId } = deliveryConfiguration();
    await sendNewsletterWelcomeEmail(
      { to: email, from, siteOrigin: siteUrl },
      { apiKey, segmentId }
    );
  },
});

export const GET = handlers.GET;
export const POST = handlers.POST;
