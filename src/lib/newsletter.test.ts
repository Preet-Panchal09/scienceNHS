import assert from "node:assert/strict";
import test from "node:test";
import type {
  BlogPost,
  Event,
  JournalEntry,
  Showcase,
} from "../data/types.ts";
import {
  buildNewsletterIssue,
  isNewsletterSenderForDomain,
  NEWSLETTER_SENDING_DOMAIN,
  NEWSLETTER_TOPIC_PARAGRAPH_PLACEHOLDER,
  NEWSLETTER_TOPIC_TITLE_PLACEHOLDER,
  RESEND_UNSUBSCRIBE_URL,
  renderNewsletterHtml,
  renderNewsletterText,
} from "./newsletter.ts";

function blog(overrides: Partial<BlogPost> = {}): BlogPost {
  return {
    slug: "august-notes",
    title: "August <Notes>",
    status: "published",
    category: "Chapter News",
    publishedAt: "2026-08-04",
    author: "Science NHS",
    excerpt: "A month of service.",
    coverImage: "/cover.jpg",
    coverAlt: "Students",
    body: [{ type: "paragraph", text: "Story" }],
    ...overrides,
  };
}

function event(overrides: Partial<Event> = {}): Event {
  return {
    id: "science-night",
    title: "Science Night",
    status: "published",
    category: "Outreach",
    date: { month: "August", day: "22", year: 2026 },
    time: { display: "6:00 p.m." },
    location: { name: "Center Grove" },
    descriptions: { short: "Hands-on science." },
    primaryImage: "/event.jpg",
    featured: true,
    ...overrides,
  };
}

function showcase(overrides: Partial<Showcase> = {}): Showcase {
  return {
    id: "member",
    status: "published",
    publishedAt: "2026-08-01",
    name: "Jordan Reed",
    group: "Student",
    classYear: "2027",
    focus: "Biology",
    currentPath: "Science NHS member",
    quote: "Stay curious.",
    contribution: "Led a community lab.",
    photo: "/member.jpg",
    ...overrides,
  };
}

function journal(overrides: Partial<JournalEntry> = {}): JournalEntry {
  return {
    slug: "soil-study",
    status: "published",
    title: "Soil Study",
    publishedAt: "2026-07-30",
    coverImageHref: "/journals/Soil%20Study/main.jpg",
    shortSummary: "Students compared soil drainage.",
    longSummary: "One. Two. Three. Four.",
    pdfHref: "/journals/Soil%20Study/info.pdf",
    category: "Mini Investigations",
    ...overrides,
  };
}

test("current-month issue selects only the newest monthly blog", () => {
  const older = blog({ slug: "older", publishedAt: "2026-08-02" });
  const newest = blog({ slug: "newest", publishedAt: "2026-08-08" });
  const previousMonth = blog({ slug: "july", publishedAt: "2026-07-31" });

  const issue = buildNewsletterIssue(
    [older, previousMonth, newest],
    [],
    [],
    [],
    new Date("2026-08-01T14:00:00Z")
  );

  assert.equal(issue.monthKey, "2026-08");
  assert.equal(issue.monthLabel, "August 2026");
  assert.equal(issue.blog, newest);
  assert.equal(issue.topicTitle, NEWSLETTER_TOPIC_TITLE_PLACEHOLDER);
  assert.equal(issue.topicParagraph, NEWSLETTER_TOPIC_PARAGRAPH_PLACEHOLDER);
});

test("newsletter month and event cutoff change at Indianapolis midnight", () => {
  const augustEvent = event({
    id: "august-last-day",
    date: { month: "August", day: "31", year: 2026 },
  });
  const augustIssue = buildNewsletterIssue(
    [blog({ publishedAt: "2026-08-31" })],
    [augustEvent],
    [],
    [],
    new Date("2026-09-01T03:59:59Z")
  );
  const septemberIssue = buildNewsletterIssue(
    [blog({ publishedAt: "2026-08-31" })],
    [augustEvent],
    [],
    [],
    new Date("2026-09-01T04:00:00Z")
  );

  assert.equal(augustIssue.monthKey, "2026-08");
  assert.equal(augustIssue.blog?.slug, "august-notes");
  assert.equal(augustIssue.upcomingEvent?.id, "august-last-day");
  assert.equal(septemberIssue.monthKey, "2026-09");
  assert.equal(septemberIssue.blog, undefined);
  assert.equal(septemberIssue.completedEvent?.id, "august-last-day");
});

test("issue selects the nearest upcoming event and most recent completed event", () => {
  const olderCompleted = event({
    id: "older-completed",
    date: { month: "July", day: "12", year: 2026 },
  });
  const latestCompleted = event({
    id: "latest-completed",
    date: { month: "July", day: "29", year: 2026 },
  });
  const nextUpcoming = event({
    id: "next-upcoming",
    date: { month: "August", day: "8", year: 2026 },
  });
  const laterUpcoming = event({
    id: "later-upcoming",
    date: { month: "September", day: "3", year: 2026 },
  });

  const issue = buildNewsletterIssue(
    [],
    [laterUpcoming, olderCompleted, nextUpcoming, latestCompleted],
    [],
    [],
    new Date("2026-08-01T14:00:00Z")
  );

  assert.equal(issue.upcomingEvent, nextUpcoming);
  assert.equal(issue.completedEvent, latestCompleted);
});

