import { loadClubInfo, loadPublishedBlogs, loadPublishedEvents, loadShowcases } from "@/lib/content";
import {
  buildNewsletterIssue,
  renderNewsletterHtml,
  renderNewsletterText,
} from "@/lib/newsletter";
import { siteUrl } from "@/lib/site";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

interface Subscriber {
  id: string;
  email: string;
  unsubscribe_token: string;
}

async function getActiveSubscribers(): Promise<Subscriber[]> {
  const subscribers: Subscriber[] = [];
  const pageSize = 1000;

  for (let from = 0; ; from += pageSize) {
    const { data, error } = await getSupabaseAdminClient()
      .from("newsletter_subscribers")
      .select("id, email, unsubscribe_token")
      .eq("status", "active")
      .order("id")
      .range(from, from + pageSize - 1);

    if (error) throw new Error(`Could not load newsletter subscribers: ${error.message}`);
    const page = (data ?? []) as Subscriber[];
    subscribers.push(...page);
    if (page.length < pageSize) return subscribers;
  }
}

function chunks<T>(items: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, (index + 1) * size)
  );
}

export async function GET(request: Request) {
  if (!process.env.CRON_SECRET || request.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  if (!process.env.RESEND_API_KEY || !process.env.NEWSLETTER_FROM) {
    return Response.json({ error: "Newsletter email delivery is not configured." }, { status: 503 });
  }

  try {
    const [blogs, events, showcases, clubInfo, subscribers] = await Promise.all([
      loadPublishedBlogs(),
      loadPublishedEvents(),
      loadShowcases(),
      loadClubInfo(),
      getActiveSubscribers(),
    ]);
    const issue = buildNewsletterIssue(blogs, events, showcases);

    if (!subscribers.length) {
      return Response.json({ ok: true, issue: issue.monthKey, sent: 0 });
    }

    let sent = 0;
    for (const [batchIndex, batch] of chunks(subscribers, 100).entries()) {
      const emails = batch.map((subscriber) => {
        const unsubscribeUrl = new URL("/api/newsletter/unsubscribe", siteUrl);
        unsubscribeUrl.searchParams.set("token", subscriber.unsubscribe_token);
        return {
          from: process.env.NEWSLETTER_FROM,
          to: [subscriber.email],
          subject: `${issue.monthLabel} at ${clubInfo.shortName}`,
          html: renderNewsletterHtml(issue, siteUrl, unsubscribeUrl.toString()),
          text: renderNewsletterText(issue, siteUrl, unsubscribeUrl.toString()),
          headers: {
            "List-Unsubscribe": `<${unsubscribeUrl}>`,
            "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
          },
        };
      });

      const response = await fetch("https://api.resend.com/emails/batch", {
        method: "POST",
        headers: {
          authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "content-type": "application/json",
          "idempotency-key": `snhs-newsletter-${issue.monthKey}-${batchIndex}`,
        },
        body: JSON.stringify(emails),
      });

      if (!response.ok) {
        const detail = await response.text();
        throw new Error(`Resend rejected newsletter batch ${batchIndex + 1}: ${response.status} ${detail}`);
      }
      sent += batch.length;
    }

    return Response.json({ ok: true, issue: issue.monthKey, sent });
  } catch (error) {
    console.error("Monthly newsletter failed", error);
    return Response.json({ error: "Monthly newsletter delivery failed." }, { status: 500 });
  }
}
