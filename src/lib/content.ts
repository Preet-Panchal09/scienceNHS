import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { eventColors, navigation } from "@/config/site";
import type {
  BlogPost,
  ClubInfo,
  Event,
  GalleryItem,
  JournalEntry,
  Showcase,
} from "@/data/types";
import { getPublishedBlogs } from "@/lib/blogs";
import {
  ContentValidationError,
  parseBlogRow,
  parseClubInfo,
  parseContentRows,
  parseEventRow,
  parseGalleryRow,
  parseJournalRow,
  parseLeadership,
  parseMissionPillars,
  parseShowcaseRow,
  parseSiteDocumentRow,
  parseStats,
  parseSupportAreas,
  type StoredClubInfo,
} from "@/lib/content-schema";
import { getPublishedEvents } from "@/lib/events";
import { getPublishedJournalEntries } from "@/lib/journal";
import { getSupabaseClient } from "@/lib/supabase/server";

function queryError(collection: string, message: string): Error {
  return new Error(`Supabase ${collection} query failed: ${message}`);
}

function rowSource(collection: string, row: unknown, key: string, index: number): string {
  if (typeof row === "object" && row !== null && key in row) {
    const identifier: unknown = Reflect.get(row, key);
    if (typeof identifier === "string" && identifier) return `${collection}.${identifier}`;
  }
  return `${collection}[${index}]`;
}

async function readSiteDocument<T>(key: string, parse: (value: unknown, source: string) => T): Promise<T> {
  const { data, error } = await getSupabaseClient().from("site_documents").select("data").eq("key", key).maybeSingle();
  if (error) throw queryError(`site_documents.${key}`, error.message);
  if (!data) throw new Error(`Supabase site document "${key}" is missing.`);
  const source = `site_documents.${key}`;
  return parse(parseSiteDocumentRow(data, source), source);
}

async function readGallery(collectionKey: string): Promise<GalleryItem[]> {
  const { data, error } = await getSupabaseClient().from("gallery_items").select("data, collection_key").eq("collection_key", collectionKey).order("sort_order");
  if (error) throw queryError(`gallery_items.${collectionKey}`, error.message);
  return parseContentRows(data, `gallery_items.${collectionKey}`).map((row, index) => {
    const source = `${rowSource("gallery_items", row, "collection_key", index)}[${index}]`;
    const parsed = parseGalleryRow(row, source);
    if (parsed.collectionKey !== collectionKey) throw new ContentValidationError(source, [`row.collection_key must equal requested collection ${collectionKey}`]);
    return parsed.item;
  });
}

async function readEvents(): Promise<Event[]> {
  const supabase = getSupabaseClient();
  const [eventsResult, galleriesResult] = await Promise.all([
    supabase.from("events").select("id, status, category, featured, data, gallery_collection").order("event_date", { ascending: true }),
    supabase.from("gallery_items").select("data, collection_key").like("collection_key", "event:%").order("sort_order"),
  ]);
  if (eventsResult.error) throw queryError("events", eventsResult.error.message);
  if (galleriesResult.error) throw queryError("event galleries", galleriesResult.error.message);
  const galleries = new Map<string, GalleryItem[]>();
  const galleryRows = parseContentRows(galleriesResult.data, "event galleries");
  for (const [index, row] of galleryRows.entries()) {
    const source = `${rowSource("gallery_items", row, "collection_key", index)}[${index}]`;
    const { collectionKey, item } = parseGalleryRow(row, source);
    const items = galleries.get(collectionKey) ?? [];
    items.push(item);
    galleries.set(collectionKey, items);
  }
  return parseContentRows(eventsResult.data, "events").map((row, index) => {
    const source = rowSource("events", row, "id", index);
    const { event, galleryCollection } = parseEventRow(row, source);
    const gallery = galleryCollection ? galleries.get(galleryCollection) : undefined;
    return gallery?.length ? { ...event, gallery } : event;
  });
}

async function readBlogs(): Promise<BlogPost[]> {
  const { data, error } = await getSupabaseClient().from("blog_posts").select("slug, status, published_at, data").order("published_at", { ascending: false });
  if (error) throw queryError("blog_posts", error.message);
  return parseContentRows(data, "blog_posts").map((row, index) => parseBlogRow(row, rowSource("blog_posts", row, "slug", index)));
}

async function readJournalEntries(): Promise<JournalEntry[]> {
  const { data, error } = await getSupabaseClient().from("journal_entries").select("slug, status, title, published_at, cover_image_href, short_summary, long_summary, pdf_href, category").order("published_at", { ascending: false });
  if (error) throw queryError("journal_entries", error.message);
  return parseContentRows(data, "journal_entries").map((row, index) => parseJournalRow(row, rowSource("journal_entries", row, "slug", index)));
}

