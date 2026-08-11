import { createHash, timingSafeEqual } from "node:crypto";
import {
  loadClubInfo,
  loadPublishedBlogs,
  loadPublishedEvents,
  loadPublishedJournalEntries,
  loadShowcases,
} from "@/lib/content";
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

const NO_STORE_HEADERS = { "cache-control": "private, no-store" };

function secureEqual(left: string, right: string): boolean {
  const leftDigest = createHash("sha256").update(left).digest();
  const rightDigest = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftDigest, rightDigest);
}

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: NO_STORE_HEADERS });
}

export async function POST(request: Request) {
  const draftSecret =
    process.env.NEWSLETTER_DRAFT_SECRET?.trim() ||
    process.env.CRON_SECRET?.trim();
  const authorization = request.headers.get("authorization") ?? "";
  if (!draftSecret || !secureEqual(authorization, `Bearer ${draftSecret}`)) {
    return new Response("Unauthorized", {
      status: 401,
      headers: NO_STORE_HEADERS,
    });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const newsletterFrom = process.env.NEWSLETTER_FROM;
  const segmentId = process.env.RESEND_NEWSLETTER_SEGMENT_ID;

  if (!resendApiKey || !newsletterFrom || !segmentId) {
    return json({ error: "Newsletter draft creation is not configured." }, 503);
  }
  if (!isNewsletterSenderForDomain(newsletterFrom, NEWSLETTER_SENDING_DOMAIN)) {
    console.error(
      `NEWSLETTER_FROM must use the verified ${NEWSLETTER_SENDING_DOMAIN} domain.`
    );
    return json({ error: "Newsletter sender configuration is invalid." }, 503);
  }
  if (siteUrl !== NEWSLETTER_SITE_ORIGIN) {
    console.error(
      `NEXT_PUBLIC_SITE_URL must be ${NEWSLETTER_SITE_ORIGIN} for newsletter delivery.`
    );
    return json({ error: "Newsletter site URL configuration is invalid." }, 503);
  }

  const requestBody = (await request.json().catch(() => null)) as {
    force?: unknown;
  } | null;
  if (
    requestBody === null ||
    (requestBody.force !== undefined && typeof requestBody.force !== "boolean")
  ) {
    return json({ error: "Request body must contain a boolean force value." }, 400);
  }
  const force = requestBody.force === true;

  try {
    const [blogs, events, showcases, journalEntries, clubInfo] =
      await Promise.all([
        loadPublishedBlogs(),
        loadPublishedEvents(),
        loadShowcases(),
        loadPublishedJournalEntries(),
        loadClubInfo(),
      ]);
    const issue = buildNewsletterIssue(
      blogs,
      events,
      showcases,
      journalEntries
    );
    const draft = await ensureNewsletterBroadcastDraft(
      {
        name: `Center Grove Science NHS newsletter · ${issue.monthKey}`,
        from: newsletterFrom,
        subject: `${issue.monthLabel} at ${clubInfo.shortName}`,
        html: renderNewsletterHtml(issue, siteUrl, RESEND_UNSUBSCRIBE_URL),
        text: renderNewsletterText(issue, siteUrl, RESEND_UNSUBSCRIBE_URL),
      },
      { apiKey: resendApiKey, segmentId },
      { force }
    );

    return json({
      ok: true,
      issue: issue.monthKey,
      broadcastId: draft.id,
      created: draft.created,
      updated: draft.updated,
      status: draft.status,
      skippedReason: draft.skippedReason,
    });
  } catch (error) {
    console.error("Newsletter draft creation failed", error);
    return json({ error: "Newsletter draft creation failed." }, 500);
  }
}
