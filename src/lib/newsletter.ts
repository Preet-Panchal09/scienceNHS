import type { BlogPost, Event, Showcase } from "../data/types.ts";
import { getBlogDate } from "./blogs.ts";
import { getEventDate, getEventHref } from "./events.ts";

export interface NewsletterIssue {
  monthKey: string;
  monthLabel: string;
  blogs: BlogPost[];
  events: Event[];
  showcases: Showcase[];
}

export const NEWSLETTER_SENDING_DOMAIN = "news.centergrovesciencenhs.org";
export const NEWSLETTER_SITE_ORIGIN = "https://www.centergrovesciencenhs.org";
export const RESEND_UNSUBSCRIBE_URL = "{{{RESEND_UNSUBSCRIBE_URL}}}";

export function isNewsletterSenderForDomain(sender: string, domain: string): boolean {
  const address = (sender.match(/<([^<>]+)>\s*$/)?.[1] ?? sender).trim().toLowerCase();
  const parts = address.split("@");
  return parts.length === 2 && Boolean(parts[0]) && parts[1] === domain.toLowerCase();
}

function toMonthKey(date: Date): string {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function getPreviousMonth(date = new Date()): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - 1, 1, 12));
}

export function buildNewsletterIssue(
  blogs: readonly BlogPost[],
  events: readonly Event[],
  showcases: readonly Showcase[],
  issueMonth = getPreviousMonth()
): NewsletterIssue {
  const targetKey = toMonthKey(issueMonth);
  const matchingShowcases = showcases.filter((item) => item.newsletterMonths?.includes(targetKey));

  return {
    monthKey: targetKey,
    monthLabel: new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(issueMonth),
    blogs: blogs.filter((post) => {
      const date = getBlogDate(post);
      return date ? toMonthKey(date) === targetKey : false;
    }),
    events: events.filter((event) => {
      const date = getEventDate(event);
      return date ? toMonthKey(date) === targetKey : false;
    }),
    showcases: matchingShowcases.length ? matchingShowcases : showcases.slice(0, 2),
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

function section(title: string, content: string): string {
  return `<tr><td style="padding:32px 36px;border-top:1px solid #ddd2cc"><p style="margin:0 0 16px;font:600 11px/1.3 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#b12232">${title}</p>${content}</td></tr>`;
}

export function renderNewsletterHtml(issue: NewsletterIssue, origin: string, unsubscribeUrl: string): string {
  const blogContent = issue.blogs.length
    ? issue.blogs.map((post) => `<div style="margin:0 0 22px"><h2 style="margin:0 0 8px;font:700 25px/1.15 Georgia,serif;color:#2b2321">${escapeHtml(post.title)}</h2><p style="margin:0 0 12px;font:15px/1.65 Arial,sans-serif;color:#655b57">${escapeHtml(post.excerpt)}</p><a href="${absoluteUrl(`/blogs/${post.slug}`, origin)}" style="font:700 13px Arial,sans-serif;color:#b12232">Read the story →</a></div>`).join("")
    : `<p style="margin:0;font:15px/1.65 Arial,sans-serif;color:#655b57">No new chapter story was published this month. The <a href="${absoluteUrl("/blogs", origin)}" style="color:#b12232">blog archive</a> is always open.</p>`;
  const showcaseContent = issue.showcases.length
    ? issue.showcases.map((item) => `<div style="margin:0 0 20px"><p style="margin:0 0 4px;font:700 18px/1.3 Georgia,serif;color:#2b2321">${escapeHtml(item.name)} <span style="font:12px Arial,sans-serif;color:#8a7d77">/ ${escapeHtml(item.classYear)}</span></p><p style="margin:0;font:15px/1.6 Arial,sans-serif;color:#655b57">${escapeHtml(item.contribution)}</p></div>`).join("") + `<a href="${absoluteUrl("/showcases", origin)}" style="font:700 13px Arial,sans-serif;color:#b12232">Meet the chapter →</a>`
    : `<p style="margin:0;font:15px/1.65 Arial,sans-serif;color:#655b57">New member profiles are being prepared.</p>`;
  const eventContent = issue.events.length
    ? issue.events.map((event) => `<div style="margin:0 0 20px"><p style="margin:0 0 5px;font:700 20px/1.3 Georgia,serif;color:#2b2321">${escapeHtml(event.title)}</p><p style="margin:0 0 10px;font:13px/1.5 ui-monospace,monospace;color:#8a2732">${escapeHtml(`${event.date?.month ?? ""} ${event.date?.day ?? ""} · ${event.time.display} · ${event.location.name}`)}</p><p style="margin:0 0 11px;font:15px/1.6 Arial,sans-serif;color:#655b57">${escapeHtml(event.descriptions.short)}</p><a href="${absoluteUrl(getEventHref(event), origin)}" style="font:700 13px Arial,sans-serif;color:#b12232">View event →</a></div>`).join("")
    : `<p style="margin:0;font:15px/1.65 Arial,sans-serif;color:#655b57">There was no published event this month. Visit the <a href="${absoluteUrl("/events", origin)}" style="color:#b12232">event calendar</a> for what’s next.</p>`;

  return `<!doctype html><html><body style="margin:0;background:#f2ece7"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f2ece7"><tr><td align="center" style="padding:28px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#fffaf5;border:1px solid #ddd2cc"><tr><td style="padding:38px 36px 34px;border-top:5px solid #b12232"><p style="margin:0 0 10px;font:600 11px/1.3 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#b12232">Center Grove Science NHS / Monthly field notes</p><h1 style="margin:0;font:700 38px/1.04 Georgia,serif;color:#2b2321">${escapeHtml(issue.monthLabel)}</h1><p style="margin:16px 0 0;font:15px/1.65 Arial,sans-serif;color:#655b57">A month of curiosity, service, and community—collected in one place.</p></td></tr>${section("From the blog", blogContent)}${section("People of Science NHS", showcaseContent)}${section("In the field", eventContent)}<tr><td style="padding:26px 36px;background:#2b2321;color:#f9f1eb"><p style="margin:0 0 8px;font:12px/1.5 Arial,sans-serif">You received this because you joined the Center Grove Science NHS newsletter.</p><p style="margin:0;font:12px/1.5 Arial,sans-serif"><a href="${unsubscribeUrl}" style="color:#f9f1eb;text-decoration:underline">Unsubscribe</a> · <a href="${origin}" style="color:#f9f1eb;text-decoration:underline">Visit the website</a></p></td></tr></table></td></tr></table></body></html>`;
}

export function renderNewsletterText(issue: NewsletterIssue, origin: string, unsubscribeUrl: string): string {
  return [
    `CENTER GROVE SCIENCE NHS — ${issue.monthLabel.toUpperCase()}`,
    "A month of curiosity, service, and community.", "", "FROM THE BLOG",
    ...(issue.blogs.length ? issue.blogs.flatMap((post) => [post.title, post.excerpt, absoluteUrl(`/blogs/${post.slug}`, origin), ""]) : [`No new story this month. ${absoluteUrl("/blogs", origin)}`, ""]),
    "PEOPLE OF SCIENCE NHS",
    ...(issue.showcases.length ? issue.showcases.flatMap((item) => [`${item.name} — ${item.currentPath}`, item.contribution, ""]) : ["New member profiles are being prepared.", ""]),
    "IN THE FIELD",
    ...(issue.events.length ? issue.events.flatMap((event) => [event.title, `${event.date?.month ?? ""} ${event.date?.day ?? ""} · ${event.time.display} · ${event.location.name}`, event.descriptions.short, absoluteUrl(getEventHref(event), origin), ""]) : [`No published event this month. ${absoluteUrl("/events", origin)}`, ""]),
    `Unsubscribe: ${unsubscribeUrl}`,
  ].join("\n");
}
