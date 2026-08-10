import type {
  BlogPost,
  Event,
  JournalEntry,
  Showcase,
} from "../data/types.ts";
import { getBlogDate, getBlogHref } from "./blogs.ts";
import { getEventDate, getEventHref } from "./events.ts";
import { getJournalDate, getJournalHref } from "./journal.ts";
import { getRecentShowcases } from "./showcases.ts";

export interface NewsletterIssue {
  monthKey: string;
  monthLabel: string;
  topicTitle: string;
  topicParagraph: string;
  blog?: BlogPost;
  upcomingEvent?: Event;
  completedEvent?: Event;
  showcases: Showcase[];
  journalEntry?: JournalEntry;
}

export const NEWSLETTER_SENDING_DOMAIN = "news.centergrovesciencenhs.org";
export const NEWSLETTER_SITE_ORIGIN = "https://www.centergrovesciencenhs.org";
export const RESEND_UNSUBSCRIBE_URL = "{{{RESEND_UNSUBSCRIBE_URL}}}";
export const NEWSLETTER_TOPIC_TITLE_PLACEHOLDER = "[Add this month’s topic]";
export const NEWSLETTER_TOPIC_PARAGRAPH_PLACEHOLDER =
  "[Write a short paragraph about this month’s topic. Edit or replace this text before sending.]";

export function isNewsletterSenderForDomain(sender: string, domain: string): boolean {
  const address = (sender.match(/<([^<>]+)>\s*$/)?.[1] ?? sender).trim().toLowerCase();
  const parts = address.split("@");
  return parts.length === 2 && Boolean(parts[0]) && parts[1] === domain.toLowerCase();
}

