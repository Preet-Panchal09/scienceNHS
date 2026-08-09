import { loadClubInfo, loadPublishedBlogs, loadPublishedEvents, loadShowcases } from "@/lib/content";
import {
  buildNewsletterIssue,
  isNewsletterSenderForDomain,
  NEWSLETTER_SENDING_DOMAIN,
  NEWSLETTER_SITE_ORIGIN,
  RESEND_UNSUBSCRIBE_URL,
  renderNewsletterHtml,
  renderNewsletterText,
} from "@/lib/newsletter";
import { ensureNewsletterBroadcastDraft } from "@/lib/resend-marketing";
import { siteUrl } from "@/lib/site";

export async function GET(request: Request) {
  if (!process.env.CRON_SECRET || request.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const newsletterFrom = process.env.NEWSLETTER_FROM;
  const segmentId = process.env.RESEND_NEWSLETTER_SEGMENT_ID;

  if (!resendApiKey || !newsletterFrom || !segmentId) {
    return Response.json({ error: "Newsletter draft creation is not configured." }, { status: 503 });
  }
  if (!isNewsletterSenderForDomain(newsletterFrom, NEWSLETTER_SENDING_DOMAIN)) {
    console.error(`NEWSLETTER_FROM must use the verified ${NEWSLETTER_SENDING_DOMAIN} domain.`);
    return Response.json({ error: "Newsletter sender configuration is invalid." }, { status: 503 });
  }
  if (siteUrl !== NEWSLETTER_SITE_ORIGIN) {
    console.error(`NEXT_PUBLIC_SITE_URL must be ${NEWSLETTER_SITE_ORIGIN} for newsletter delivery.`);
    return Response.json({ error: "Newsletter site URL configuration is invalid." }, { status: 503 });
  }

  try {
    const [blogs, events, showcases, clubInfo] = await Promise.all([
      loadPublishedBlogs(),
      loadPublishedEvents(),
      loadShowcases(),
      loadClubInfo(),
    ]);
    const issue = buildNewsletterIssue(blogs, events, showcases);
    const draft = await ensureNewsletterBroadcastDraft(
      {
        name: `Center Grove Science NHS newsletter · ${issue.monthKey}`,
        from: newsletterFrom,
        subject: `${issue.monthLabel} at ${clubInfo.shortName}`,
        html: renderNewsletterHtml(issue, siteUrl, RESEND_UNSUBSCRIBE_URL),
        text: renderNewsletterText(issue, siteUrl, RESEND_UNSUBSCRIBE_URL),
      },
      { apiKey: resendApiKey, segmentId }
    );

    return Response.json({
      ok: true,
      issue: issue.monthKey,
      broadcastId: draft.id,
      created: draft.created,
      status: draft.status,
    });
  } catch (error) {
    console.error("Monthly newsletter draft failed", error);
    return Response.json({ error: "Monthly newsletter draft creation failed." }, { status: 500 });
  }
}
