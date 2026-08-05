import "server-only";

import { unstable_cache } from "next/cache";
import { eventColors, navigation } from "@/config/site";
import type {
  BlogPost,
  ClubInfo,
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

interface JsonRow {
  data: unknown;
}

interface EventRow extends JsonRow {
  gallery_collection: string | null;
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
      .select("data, gallery_collection")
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
    const event = row.data as Event;
    const gallery = row.gallery_collection
      ? galleries.get(row.gallery_collection)
      : undefined;
    return gallery?.length ? { ...event, gallery } : event;
  });
}

async function readBlogs(): Promise<BlogPost[]> {
  const { data, error } = await getSupabaseClient()
    .from("blog_posts")
    .select("data")
    .order("published_at", { ascending: false });

  if (error) throw queryError("blog_posts", error.message);
  return (data as JsonRow[]).map((row) => row.data as BlogPost);
}

async function readJournalEntries(): Promise<JournalEntry[]> {
  const { data, error } = await getSupabaseClient()
    .from("journal_entries")
    .select("data")
    .order("published_at", { ascending: false });

  if (error) throw queryError("journal_entries", error.message);
  return (data as JsonRow[]).map((row) => row.data as JournalEntry);
}

async function readShowcases(): Promise<Showcase[]> {
  const { data, error } = await getSupabaseClient()
    .from("showcases")
    .select("data")
    .order("sort_order");

  if (error) throw queryError("showcases", error.message);
  return (data as JsonRow[]).map((row) => row.data as Showcase);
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
  async (): Promise<ClubInfo> => ({
    ...(await readSiteDocument<EditableClubInfo>("club_info")),
    navigation,
    eventColors,
  }),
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
