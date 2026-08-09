import assert from "node:assert/strict";
import test from "node:test";
import type { BlogPost, Event, Showcase } from "../data/types.ts";
import {
  buildNewsletterIssue,
  getPreviousMonth,
  isNewsletterSenderForDomain,
  NEWSLETTER_SENDING_DOMAIN,
  RESEND_UNSUBSCRIBE_URL,
  renderNewsletterHtml,
} from "./newsletter.ts";

const blog = {
  slug: "july-notes",
  title: "July <Notes>",
  status: "published",
  category: "Chapter News",
  publishedAt: "2026-07-18",
  author: "Science NHS",
  excerpt: "A month of service.",
  coverImage: "/cover.jpg",
  coverAlt: "Students",
  body: [{ type: "paragraph", text: "Story" }],
} as BlogPost;

const event = {
  id: "science-night",
  title: "Science Night",
  status: "published",
  category: "Outreach",
  date: { month: "July", day: "22", year: 2026 },
  time: { display: "6:00 p.m." },
  location: { name: "Center Grove" },
  descriptions: { short: "Hands-on science." },
  primaryImage: "/event.jpg",
  featured: true,
} as Event;

const showcase = {
  id: "member",
  name: "Jordan Reed",
  group: "Student",
  classYear: "2027",
  focus: "Biology",
  currentPath: "Science NHS member",
  quote: "Stay curious.",
  contribution: "Led a community lab.",
  photo: "/member.jpg",
  newsletterMonths: ["2026-07"],
} as Showcase;

test("previous month crosses a year boundary", () => {
  assert.equal(getPreviousMonth(new Date("2027-01-15T12:00:00Z")).toISOString(), "2026-12-01T12:00:00.000Z");
});

test("monthly issue selects dated content and tagged showcases", () => {
  const issue = buildNewsletterIssue([blog], [event], [showcase], new Date("2026-07-01T12:00:00Z"));
  assert.equal(issue.monthKey, "2026-07");
  assert.deepEqual(issue.blogs, [blog]);
  assert.deepEqual(issue.events, [event]);
  assert.deepEqual(issue.showcases, [showcase]);
});

test("email HTML escapes managed content and contains unsubscribe link", () => {
  const issue = buildNewsletterIssue([blog], [event], [showcase], new Date("2026-07-01T12:00:00Z"));
  const html = renderNewsletterHtml(issue, "https://example.org", RESEND_UNSUBSCRIBE_URL);
  assert.match(html, /July &lt;Notes&gt;/);
  assert.doesNotMatch(html, /July <Notes>/);
  assert.match(html, /\{\{\{RESEND_UNSUBSCRIBE_URL\}\}\}/);
});

test("newsletter sender must use the verified sending subdomain", () => {
  assert.equal(
    isNewsletterSenderForDomain(
      "Center Grove Science NHS <newsletter@news.centergrovesciencenhs.org>",
      NEWSLETTER_SENDING_DOMAIN
    ),
    true
  );
  assert.equal(
    isNewsletterSenderForDomain("newsletter@news.centergrovesciencenhs.org", NEWSLETTER_SENDING_DOMAIN),
    true
  );
  assert.equal(
    isNewsletterSenderForDomain(
      "Center Grove Science NHS <newsletter@news.yourdomain.com>",
      NEWSLETTER_SENDING_DOMAIN
    ),
    false
  );
});
