import { loadEnvConfig } from "@next/env";
import { createClient } from "@supabase/supabase-js";
import { aboutGallery } from "../src/data/about-gallery";
import { blogs } from "../src/data/blogs";
import { clubInfo, leadership, stats } from "../src/data/club-info";
import { eventGalleries } from "../src/data/event-galleries";
import { events } from "../src/data/events";
import { homeGallery } from "../src/data/home-gallery";
import { journalEntries } from "../src/data/journal";
import { futureSupportAreas, missionPillars } from "../src/data/page-content";
import { showcases } from "../src/data/showcases";

loadEnvConfig(process.cwd());

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secretKey =
  process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !secretKey) {
  throw new Error(
    "Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY in .env.local before seeding."
  );
}

const supabase = createClient(url, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

function eventDate(event: (typeof events)[number]): string | null {
  if (!event.date) return null;
  const monthNames: Record<string, string> = {
    jan: "01", january: "01", feb: "02", february: "02",
    mar: "03", march: "03", apr: "04", april: "04", may: "05",
    jun: "06", june: "06", jul: "07", july: "07", aug: "08",
    august: "08", sep: "09", sept: "09", september: "09",
    oct: "10", october: "10", nov: "11", november: "11",
    dec: "12", december: "12",
  };
  const month = monthNames[event.date.month.toLowerCase()];
  if (!month) return null;
  return `${event.date.year}-${month}-${event.date.day.padStart(2, "0")}`;
}

function galleryCollection(event: (typeof events)[number]): string | null {
  const match = event.primaryImage.match(/^\/photos\/events\/([^/]+)\//);
  return match ? `event:${match[1]}` : null;
}

async function upsert(table: string, rows: object[]) {
  if (!rows.length) {
    console.log(`Skipped ${table}; no repository fallback rows to seed.`);
    return;
  }
  const { error } = await supabase.from(table).upsert(rows);
  if (error) throw new Error(`${table}: ${error.message}`);
  console.log(`Seeded ${rows.length} row(s) into ${table}.`);
}

const eventRows = events.map((event) => {
  const data = Object.fromEntries(
    Object.entries(event).filter(([key]) => key !== "gallery")
  );
  return {
    id: event.id,
    status: event.status,
    category: event.category,
    event_date: eventDate(event),
    featured: event.featured,
    gallery_collection: galleryCollection(event),
    data,
  };
});

const blogRows = blogs.map((post) => ({
  slug: post.slug,
  status: post.status,
  published_at: post.publishedAt,
  data: post,
}));

const journalRows = journalEntries.map((entry) => ({
  slug: entry.slug,
  status: entry.status,
  category: entry.category,
  published_at: entry.publishedAt,
  featured: entry.featured,
  data: entry,
}));

const showcaseRows = showcases.map((showcase, sortOrder) => ({
  id: showcase.id,
  sort_order: sortOrder,
  data: showcase,
}));

const galleryRows = [
  ...homeGallery.map((item, sortOrder) => ({
    collection_key: "home",
    sort_order: sortOrder,
    data: item,
  })),
  ...aboutGallery.map((item, sortOrder) => ({
    collection_key: "about",
    sort_order: sortOrder,
    data: item,
  })),
  ...Object.entries(eventGalleries).flatMap(([folder, items]) =>
    items.map((item, sortOrder) => ({
      collection_key: `event:${folder}`,
      sort_order: sortOrder,
      data: item,
    }))
  ),
];

const editableClubInfo = Object.fromEntries(
  Object.entries(clubInfo).filter(
    ([key]) => key !== "navigation" && key !== "eventColors"
  )
);

const siteDocumentRows = [
  { key: "club_info", data: editableClubInfo },
  { key: "stats", data: stats },
  { key: "leadership", data: leadership },
  { key: "mission_pillars", data: missionPillars },
  { key: "future_support_areas", data: futureSupportAreas },
];

async function main() {
  await upsert("events", eventRows);
  await upsert("blog_posts", blogRows);
  await upsert("journal_entries", journalRows);
  await upsert("showcases", showcaseRows);
  await upsert("gallery_items", galleryRows);
  await upsert("site_documents", siteDocumentRows);

  console.log("Supabase content seed complete.");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
