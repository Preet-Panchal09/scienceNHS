import type {
  BlogPost,
  Event,
  JournalEntry,
  Showcase,
} from "../data/types.ts";
import {
  formatBlogDate,
  getBlogDate,
  getBlogHref,
} from "./blogs.ts";
import { getEventDateKey, getEventHref } from "./events.ts";
import {
  getDateKeyInTimeZone,
  getMonthKeyInTimeZone,
  SITE_TIME_ZONE,
} from "./dates.ts";
import {
  formatJournalDate,
  getJournalDate,
  getJournalHref,
} from "./journal.ts";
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

const EMAIL_COLORS = {
  canvas: "#f1eae4",
  paper: "#fffaf5",
  surface: "#fffdf9",
  surfaceSoft: "#f5ede7",
  border: "#ddd2cc",
  ink: "#2b2321",
  muted: "#655b57",
  quiet: "#887a74",
  primary: "#b12232",
  primaryDark: "#8a2732",
} as const;

const EVENT_BADGE_COLORS: Record<
  Event["category"],
  { background: string; text: string }
> = {
  Outreach: { background: "#fdf0f1", text: "#a51f31" },
  Internal: { background: "#f1efed", text: "#514843" },
  Community: { background: "#edf2ff", text: "#3451a3" },
  Fundraiser: { background: "#fff4d6", text: "#755600" },
};

export function isNewsletterSenderForDomain(sender: string, domain: string): boolean {
  const address = (sender.match(/<([^<>]+)>\s*$/)?.[1] ?? sender).trim().toLowerCase();
  const parts = address.split("@");
  return parts.length === 2 && Boolean(parts[0]) && parts[1] === domain.toLowerCase();
}

