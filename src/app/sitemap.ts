import type { MetadataRoute } from "next";
import {
  loadPublishedBlogs,
  loadPublishedEvents,
  loadPublishedJournalEntries,
} from "@/lib/content";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

const staticPages: MetadataRoute.Sitemap = [
  { url: siteUrl, changeFrequency: "weekly", priority: 1 },
  { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${siteUrl}/events`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${siteUrl}/blogs`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${siteUrl}/journal`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${siteUrl}/showcases`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${siteUrl}/donate`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${siteUrl}/legal`, changeFrequency: "yearly", priority: 0.3 },
  { url: `${siteUrl}/legal/terms`, changeFrequency: "yearly", priority: 0.3 },
  { url: `${siteUrl}/legal/privacy`, changeFrequency: "yearly", priority: 0.3 },
  { url: `${siteUrl}/legal/accessibility`, changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, blogs, journalEntries] = await Promise.all([
    loadPublishedEvents(),
    loadPublishedBlogs(),
    loadPublishedJournalEntries(),
  ]);
  const eventPages = events.map((event) => ({
    url: `${siteUrl}/events/${event.id}`,
    changeFrequency: "yearly" as const,
    priority: 0.7,
    images: [`${siteUrl}${event.primaryImage}`],
  }));

  const blogPages = blogs.map((post) => ({
    url: `${siteUrl}/blogs/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: "yearly" as const,
    priority: 0.7,
    images: [`${siteUrl}${post.coverImage}`],
  }));

  const journalPages = journalEntries.map((entry) => ({
    url: `${siteUrl}/journal/${entry.slug}`,
    lastModified: entry.publishedAt,
    changeFrequency: "yearly" as const,
    priority: 0.7,
    images: [`${siteUrl}${entry.coverImage}`],
  }));

  return [...staticPages, ...eventPages, ...blogPages, ...journalPages];
}
