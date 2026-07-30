import type { MetadataRoute } from "next";
import { events } from "@/data/events";
import { getPublishedEvents } from "@/lib/events";
import { siteUrl } from "@/lib/site";

const staticPages: MetadataRoute.Sitemap = [
  { url: siteUrl, changeFrequency: "weekly", priority: 1 },
  { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${siteUrl}/events`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${siteUrl}/donate`, changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const eventPages = getPublishedEvents(events).map((event) => ({
    url: `${siteUrl}/events/${event.id}`,
    changeFrequency: "yearly" as const,
    priority: 0.7,
    images: [`${siteUrl}${event.primaryImage}`],
  }));

  return [...staticPages, ...eventPages];
}