export function buildNewsletterIssue(
  blogs: readonly BlogPost[],
  events: readonly Event[],
  showcases: readonly Showcase[],
  journalEntries: readonly JournalEntry[],
  issueDate = new Date()
): NewsletterIssue {
  const targetKey = getMonthKeyInTimeZone(issueDate);
  const cutoff = getDateKeyInTimeZone(issueDate);
  const datedEvents = events
    .map((event) => ({ event, day: getEventDateKey(event) }))
    .filter((item): item is { event: Event; day: string } => item.day !== null);

  const blog = blogs
    .filter((post) => {
      const date = getBlogDate(post);
      return date ? getMonthKeyInTimeZone(date) === targetKey : false;
    })
    .toSorted(
      (a, b) =>
        (getBlogDate(b)?.getTime() ?? 0) -
        (getBlogDate(a)?.getTime() ?? 0)
    )[0];

  const upcomingEvent = datedEvents
    .filter(({ day }) => day >= cutoff)
    .toSorted((a, b) => a.day.localeCompare(b.day))[0]?.event;
  const completedEvent = datedEvents
    .filter(({ day }) => day < cutoff)
    .toSorted((a, b) => b.day.localeCompare(a.day))[0]?.event;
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
      timeZone: SITE_TIME_ZONE,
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

function htmlUrl(path: string, origin: string): string {
  return escapeHtml(absoluteUrl(path, origin));
}

function renderButton(label: string, href: string): string {
  return `<table role="presentation" cellspacing="0" cellpadding="0"><tr><td style="background:${EMAIL_COLORS.primary}"><a href="${escapeHtml(href)}" style="display:inline-block;padding:12px 17px;font:700 13px/1 Arial,sans-serif;text-decoration:none;color:${EMAIL_COLORS.paper}">${escapeHtml(label)} &rarr;</a></td></tr></table>`;
}

function renderSection(
  eyebrow: string,
  title: string,
  content?: string
): string {
  if (!content) return "";

  return `<tr><td class="content-pad" style="padding:42px 36px;border-top:1px solid ${EMAIL_COLORS.border}"><p style="margin:0 0 7px;font:700 10px/1.3 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.14em;text-transform:uppercase;color:${EMAIL_COLORS.primary}">${escapeHtml(eyebrow)}</p><h2 style="margin:0 0 22px;font:700 27px/1.12 Georgia,Times,serif;letter-spacing:-.015em;color:${EMAIL_COLORS.ink}">${escapeHtml(title)}</h2>${content}</td></tr>`;
}

function eventMeta(event: Event): string {
  return `${event.date?.month ?? ""} ${event.date?.day ?? ""} / ${event.time.display} / ${event.location.name}`;
}

function renderEventCard(
  event: Event,
  origin: string,
  linkLabel: string
): string {
  const badge = EVENT_BADGE_COLORS[event.category];
  const href = absoluteUrl(getEventHref(event), origin);
  const alt = `${event.title} at ${event.location.name}`;

  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid ${EMAIL_COLORS.border};background:${EMAIL_COLORS.surface}"><tr><td><a href="${escapeHtml(href)}"><img class="card-image" src="${htmlUrl(event.primaryImage, origin)}" width="606" alt="${escapeHtml(alt)}" style="display:block;width:100%;height:270px;object-fit:cover;border:0"></a></td></tr><tr><td style="padding:24px 24px 26px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td valign="top"><p style="margin:0;font:700 38px/.95 Georgia,Times,serif;color:${EMAIL_COLORS.ink}">${escapeHtml(event.date?.day ?? "")}</p><p style="margin:5px 0 0;font:700 10px/1.3 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.1em;text-transform:uppercase;color:${EMAIL_COLORS.quiet}">${escapeHtml(`${event.date?.month ?? ""} ${event.date?.year ?? ""}`)}</p></td><td align="right" valign="top"><span style="display:inline-block;padding:6px 9px;background:${badge.background};font:700 10px/1.2 ui-monospace,SFMono-Regular,Consolas,monospace;color:${badge.text}">${escapeHtml(event.category)}</span></td></tr></table><h3 style="margin:22px 0 8px;font:700 23px/1.16 Georgia,Times,serif;color:${EMAIL_COLORS.ink}">${escapeHtml(event.title)}</h3><p style="margin:0 0 17px;font:14px/1.65 Arial,sans-serif;color:${EMAIL_COLORS.muted}">${escapeHtml(event.descriptions.short)}</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 20px;border-top:1px solid ${EMAIL_COLORS.border}"><tr><td style="padding:13px 0 0;font:600 12px/1.5 Arial,sans-serif;color:${EMAIL_COLORS.quiet}">${escapeHtml(event.time.display)}</td><td align="right" style="padding:13px 0 0;font:600 12px/1.5 Arial,sans-serif;color:${EMAIL_COLORS.quiet}">${escapeHtml(event.location.name)}</td></tr></table>${renderButton(linkLabel, href)}</td></tr></table>`;
}

function renderSpotlightCard(
  showcase: Showcase,
  origin: string
): string {
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid ${EMAIL_COLORS.border};background:${EMAIL_COLORS.surface}"><tr><td style="position:relative"><a href="${htmlUrl("/showcases", origin)}"><img class="spotlight-image" src="${htmlUrl(showcase.photo, origin)}" width="292" alt="${escapeHtml(`Portrait of ${showcase.name}`)}" style="display:block;width:100%;height:190px;object-fit:cover;object-position:${escapeHtml(showcase.photoPosition ?? "center")};border:0"></a></td></tr><tr><td style="padding:20px"><p style="margin:0 0 6px;font:700 10px/1.3 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.11em;text-transform:uppercase;color:${EMAIL_COLORS.primary}">${escapeHtml(`${showcase.group} / ${showcase.classYear}`)}</p><h3 style="margin:0;font:700 22px/1.15 Georgia,Times,serif;color:${EMAIL_COLORS.ink}">${escapeHtml(showcase.name)}</h3><p style="margin:5px 0 16px;font:12px/1.5 Arial,sans-serif;color:${EMAIL_COLORS.quiet}">${escapeHtml(showcase.currentPath)}</p><blockquote style="margin:0 0 17px;padding-left:13px;border-left:3px solid ${EMAIL_COLORS.primary};font:italic 16px/1.5 Georgia,Times,serif;color:${EMAIL_COLORS.ink}">&ldquo;${escapeHtml(showcase.quote)}&rdquo;</blockquote><p style="margin:0 0 5px;font:700 9px/1.3 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.11em;text-transform:uppercase;color:${EMAIL_COLORS.quiet}">Focus / ${escapeHtml(showcase.focus)}</p><p style="margin:0;font:13px/1.6 Arial,sans-serif;color:${EMAIL_COLORS.muted}">${escapeHtml(showcase.contribution)}</p></td></tr></table>`;
}

function renderSpotlights(
  showcases: readonly Showcase[],
  origin: string
): string | undefined {
  if (!showcases.length) return undefined;

  const cards = showcases
    .map(
      (showcase, index) =>
        `<td class="stack-column" width="50%" valign="top" style="width:50%;padding-${index === 0 ? "right" : "left"}:6px">${renderSpotlightCard(showcase, origin)}</td>`
    )
    .join("");

  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr>${cards}</tr></table><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td style="padding-top:20px">${renderButton("View all spotlights", absoluteUrl("/showcases", origin))}</td></tr></table>`;
}

function renderBlogCard(blog: BlogPost, origin: string): string {
  const href = absoluteUrl(getBlogHref(blog), origin);

  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid ${EMAIL_COLORS.border};background:${EMAIL_COLORS.surface}"><tr><td class="stack-column" width="44%" valign="top" style="width:44%"><a href="${escapeHtml(href)}"><img class="feature-image" src="${htmlUrl(blog.coverImage, origin)}" width="267" alt="${escapeHtml(blog.coverAlt)}" style="display:block;width:100%;height:258px;object-fit:cover;border:0"></a></td><td class="stack-column feature-copy" width="56%" valign="middle" style="width:56%;padding:25px"><p style="margin:0 0 7px;font:700 9px/1.4 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.11em;text-transform:uppercase;color:${EMAIL_COLORS.primary}">${escapeHtml(`${blog.category} / ${formatBlogDate(blog)}`)}</p><h3 style="margin:0 0 10px;font:700 23px/1.16 Georgia,Times,serif;color:${EMAIL_COLORS.ink}">${escapeHtml(blog.title)}</h3><p style="margin:0 0 7px;font:600 11px/1.4 Arial,sans-serif;color:${EMAIL_COLORS.quiet}">By ${escapeHtml(blog.author)}</p><p style="margin:0 0 18px;font:13px/1.65 Arial,sans-serif;color:${EMAIL_COLORS.muted}">${escapeHtml(blog.excerpt)}</p>${renderButton("Read this month’s story", href)}</td></tr></table>`;
}

function renderJournalCard(entry: JournalEntry, origin: string): string {
  const href = absoluteUrl(getJournalHref(entry), origin);

  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid ${EMAIL_COLORS.border};background:${EMAIL_COLORS.ink}"><tr><td class="stack-column" width="42%" valign="top" style="width:42%"><a href="${escapeHtml(href)}"><img class="feature-image" src="${htmlUrl(entry.coverImageHref, origin)}" width="255" alt="${escapeHtml(`Cover of ${entry.title}`)}" style="display:block;width:100%;height:270px;object-fit:cover;border:0"></a></td><td class="stack-column feature-copy" width="58%" valign="middle" style="width:58%;padding:27px"><p style="margin:0 0 7px;font:700 9px/1.4 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.11em;text-transform:uppercase;color:#e76572">${escapeHtml(`${entry.category} / ${formatJournalDate(entry)}`)}</p><h3 style="margin:0 0 12px;font:700 24px/1.15 Georgia,Times,serif;color:${EMAIL_COLORS.paper}">${escapeHtml(entry.title)}</h3><p style="margin:0 0 20px;font:13px/1.65 Arial,sans-serif;color:#d8ccc5">${escapeHtml(entry.shortSummary)}</p>${renderButton("Read the journal entry", href)}</td></tr></table>`;
}

export function renderNewsletterHtml(
  issue: NewsletterIssue,
  origin: string,
  unsubscribeUrl: string
): string {
  const topicContent = `<!-- EDITABLE MONTHLY TOPIC START --><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${EMAIL_COLORS.surfaceSoft};border-left:4px solid ${EMAIL_COLORS.primary}"><tr><td style="padding:22px"><p style="margin:0 0 7px;font:700 9px/1.3 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.12em;text-transform:uppercase;color:${EMAIL_COLORS.primaryDark}">Edit before sending</p><h3 style="margin:0 0 10px;font:700 24px/1.15 Georgia,Times,serif;color:${EMAIL_COLORS.ink}">${escapeHtml(issue.topicTitle)}</h3><p style="margin:0;font:14px/1.65 Arial,sans-serif;color:${EMAIL_COLORS.muted}">${escapeHtml(issue.topicParagraph)}</p></td></tr></table><!-- EDITABLE MONTHLY TOPIC END -->`;
  const preheader = `${issue.monthLabel}: events, spotlights, the monthly blog, and the newest Science NHS Journal entry.`;

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="x-apple-disable-message-reformatting"><title>${escapeHtml(`${issue.monthLabel} at Center Grove Science NHS`)}</title><style>body{margin:0!important;padding:0!important;background:${EMAIL_COLORS.canvas}}table{border-collapse:collapse;border-spacing:0}img{border:0;line-height:100%;outline:none;text-decoration:none}a{text-decoration:none}@media only screen and (max-width:680px){.outer-pad{padding:0!important}.email-shell{width:100%!important;max-width:100%!important}.content-pad{padding-left:20px!important;padding-right:20px!important}.hero-pad{padding:34px 20px 30px!important}.hero-title{font-size:36px!important}.stack-column{display:block!important;width:100%!important;max-width:100%!important;padding-left:0!important;padding-right:0!important}.stack-column+.stack-column{padding-top:14px!important}.card-image{height:220px!important}.spotlight-image{height:235px!important}.feature-image{height:230px!important}.feature-copy{box-sizing:border-box!important;padding:23px 20px!important}.footer-pad{padding:25px 20px!important}}</style></head><body><div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${escapeHtml(preheader)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;background:${EMAIL_COLORS.canvas}"><tr><td class="outer-pad" align="center" style="padding:30px 12px"><table class="email-shell" role="presentation" width="680" cellspacing="0" cellpadding="0" style="width:100%;max-width:680px;background:${EMAIL_COLORS.paper};border:1px solid ${EMAIL_COLORS.border}"><tr><td class="hero-pad" style="padding:42px 36px 38px;border-top:6px solid ${EMAIL_COLORS.primary}"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td><p style="margin:0 0 11px;font:700 10px/1.3 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.15em;text-transform:uppercase;color:${EMAIL_COLORS.primary}">Center Grove Science NHS</p></td><td align="right"><p style="margin:0;font:700 10px/1.3 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.08em;text-transform:uppercase;color:${EMAIL_COLORS.quiet}">Monthly field notes</p></td></tr></table><h1 class="hero-title" style="margin:0;font:700 46px/1.02 Georgia,Times,serif;letter-spacing:-.025em;color:${EMAIL_COLORS.ink}">${escapeHtml(issue.monthLabel)}</h1><p style="margin:16px 0 0;max-width:500px;font:15px/1.65 Arial,sans-serif;color:${EMAIL_COLORS.muted}">Curiosity, service, and community—collected from the chapter’s latest work.</p></td></tr>${renderSection("Editor’s desk", "This month’s topic", topicContent)}${renderSection("Upcoming event", "Next on the calendar", issue.upcomingEvent ? renderEventCard(issue.upcomingEvent, origin, "View event details") : undefined)}${renderSection("Event recap", "Most recent event", issue.completedEvent ? renderEventCard(issue.completedEvent, origin, "See the event recap") : undefined)}${renderSection("People of Science NHS", "Featured spotlights", renderSpotlights(issue.showcases, origin))}${renderSection("From the chapter", "This month’s blog", issue.blog ? renderBlogCard(issue.blog, origin) : undefined)}${renderSection("Published work", "From the Science NHS Journal", issue.journalEntry ? renderJournalCard(issue.journalEntry, origin) : undefined)}<tr><td class="footer-pad" style="padding:28px 36px;background:${EMAIL_COLORS.ink};color:${EMAIL_COLORS.paper}"><p style="margin:0 0 8px;font:12px/1.55 Arial,sans-serif;color:#d8ccc5">You received this because you joined the Center Grove Science NHS newsletter.</p><p style="margin:0;font:12px/1.55 Arial,sans-serif"><a href="${escapeHtml(unsubscribeUrl)}" style="color:${EMAIL_COLORS.paper};text-decoration:underline">Unsubscribe</a> &middot; <a href="${escapeHtml(origin)}" style="color:${EMAIL_COLORS.paper};text-decoration:underline">Visit the website</a></p></td></tr></table></td></tr></table></body></html>`;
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
    "Curiosity, service, and community—collected from the chapter’s latest work.",
    "",
    "THIS MONTH’S TOPIC — EDIT BEFORE SENDING",
    issue.topicTitle,
    issue.topicParagraph,
    "",
    ...(issue.upcomingEvent
      ? ["NEXT ON THE CALENDAR", ...eventText(issue.upcomingEvent, origin)]
      : []),
    ...(issue.completedEvent
      ? ["MOST RECENT EVENT", ...eventText(issue.completedEvent, origin)]
      : []),
    ...(issue.showcases.length
      ? [
          "FEATURED SPOTLIGHTS",
          ...issue.showcases.flatMap((item) => [
            `${item.name} — ${item.currentPath}`,
            `Focus: ${item.focus}`,
            `“${item.quote}”`,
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
          `By ${issue.blog.author} / ${formatBlogDate(issue.blog)}`,
          issue.blog.excerpt,
          absoluteUrl(getBlogHref(issue.blog), origin),
          "",
        ]
      : []),
    ...(issue.journalEntry
      ? [
          "FROM THE SCIENCE NHS JOURNAL",
          `${issue.journalEntry.category} / ${formatJournalDate(issue.journalEntry)}`,
          issue.journalEntry.title,
          issue.journalEntry.shortSummary,
          absoluteUrl(getJournalHref(issue.journalEntry), origin),
          "",
        ]
      : []),
    `Unsubscribe: ${unsubscribeUrl}`,
  ].join("\n");
}
