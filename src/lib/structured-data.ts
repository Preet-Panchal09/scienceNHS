import type { BlogPost, Event, JournalEntry } from "../data/types.ts";
import { getEventDateKey } from "./events.ts";
import { siteUrl } from "./site.ts";

export type JsonLd = Record<string, unknown>;

export const ORGANIZATION_JSON_LD_ID = `${siteUrl}/#organization`;

function absoluteSiteUrl(path: string): string {
  return new URL(path, `${siteUrl}/`).href;
}

/**
 * JSON-LD is rendered inside a script element. Escape every character that can
 * start HTML markup, an entity, or a JavaScript line boundary before insertion.
 */
export function serializeJsonLd(value: JsonLd | readonly JsonLd[]): string {
  return JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (character) => {
    switch (character) {
      case "<":
        return "\\u003c";
      case ">":
        return "\\u003e";
      case "&":
        return "\\u0026";
      case "\u2028":
        return "\\u2028";
      case "\u2029":
        return "\\u2029";
      default:
        return character;
    }
  });
}

export function buildOrganizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_JSON_LD_ID,
    name: "Center Grove Science National Honor Society",
    alternateName: "Center Grove Science NHS",
    url: siteUrl,
    logo: absoluteSiteUrl("/snhs-logo.png"),
    parentOrganization: {
      "@type": "EducationalOrganization",
      name: "Center Grove High School",
    },
  };
}

export function buildEventJsonLd(event: Event): JsonLd {
  const date = getEventDateKey(event);
  if (!date) {
    throw new Error(`Cannot build event JSON-LD for an invalid date: ${event.id}`);
  }

  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": `${absoluteSiteUrl(`/events/${event.id}`)}#event`,
    name: event.title,
    description: event.descriptions.summary ?? event.descriptions.short,
    startDate: date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: absoluteSiteUrl(`/events/${event.id}`),
    image: [absoluteSiteUrl(event.primaryImage)],
    location: {
      "@type": "Place",
      name: event.location.name,
      ...(event.location.address
        ? {
            address: {
              "@type": "PostalAddress",
              streetAddress: event.location.address,
            },
          }
        : {}),
    },
    organizer: { "@id": ORGANIZATION_JSON_LD_ID },
  };
}

export function buildBlogPostingJsonLd(post: BlogPost): JsonLd {
  const url = absoluteSiteUrl(`/blogs/${post.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    image: [absoluteSiteUrl(post.coverImage)],
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": ORGANIZATION_JSON_LD_ID },
    isPartOf: {
      "@type": "Blog",
      name: "Center Grove Science NHS Monthly Blog",
      url: absoluteSiteUrl("/blogs"),
    },
  };
}

export function buildJournalArticleJsonLd(entry: JournalEntry): JsonLd {
  const url = absoluteSiteUrl(`/journal/${entry.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: entry.title,
    description: entry.shortSummary,
    articleSection: entry.category,
    datePublished: entry.publishedAt,
    image: [absoluteSiteUrl(entry.coverImageHref)],
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@id": ORGANIZATION_JSON_LD_ID },
    publisher: { "@id": ORGANIZATION_JSON_LD_ID },
    associatedMedia: {
      "@type": "MediaObject",
      contentUrl: absoluteSiteUrl(entry.pdfHref),
      encodingFormat: "application/pdf",
    },
  };
}
