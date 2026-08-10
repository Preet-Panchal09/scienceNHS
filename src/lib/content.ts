import "server-only";

import { unstable_cache } from "next/cache";
import { eventColors, navigation } from "@/config/site";
import type {
  BlogPost,
  ClubInfo,
  ClubSponsor,
  Event,
  GalleryItem,
  JournalEntry,
  LeadershipMember,
  MissionPillar,
  Showcase,
  SiteStat,
  SupportArea,
} from "@/data/types";
import { getPublishedBlogs } from "@/lib/blogs";
import { getPublishedEvents } from "@/lib/events";
import { getPublishedJournalEntries } from "@/lib/journal";
import { getSupabaseClient } from "@/lib/supabase/server";

const CONTENT_REVALIDATE_SECONDS = 300;

type EditableClubInfo = Omit<ClubInfo, "navigation" | "eventColors">;
type StoredClubInfo = Omit<EditableClubInfo, "sponsors"> & {
  sponsors?: ClubSponsor[];
};

interface JsonRow {
  data: unknown;
}

interface EventRow extends JsonRow {
  id: string;
  status: Event["status"];
  category: Event["category"];
  featured: boolean;
  gallery_collection: string | null;
}

interface BlogRow extends JsonRow {
  slug: string;
  status: BlogPost["status"];
  published_at: string;
}

interface JournalRow {
  slug: string;
  status: JournalEntry["status"];
  category: JournalEntry["category"];
  published_at: string;
  title: string | null;
  cover_image_href: string | null;
  short_summary: string | null;
  long_summary: string | null;
  pdf_href: string | null;
}

interface ShowcaseRow extends JsonRow {
  id: string;
  published_at?: string;
  updated_at: string;
}

interface GalleryRow extends JsonRow {
  collection_key: string;
}

function queryError(collection: string, message: string): Error {
  return new Error(`Supabase ${collection} query failed: ${message}`);
}

async function readSiteDocument<T>(key: string): Promise<T> {
  const { data, error } = await getSupabaseClient()
    .from("site_documents")
    .select("data")
    .eq("key", key)
    .maybeSingle();

  if (error) throw queryError(`site_documents.${key}`, error.message);
  if (!data) throw new Error(`Supabase site document "${key}" is missing.`);

  return (data as JsonRow).data as T;
}

async function readGallery(collectionKey: string): Promise<GalleryItem[]> {
  const { data, error } = await getSupabaseClient()
    .from("gallery_items")
    .select("data, collection_key")
    .eq("collection_key", collectionKey)
    .order("sort_order");

  if (error) throw queryError(`gallery_items.${collectionKey}`, error.message);
  return (data as GalleryRow[]).map((row) => row.data as GalleryItem);
}

async function readEvents(): Promise<Event[]> {
  const supabase = getSupabaseClient();
  const [eventsResult, galleriesResult] = await Promise.all([
    supabase
      .from("events")
      .select("id, status, category, featured, data, gallery_collection")
      .order("event_date", { ascending: true }),
    supabase
      .from("gallery_items")
      .select("data, collection_key")
      .like("collection_key", "event:%")
      .order("sort_order"),
  ]);

  if (eventsResult.error) {
    throw queryError("events", eventsResult.error.message);
  }
  if (galleriesResult.error) {
    throw queryError("event galleries", galleriesResult.error.message);
  }

  const galleries = new Map<string, GalleryItem[]>();
  for (const row of galleriesResult.data as GalleryRow[]) {
    const items = galleries.get(row.collection_key) ?? [];
    items.push(row.data as GalleryItem);
    galleries.set(row.collection_key, items);
  }

  return (eventsResult.data as EventRow[]).map((row) => {
    const event = {
      ...(row.data as Event),
      id: row.id,
      status: row.status,
      category: row.category,
      featured: row.featured,
    };
    const gallery = row.gallery_collection
      ? galleries.get(row.gallery_collection)
      : undefined;
    return gallery?.length ? { ...event, gallery } : event;
  });
}

async function readBlogs(): Promise<BlogPost[]> {
  const { data, error } = await getSupabaseClient()
    .from("blog_posts")
    .select("slug, status, published_at, data")
    .order("published_at", { ascending: false });

  if (error) throw queryError("blog_posts", error.message);
  return (data as BlogRow[]).map((row) => ({
    ...(row.data as BlogPost),
    slug: row.slug,
    status: row.status,
    publishedAt: row.published_at,
  }));
}

