import type { MetadataRoute } from "next";
import { blogs } from "@/data/blogs";
import { events } from "@/data/events";
import { getPublishedBlogs } from "@/lib/blogs";
import { getPublishedEvents } from "@/lib/events";
import { siteUrl } from "@/lib/site";

const staticPages: MetadataRoute.Sitemap = [
  { url: siteUrl, changeFrequency: "weekly", priority: 1 },
  { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${siteUrl}/events`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${siteUrl}/blogs`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${siteUrl}/showcases`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${siteUrl}/donate`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${siteUrl}/legal`, changeFrequency: "yearly", priority: 0.3 },
  { url: `${siteUrl}/legal/terms`, changeFrequency: "yearly", priority: 0.3 },
  { url: `${siteUrl}/legal/privacy`, changeFrequency: "yearly", priority: 0.3 },
  { url: `${siteUrl}/legal/accessibility`, changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const eventPages = getPublishedEvents(events).map((event) => ({
    url: `${siteUrl}/events/${event.id}`,
    changeFrequency: "yearly" as const,
    priority: 0.7,
    images: [`${siteUrl}${event.primaryImage}`],
  }));

  const blogPages = getPublishedBlogs(blogs).map((post) => ({
    url: `${siteUrl}/blogs/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: "yearly" as const,
    priority: 0.7,
    images: [`${siteUrl}${post.coverImage}`],
  }));

  return [...staticPages, ...eventPages, ...blogPages];
}