async function readShowcases(): Promise<Showcase[]> {
  const { data, error } = await getSupabaseClient().from("showcases").select("id, status, published_at, data").order("sort_order");
  if (error) throw queryError("showcases", error.message);

  return parseContentRows(data, "showcases").map((row, index) => {
    const source = rowSource("showcases", row, "id", index);
    const showcase = parseShowcaseRow(row, source);
    const rowRecord = row as Record<string, unknown>;
    const rawData =
      typeof rowRecord.data === "object" &&
      rowRecord.data !== null &&
      !Array.isArray(rowRecord.data)
        ? (rowRecord.data as Record<string, unknown>)
        : {};
    const rawGallery = rawData.gallery;

    if (rawGallery === undefined) return showcase;
    if (!Array.isArray(rawGallery)) {
      throw new ContentValidationError(source, [
        "row.data.gallery must be an array",
      ]);
    }

    const gallery = rawGallery.map((image, galleryIndex) => {
      if (typeof image !== "string" || image.trim().length === 0) {
        throw new ContentValidationError(source, [
          `row.data.gallery[${galleryIndex}] must be a non-empty string`,
        ]);
      }
      if (!image.startsWith("/photos/") || /[?#]/.test(image)) {
        throw new ContentValidationError(source, [
          `row.data.gallery[${galleryIndex}] must be a safe root-relative photo path`,
        ]);
      }
      return image;
    });

    return { ...showcase, gallery };
  });
}

async function loadEventsCached(): Promise<Event[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 86_400 });
  cacheTag("content", "events", "galleries");
  return readEvents();
}
export async function loadEvents(): Promise<Event[]> { return loadEventsCached(); }
export async function loadPublishedEvents(): Promise<Event[]> { return getPublishedEvents(await loadEvents()); }
export async function loadEvent(id: string): Promise<Event | undefined> { return (await loadPublishedEvents()).find((event) => event.id === id); }

async function loadBlogsCached(): Promise<BlogPost[]> {
  "use cache"; cacheLife({ stale: 300, revalidate: 300, expire: 86_400 }); cacheTag("content", "blogs"); return readBlogs();
}
export async function loadBlogs(): Promise<BlogPost[]> { return loadBlogsCached(); }
export async function loadPublishedBlogs(): Promise<BlogPost[]> { return getPublishedBlogs(await loadBlogs()); }
export async function loadBlog(slug: string): Promise<BlogPost | undefined> { return (await loadPublishedBlogs()).find((post) => post.slug === slug); }

async function loadJournalEntriesCached(): Promise<JournalEntry[]> {
  "use cache"; cacheLife({ stale: 300, revalidate: 300, expire: 86_400 }); cacheTag("content", "journal"); return readJournalEntries();
}
export async function loadJournalEntries(): Promise<JournalEntry[]> { return loadJournalEntriesCached(); }
export async function loadPublishedJournalEntries(): Promise<JournalEntry[]> { return getPublishedJournalEntries(await loadJournalEntries()); }
export async function loadJournalEntry(slug: string): Promise<JournalEntry | undefined> { return (await loadPublishedJournalEntries()).find((entry) => entry.slug === slug); }

async function loadShowcasesCached(): Promise<Showcase[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 86_400 });
  cacheTag("content", "showcases");
  return readShowcases();
}
export async function loadShowcases(): Promise<Showcase[]> { return loadShowcasesCached(); }

async function loadHomeGalleryCached(): Promise<GalleryItem[]> { "use cache"; cacheLife({ stale: 300, revalidate: 300, expire: 86_400 }); cacheTag("content", "galleries", "gallery-home"); return readGallery("home"); }
export async function loadHomeGallery(): Promise<GalleryItem[]> { return loadHomeGalleryCached(); }
async function loadAboutGalleryCached(): Promise<GalleryItem[]> { "use cache"; cacheLife({ stale: 300, revalidate: 300, expire: 86_400 }); cacheTag("content", "galleries", "gallery-about"); return readGallery("about"); }
export async function loadAboutGallery(): Promise<GalleryItem[]> { return loadAboutGalleryCached(); }

async function loadClubInfoCached(): Promise<ClubInfo> {
  "use cache"; cacheLife({ stale: 300, revalidate: 300, expire: 86_400 }); cacheTag("content", "site-documents", "site-document:club_info");
  const clubInfo: StoredClubInfo = await readSiteDocument("club_info", parseClubInfo);
  const sponsors = clubInfo.sponsors?.length ? clubInfo.sponsors : [{ name: clubInfo.contact.sponsorName, email: clubInfo.contact.sponsorEmail, location: clubInfo.contact.sponsorLocation }];
  return { ...clubInfo, sponsors, navigation, eventColors };
}
export async function loadClubInfo(): Promise<ClubInfo> { return loadClubInfoCached(); }
async function loadStatsCached() { "use cache"; cacheLife({ stale: 300, revalidate: 300, expire: 86_400 }); cacheTag("content", "site-documents", "site-document:stats"); return readSiteDocument("stats", parseStats); }
export async function loadStats() { return loadStatsCached(); }
async function loadLeadershipCached() { "use cache"; cacheLife({ stale: 300, revalidate: 300, expire: 86_400 }); cacheTag("content", "site-documents", "site-document:leadership"); return readSiteDocument("leadership", parseLeadership); }
export async function loadLeadership() { return loadLeadershipCached(); }
async function loadMissionPillarsCached() { "use cache"; cacheLife({ stale: 300, revalidate: 300, expire: 86_400 }); cacheTag("content", "site-documents", "site-document:mission_pillars"); return readSiteDocument("mission_pillars", parseMissionPillars); }
export async function loadMissionPillars() { return loadMissionPillarsCached(); }
async function loadFutureSupportAreasCached() { "use cache"; cacheLife({ stale: 300, revalidate: 300, expire: 86_400 }); cacheTag("content", "site-documents", "site-document:future_support_areas"); return readSiteDocument("future_support_areas", parseSupportAreas); }
export async function loadFutureSupportAreas() { return loadFutureSupportAreasCached(); }
export type { ClubInfo } from "@/data/types";
