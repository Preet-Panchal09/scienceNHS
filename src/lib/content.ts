import "server-only";

import { unstable_cache } from "next/cache";
import { aboutGallery as fallbackAboutGallery } from "@/data/about-gallery";
import { blogs as fallbackBlogs, type BlogPost } from "@/data/blogs";
import {
  clubInfo as fallbackClubInfo,
  leadership as fallbackLeadership,
  stats as fallbackStats,
} from "@/data/club-info";
import { events as fallbackEvents } from "@/data/events";
import { homeGallery as fallbackHomeGallery } from "@/data/home-gallery";
import {
  journalEntries as fallbackJournalEntries,
  type JournalEntry,
} from "@/data/journal";
import {
  futureSupportAreas as fallbackFutureSupportAreas,
  missionPillars as fallbackMissionPillars,
} from "@/data/page-content";
import {
  showcases as fallbackShowcases,
  type Showcase,
} from "@/data/showcases";
import type { Event, GalleryItem } from "@/data/types";
import { getPublishedBlogs } from "@/lib/blogs";
import { getPublishedEvents } from "@/lib/events";
import { getPublishedJournalEntries } from "@/lib/journal";
import { getSupabaseClient } from "@/lib/supabase/server";

const CONTENT_REVALIDATE_SECONDS = 300;

export type ClubInfo = typeof fallbackClubInfo;
type Leadership = typeof fallbackLeadership;
type Stats = typeof fallbackStats;
type MissionPillars = typeof fallbackMissionPillars;
type FutureSupportAreas = typeof fallbackFutureSupportAreas;

interface JsonRow {
  data: unknown;
}

interface EventRow extends JsonRow {
  gallery_collection: string | null;
}

interface GalleryRow extends JsonRow {
  collection_key: string;
  sort_order: number;
}

function reportFallback(collection: string, error: unknown) {
  if (process.env.NODE_ENV !== "test") {
    console.warn(
      `[content] Supabase ${collection} query failed; using repository fallback.`,
      error
    );
  }
}

async function readSiteDocument<T>(key: string, fallback: T): Promise<T> {
  const supabase = getSupabaseClient();
  if (!supabase) return fallback;

  const { data, error } = await supabase
    .from("site_documents")
    .select("data")
    .eq("key", key)
    .maybeSingle();

  if (error) {
    reportFallback(`site_documents.${key}`, error.message);
    return fallback;
  }

  return data ? ((data as JsonRow).data as T) : fallback;
}

async function readGallery(
  collectionKey: string,
  fallback: readonly GalleryItem[]
): Promise<GalleryItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [...fallback];

  const { data, error } = await supabase
    .from("gallery_items")
    .select("data, collection_key, sort_order")
    .eq("collection_key", collectionKey)
    .order("sort_order");

  if (error) {
    reportFallback(`gallery_items.${collectionKey}`, error.message);
    return [...fallback];
  }

  if (!data?.length) return [...fallback];
  return (data as GalleryRow[]).map((row) => row.data as GalleryItem);
}

async function readEvents(): Promise<Event[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [...fallbackEvents];

  const [eventsResult, galleriesResult] = await Promise.all([
    supabase
      .from("events")
      .select("data, gallery_collection")
      .order("event_date", { ascending: true }),
    supabase
      .from("gallery_items")
      .select("data, collection_key, sort_order")
      .like("collection_key", "event:%")
      .order("sort_order"),
  ]);

  if (eventsResult.error || galleriesResult.error) {
    reportFallback(
      "events",
      eventsResult.error?.message ?? galleriesResult.error?.message
    );
    return [...fallbackEvents];
  }

  if (!eventsResult.data?.length) return [...fallbackEvents];

  const galleries = new Map<string, GalleryItem[]>();
  for (const row of (galleriesResult.data ?? []) as GalleryRow[]) {
    const items = galleries.get(row.collection_key) ?? [];
    items.push(row.data as GalleryItem);
    galleries.set(row.collection_key, items);
  }

  return ((eventsResult.data ?? []) as EventRow[]).map((row) => {
    const event = row.data as Event;
    const gallery = row.gallery_collection
      ? galleries.get(row.gallery_collection)
      : undefined;
    return gallery?.length ? { ...event, gallery } : event;
  });
}

async function readBlogs(): Promise<BlogPost[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [...fallbackBlogs];

  const { data, error } = await supabase
    .from("blog_posts")
    .select("data")
    .order("published_at", { ascending: false });

  if (error) {
    reportFallback("blog_posts", error.message);
    return [...fallbackBlogs];
  }

  return data?.length
    ? (data as JsonRow[]).map((row) => row.data as BlogPost)
    : [...fallbackBlogs];
}

async function readJournalEntries(): Promise<JournalEntry[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [...fallbackJournalEntries];

  const { data, error } = await supabase
    .from("journal_entries")
    .select("data")
    .order("published_at", { ascending: false });

  if (error) {
    reportFallback("journal_entries", error.message);
    return [...fallbackJournalEntries];
  }

  return data?.length
    ? (data as JsonRow[]).map((row) => row.data as JournalEntry)
    : [...fallbackJournalEntries];
}

async function readShowcases(): Promise<Showcase[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [...fallbackShowcases];

  const { data, error } = await supabase
    .from("showcases")
    .select("data")
    .order("sort_order");

  if (error) {
    reportFallback("showcases", error.message);
    return [...fallbackShowcases];
  }

  return data?.length
    ? (data as JsonRow[]).map((row) => row.data as Showcase)
    : [...fallbackShowcases];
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
  () => readGallery("home", fallbackHomeGallery),
  ["content-gallery-home"],
  {
    tags: ["content", "galleries"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadAboutGallery = unstable_cache(
  () => readGallery("about", fallbackAboutGallery),
  ["content-gallery-about"],
  {
    tags: ["content", "galleries"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadClubInfo = unstable_cache(
  async (): Promise<ClubInfo> => {
    const editable = await readSiteDocument<Partial<ClubInfo>>("club_info", {});
    return {
      ...fallbackClubInfo,
      ...editable,
      navigation: fallbackClubInfo.navigation,
      eventColors: fallbackClubInfo.eventColors,
    } as ClubInfo;
  },
  ["content-club-info"],
  {
    tags: ["content", "site-documents"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadStats = unstable_cache(
  () => readSiteDocument<Stats>("stats", fallbackStats),
  ["content-stats"],
  {
    tags: ["content", "site-documents"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadLeadership = unstable_cache(
  () => readSiteDocument<Leadership>("leadership", fallbackLeadership),
  ["content-leadership"],
  {
    tags: ["content", "site-documents"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadMissionPillars = unstable_cache(
  () =>
    readSiteDocument<MissionPillars>("mission_pillars", fallbackMissionPillars),
  ["content-mission-pillars"],
  {
    tags: ["content", "site-documents"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);

export const loadFutureSupportAreas = unstable_cache(
  () =>
    readSiteDocument<FutureSupportAreas>(
      "future_support_areas",
      fallbackFutureSupportAreas
    ),
  ["content-future-support-areas"],
  {
    tags: ["content", "site-documents"],
    revalidate: CONTENT_REVALIDATE_SECONDS,
  }
);
