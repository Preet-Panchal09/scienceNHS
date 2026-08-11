import assert from "node:assert/strict";
import test from "node:test";
import type { BlogPost, Event, JournalEntry } from "../data/types.ts";
import {
  ORGANIZATION_JSON_LD_ID,
  buildBlogPostingJsonLd,
  buildEventJsonLd,
  buildJournalArticleJsonLd,
  buildOrganizationJsonLd,
  serializeJsonLd,
} from "./structured-data.ts";

const event: Event = {
  id: "science-night",
  title: "Science Night",
  status: "published",
  category: "Outreach",
  date: { month: "Feb", day: "14", year: 2027 },
  time: { display: "5:00 PM" },
  location: { name: "School Gym", address: "123 School Road" },
  descriptions: { short: "Hands-on science outreach." },
  primaryImage: "/photos/events/science-night/main.jpg",
  featured: false,
};

const blog: BlogPost = {
  slug: "chapter-notes",
  title: "Chapter Notes",
  status: "published",
  category: "Chapter News",
  publishedAt: "2026-08-01",
  author: "Taylor Student",
  excerpt: "A month of science and service.",
  coverImage: "/photos/about-gallery/main.jpg",
  coverAlt: "Students sharing a science activity",
  body: [{ type: "paragraph", text: "A complete story." }],
};

const journal: JournalEntry = {
  slug: "soil-study",
  status: "published",
  title: "Soil Study",
  publishedAt: "2026-08-02",
  coverImageHref: "/journals/Soil%20Study/main.jpg",
  shortSummary: "A student comparison of soil drainage.",
  longSummary:
    "Three soils were compared. Water was measured carefully. Drainage was timed. The results were recorded.",
  pdfHref: "/journals/Soil%20Study/info.pdf",
  category: "Mini Investigations",
};

test("serializes JSON-LD without allowing script or entity injection", () => {
  const serialized = serializeJsonLd({
    "@context": "https://schema.org",
    name: "</script><script>alert('&')\u2028</script>",
  });

  assert.doesNotMatch(serialized, /[<>&\u2028\u2029]/u);
  assert.match(serialized, /\\u003c\/script\\u003e/);
  assert.equal(JSON.parse(serialized).name, "</script><script>alert('&')\u2028</script>");
});

test("builds one stable organization identity for linked schemas", () => {
  const organization = buildOrganizationJsonLd();

  assert.equal(organization["@type"], "Organization");
  assert.equal(organization["@id"], ORGANIZATION_JSON_LD_ID);
  assert.match(String(organization.logo), /\/snhs-logo\.png$/);
});

test("builds Event structured data from the public event record", () => {
  const data = buildEventJsonLd(event);

  assert.equal(data["@type"], "Event");
  assert.equal(data.startDate, "2027-02-14");
  assert.deepEqual(data.organizer, { "@id": ORGANIZATION_JSON_LD_ID });
  assert.deepEqual(data.location, {
    "@type": "Place",
    name: "School Gym",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 School Road",
    },
  });
});

test("refuses to publish Event structured data with an invalid date", () => {
  assert.throws(
    () =>
      buildEventJsonLd({
        ...event,
        date: { month: "Feb", day: "30", year: 2027 },
      }),
    /invalid date/
  );
});

test("builds article schemas with canonical pages, images, and publishers", () => {
  const blogData = buildBlogPostingJsonLd(blog);
  const journalData = buildJournalArticleJsonLd(journal);

  assert.equal(blogData["@type"], "BlogPosting");
  assert.equal(blogData.datePublished, blog.publishedAt);
  assert.deepEqual(blogData.author, { "@type": "Person", name: blog.author });
  assert.deepEqual(blogData.publisher, { "@id": ORGANIZATION_JSON_LD_ID });

  assert.equal(journalData["@type"], "Article");
  assert.equal(journalData.articleSection, journal.category);
  assert.deepEqual(journalData.author, { "@id": ORGANIZATION_JSON_LD_ID });
  const associatedMedia = journalData.associatedMedia as Record<string, unknown>;
  assert.equal(associatedMedia["@type"], "MediaObject");
  assert.match(
    String(associatedMedia.contentUrl),
    /\/journals\/Soil%20Study\/info\.pdf$/
  );
  assert.equal(associatedMedia.encodingFormat, "application/pdf");
});