function toMonthKey(date: Date): string {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

function toUtcDay(date: Date): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

function toEventDay(event: Event): number | null {
  const date = getEventDate(event);
  if (!date) return null;

  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

export function buildNewsletterIssue(
  blogs: readonly BlogPost[],
  events: readonly Event[],
  showcases: readonly Showcase[],
  journalEntries: readonly JournalEntry[],
  issueDate = new Date()
): NewsletterIssue {
  const targetKey = toMonthKey(issueDate);
  const cutoff = toUtcDay(issueDate);
  const datedEvents = events
    .map((event) => ({ event, day: toEventDay(event) }))
    .filter((item): item is { event: Event; day: number } => item.day !== null);

  const blog = blogs
    .filter((post) => {
      const date = getBlogDate(post);
      return date ? toMonthKey(date) === targetKey : false;
    })
    .toSorted(
      (a, b) =>
        (getBlogDate(b)?.getTime() ?? 0) -
        (getBlogDate(a)?.getTime() ?? 0)
    )[0];

  const upcomingEvent = datedEvents
    .filter(({ day }) => day >= cutoff)
    .toSorted((a, b) => a.day - b.day)[0]?.event;
  const completedEvent = datedEvents
    .filter(({ day }) => day < cutoff)
    .toSorted((a, b) => b.day - a.day)[0]?.event;
  const journalEntry = journalEntries
    .filter((entry) => getJournalDate(entry) !== null)
    .toSorted(
      (a, b) =>
        (getJournalDate(b)?.getTime() ?? 0) -
        (getJournalDate(a)?.getTime() ?? 0)
    )[0];

  return {
    monthKey: targetKey,
    monthLabel: new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(issueDate),
    topicTitle: NEWSLETTER_TOPIC_TITLE_PLACEHOLDER,
    topicParagraph: NEWSLETTER_TOPIC_PARAGRAPH_PLACEHOLDER,
    blog,
    upcomingEvent,
    completedEvent,
    showcases: getRecentShowcases(showcases, 2),
    journalEntry,
  };
}

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function absoluteUrl(path: string, origin: string): string {
  return new URL(path, origin).toString();
}

function section(title: string, content?: string): string {
  if (!content) return "";

  return `<tr><td style="padding:32px 36px;border-top:1px solid #ddd2cc"><p style="margin:0 0 16px;font:600 11px/1.3 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#b12232">${escapeHtml(title)}</p>${content}</td></tr>`;
}

function eventMeta(event: Event): string {
  return `${event.date?.month ?? ""} ${event.date?.day ?? ""} / ${event.time.display} / ${event.location.name}`;
}

function renderEventHtml(event: Event, origin: string, linkLabel: string): string {
  return `<h2 style="margin:0 0 8px;font:700 25px/1.15 Georgia,serif;color:#2b2321">${escapeHtml(event.title)}</h2><p style="margin:0 0 12px;font:600 12px/1.5 ui-monospace,monospace;color:#8a2732">${escapeHtml(eventMeta(event))}</p><p style="margin:0 0 12px;font:15px/1.65 Arial,sans-serif;color:#655b57">${escapeHtml(event.descriptions.short)}</p><a href="${absoluteUrl(getEventHref(event), origin)}" style="font:700 13px Arial,sans-serif;color:#b12232">${escapeHtml(linkLabel)} &rarr;</a>`;
}

export function renderNewsletterHtml(
  issue: NewsletterIssue,
  origin: string,
  unsubscribeUrl: string
): string {
  const topicContent = `<!-- EDITABLE MONTHLY TOPIC START --><div style="padding:20px 22px;background:#f6eee7;border-left:4px solid #b12232"><p style="margin:0 0 6px;font:600 10px/1.3 ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#8a2732">Edit before sending</p><h2 style="margin:0 0 10px;font:700 26px/1.15 Georgia,serif;color:#2b2321">${escapeHtml(issue.topicTitle)}</h2><p style="margin:0;font:15px/1.65 Arial,sans-serif;color:#655b57">${escapeHtml(issue.topicParagraph)}</p></div><!-- EDITABLE MONTHLY TOPIC END -->`;
  const blogContent = issue.blog
    ? `<h2 style="margin:0 0 8px;font:700 25px/1.15 Georgia,serif;color:#2b2321">${escapeHtml(issue.blog.title)}</h2><p style="margin:0 0 12px;font:15px/1.65 Arial,sans-serif;color:#655b57">${escapeHtml(issue.blog.excerpt)}</p><a href="${absoluteUrl(getBlogHref(issue.blog), origin)}" style="font:700 13px Arial,sans-serif;color:#b12232">Read this month’s story &rarr;</a>`
    : undefined;
  const showcaseContent = issue.showcases.length
    ? `${issue.showcases
        .map(
          (item) =>
            `<div style="margin:0 0 20px"><p style="margin:0 0 4px;font:700 19px/1.3 Georgia,serif;color:#2b2321">${escapeHtml(item.name)} <span style="font:12px Arial,sans-serif;color:#8a7d77">/ ${escapeHtml(item.classYear)}</span></p><p style="margin:0;font:15px/1.6 Arial,sans-serif;color:#655b57">${escapeHtml(item.contribution)}</p></div>`
        )
        .join("")}<a href="${absoluteUrl("/showcases", origin)}" style="font:700 13px Arial,sans-serif;color:#b12232">Meet our featured members &rarr;</a>`
    : undefined;
  const journalContent = issue.journalEntry
    ? `<p style="margin:0 0 8px;font:15px/1.65 Arial,sans-serif;color:#655b57">The Science NHS Journal shares student investigations, explanations, and reflections. Our newest entry is:</p><h2 style="margin:0 0 8px;font:700 25px/1.15 Georgia,serif;color:#2b2321">${escapeHtml(issue.journalEntry.title)}</h2><p style="margin:0 0 12px;font:15px/1.65 Arial,sans-serif;color:#655b57">${escapeHtml(issue.journalEntry.shortSummary)}</p><a href="${absoluteUrl(getJournalHref(issue.journalEntry), origin)}" style="font:700 13px Arial,sans-serif;color:#b12232">Read the journal entry &rarr;</a>`
    : undefined;
  const preheader = `${issue.monthLabel}: the latest Science NHS stories, events, and spotlights.`;

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#f2ece7"><div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${escapeHtml(preheader)}</div><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f2ece7"><tr><td align="center" style="padding:28px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#fffaf5;border:1px solid #ddd2cc"><tr><td style="padding:38px 36px 34px;border-top:5px solid #b12232"><p style="margin:0 0 10px;font:600 11px/1.3 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#b12232">Center Grove Science NHS / Monthly field notes</p><h1 style="margin:0;font:700 38px/1.04 Georgia,serif;letter-spacing:-.02em;color:#2b2321">${escapeHtml(issue.monthLabel)}</h1><p style="margin:16px 0 0;font:15px/1.65 Arial,sans-serif;color:#655b57">Curiosity, service, and community—collected in one place.</p></td></tr>${section("This month’s topic", topicContent)}${section("Next on the calendar", issue.upcomingEvent ? renderEventHtml(issue.upcomingEvent, origin, "View event details") : undefined)}${section("From our latest event", issue.completedEvent ? renderEventHtml(issue.completedEvent, origin, "See the event recap") : undefined)}${section("Featured spotlights", showcaseContent)}${section("This month’s blog", blogContent)}${section("From the Science NHS Journal", journalContent)}<tr><td style="padding:26px 36px;background:#2b2321;color:#f9f1eb"><p style="margin:0 0 8px;font:12px/1.5 Arial,sans-serif">You received this because you joined the Center Grove Science NHS newsletter.</p><p style="margin:0;font:12px/1.5 Arial,sans-serif"><a href="${unsubscribeUrl}" style="color:#f9f1eb;text-decoration:underline">Unsubscribe</a> &middot; <a href="${origin}" style="color:#f9f1eb;text-decoration:underline">Visit the website</a></p></td></tr></table></td></tr></table></body></html>`;
}

function eventText(event: Event, origin: string): string[] {
  return [
    event.title,
    eventMeta(event),
    event.descriptions.short,
    absoluteUrl(getEventHref(event), origin),
    "",
  ];
}

export function renderNewsletterText(
  issue: NewsletterIssue,
  origin: string,
  unsubscribeUrl: string
): string {
  return [
    `CENTER GROVE SCIENCE NHS — ${issue.monthLabel.toUpperCase()}`,
    "Curiosity, service, and community—collected in one place.",
    "",
    "THIS MONTH’S TOPIC — EDIT BEFORE SENDING",
    issue.topicTitle,
    issue.topicParagraph,
    "",
    ...(issue.upcomingEvent
      ? ["NEXT ON THE CALENDAR", ...eventText(issue.upcomingEvent, origin)]
      : []),
    ...(issue.completedEvent
      ? ["FROM OUR LATEST EVENT", ...eventText(issue.completedEvent, origin)]
      : []),
    ...(issue.showcases.length
      ? [
          "FEATURED SPOTLIGHTS",
          ...issue.showcases.flatMap((item) => [
            `${item.name} — ${item.currentPath}`,
            item.contribution,
            "",
          ]),
          absoluteUrl("/showcases", origin),
          "",
        ]
      : []),
    ...(issue.blog
      ? [
          "THIS MONTH’S BLOG",
          issue.blog.title,
          issue.blog.excerpt,
          absoluteUrl(getBlogHref(issue.blog), origin),
          "",
        ]
      : []),
    ...(issue.journalEntry
      ? [
          "FROM THE SCIENCE NHS JOURNAL",
          "The Science NHS Journal shares student investigations, explanations, and reflections.",
          issue.journalEntry.title,
          issue.journalEntry.shortSummary,
          absoluteUrl(getJournalHref(issue.journalEntry), origin),
          "",
        ]
      : []),
    `Unsubscribe: ${unsubscribeUrl}`,
  ].join("\n");
}