test("issue selects the two newest spotlights and newest journal entry", () => {
  const newestSpotlight = showcase({ id: "newest", publishedAt: "2026-08-03" });
  const secondSpotlight = showcase({ id: "second", publishedAt: "2026-08-02" });
  const olderSpotlight = showcase({ id: "older", publishedAt: "2026-07-01" });
  const newestJournal = journal({ slug: "newest", publishedAt: "2026-08-01" });
  const olderJournal = journal({ slug: "older", publishedAt: "2026-07-01" });

  const issue = buildNewsletterIssue(
    [],
    [],
    [olderSpotlight, newestSpotlight, secondSpotlight],
    [olderJournal, newestJournal],
    new Date("2026-08-01T14:00:00Z")
  );

  assert.deepEqual(
    issue.showcases.map((item) => item.id),
    ["newest", "second"]
  );
  assert.equal(issue.journalEntry, newestJournal);
});

test("email HTML escapes content and marks the monthly topic for editing", () => {
  const issue = buildNewsletterIssue(
    [blog()],
    [event()],
    [showcase()],
    [journal()],
    new Date("2026-08-01T14:00:00Z")
  );
  const html = renderNewsletterHtml(issue, "https://example.org", RESEND_UNSUBSCRIBE_URL);

  assert.match(html, /August &lt;Notes&gt;/);
  assert.doesNotMatch(html, /August <Notes>/);
  assert.match(html, /EDITABLE MONTHLY TOPIC START/);
  assert.match(html, /Edit before sending/);
  assert.match(html, /\{\{\{RESEND_UNSUBSCRIBE_URL\}\}\}/);
});

test("Resend HTML includes visual cards for events, spotlights, blog, and journal", () => {
  const upcoming = event({
    id: "upcoming",
    primaryImage: "/photos/upcoming.jpg",
    date: { month: "August", day: "22", year: 2026 },
  });
  const completed = event({
    id: "completed",
    primaryImage: "/photos/completed.jpg",
    date: { month: "July", day: "29", year: 2026 },
  });
  const firstSpotlight = showcase({
    id: "first",
    photo: "/photos/first-member.jpg",
    publishedAt: "2026-08-03",
  });
  const secondSpotlight = showcase({
    id: "second",
    photo: "/photos/second-member.jpg",
    publishedAt: "2026-08-02",
  });
  const issue = buildNewsletterIssue(
    [blog({ coverImage: "/photos/blog-cover.jpg" })],
    [completed, upcoming],
    [secondSpotlight, firstSpotlight],
    [journal()],
    new Date("2026-08-01T14:00:00Z")
  );
  const html = renderNewsletterHtml(
    issue,
    "https://example.org",
    RESEND_UNSUBSCRIBE_URL
  );

  assert.equal(html.match(/<img\b/g)?.length, 6);
  assert.match(html, /src="https:\/\/example\.org\/photos\/upcoming\.jpg"/);
  assert.match(html, /src="https:\/\/example\.org\/photos\/completed\.jpg"/);
  assert.match(html, /src="https:\/\/example\.org\/photos\/first-member\.jpg"/);
  assert.match(html, /src="https:\/\/example\.org\/photos\/second-member\.jpg"/);
  assert.match(html, /src="https:\/\/example\.org\/photos\/blog-cover\.jpg"/);
  assert.match(
    html,
    /src="https:\/\/example\.org\/journals\/Soil%20Study\/main\.jpg"/
  );
  assert.match(html, /href="https:\/\/example\.org\/events\/upcoming"/);
  assert.match(html, /href="https:\/\/example\.org\/events\/completed"/);
  assert.match(html, /href="https:\/\/example\.org\/blogs\/august-notes"/);
  assert.match(html, /href="https:\/\/example\.org\/journal\/soil-study"/);
  assert.match(html, /class="stack-column"/);
  assert.match(html, /@media only screen and \(max-width:680px\)/);
});

test("missing source content is omitted from HTML and plain text", () => {
  const issue = buildNewsletterIssue(
    [],
    [],
    [],
    [],
    new Date("2026-08-01T14:00:00Z")
  );
  const html = renderNewsletterHtml(issue, "https://example.org", RESEND_UNSUBSCRIBE_URL);
  const text = renderNewsletterText(issue, "https://example.org", RESEND_UNSUBSCRIBE_URL);

  assert.doesNotMatch(html, /Next on the calendar/);
  assert.doesNotMatch(html, /From our latest event/);
  assert.doesNotMatch(html, /Featured spotlights/);
  assert.doesNotMatch(html, /This month’s blog/);
  assert.doesNotMatch(html, /From the Science NHS Journal/);
  assert.doesNotMatch(text, /NEXT ON THE CALENDAR/);
  assert.doesNotMatch(text, /FEATURED SPOTLIGHTS/);
  assert.doesNotMatch(text, /SCIENCE NHS JOURNAL/);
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
    isNewsletterSenderForDomain(
      "newsletter@news.centergrovesciencenhs.org",
      NEWSLETTER_SENDING_DOMAIN
    ),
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