async function readJournalEntries(): Promise<JournalEntry[]> {
  const { data, error } = await getSupabaseClient()
    .from("journal_entries")
    .select(
      "slug, status, title, published_at, cover_image_href, short_summary, long_summary, pdf_href, category"
    )
    .order("published_at", { ascending: false });

  if (error) throw queryError("journal_entries", error.message);
  return (data as JournalRow[]).map((row) => ({
    slug: row.slug,
    status: row.status,
    title: row.title ?? "",
    category: row.category,
    publishedAt: row.published_at,
    coverImageHref: row.cover_image_href ?? "",
    shortSummary: row.short_summary ?? "",
    longSummary: row.long_summary ?? "",
    pdfHref: row.pdf_href ?? "",
  }));
}

async function readShowcases(): Promise<Showcase[]> {
  const { data, error } = await getSupabaseClient()
    .from("showcases")
    .select("*")
    .order("sort_order");

  if (error) throw queryError("showcases", error.message);
  return (data as ShowcaseRow[]).map((row) => ({
    ...(row.data as Showcase),
    id: row.id,
    publishedAt: row.published_at ?? row.updated_at.slice(0, 10),
  }));
}

export const loadEvents = unstable_cache(readEvents, ["content-events"], {
  tags: ["content", "events", "galleries"],
  revalidate: CONTENT_REVALIDATE_SECONDS,
});

export async function loadPublishedEvents(): Promise<Event[]> {
  return getPublishedEvents(await loadEvents());
}

export async function loadEvent(id: string): Promise<Event | undefined> {
  return (await loadPublishedEvents()).find((event) => event.id === id);
}

export const loadBlogs = unstable_cache(readBlogs, ["content-blogs"], {
  tags: ["content", "blogs"],
  revalidate: CONTENT_REVALIDATE_SECONDS,
});

export async function loadPublishedBlogs(): Promise<BlogPost[]> {
  return getPublishedBlogs(await loadBlogs());
}

export async function loadBlog(slug: string): Promise<BlogPost | undefined> {
  return (await loadPublishedBlogs()).find((post) => post.slug === slug);
}

export const loadJournalEntries = unstable_cache(
  readJournalEntries,
  ["content-journal"],
  {
    tags: ["content", "journal"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export async function loadPublishedJournalEntries(): Promise<JournalEntry[]> {
  return getPublishedJournalEntries(await loadJournalEntries());
}

export async function loadJournalEntry(
  slug: string
): Promise<JournalEntry | undefined> {
  return (await loadPublishedJournalEntries()).find(
    (entry) => entry.slug === slug
  );
}

export const loadShowcases = unstable_cache(
  readShowcases,
  ["content-showcases"],
  {
    tags: ["content", "showcases"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadHomeGallery = unstable_cache(
  () => readGallery("home"),
  ["content-gallery-home"],
  {
    tags: ["content", "galleries"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadAboutGallery = unstable_cache(
  () => readGallery("about"),
  ["content-gallery-about"],
  {
    tags: ["content", "galleries"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadClubInfo = unstable_cache(
  async (): Promise<ClubInfo> => {
    const clubInfo = await readSiteDocument<StoredClubInfo>("club_info");
    const sponsors = clubInfo.sponsors?.length
      ? clubInfo.sponsors
      : [
          {
            name: clubInfo.contact.sponsorName,
            email: clubInfo.contact.sponsorEmail,
            location: clubInfo.contact.sponsorLocation,
          },
        ];

    return {
      ...clubInfo,
      sponsors,
      navigation,
      eventColors,
    };
  },
  ["content-club-info"],
  {
    tags: ["content", "site-documents"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadStats = unstable_cache(
  () => readSiteDocument<SiteStat[]>("stats"),
  ["content-stats"],
  {
    tags: ["content", "site-documents"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadLeadership = unstable_cache(
  () => readSiteDocument<LeadershipMember[]>("leadership"),
  ["content-leadership"],
  {
    tags: ["content", "site-documents"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadMissionPillars = unstable_cache(
  () => readSiteDocument<MissionPillar[]>("mission_pillars"),
  ["content-mission-pillars"],
  {
    tags: ["content", "site-documents"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadFutureSupportAreas = unstable_cache(
  () => readSiteDocument<SupportArea[]>("future_support_areas"),
  ["content-future-support-areas"],
  {
    tags: ["content", "site-documents"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export type { ClubInfo } from "@/data/types";
