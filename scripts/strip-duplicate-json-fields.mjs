/**
 * Strip dedicated-column fields that were duplicated inside JSON `data`.
 *
 * Usage:
 *   node scripts/strip-duplicate-json-fields.mjs
 *   node scripts/strip-duplicate-json-fields.mjs --dry-run
 *
 * Requires:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 *
 * Prefer applying supabase/migrations/202610180001_strip_duplicate_json_fields.sql
 * in the Supabase SQL editor (or CLI) so CHECK constraints are added too.
 * This script is a data-only fallback when SQL access is unavailable.
 */

import { createClient } from "@supabase/supabase-js";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnvFile } from "node:process";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
if (existsSync(path.join(projectRoot, ".env.local"))) {
  loadEnvFile(path.join(projectRoot, ".env.local"));
}

const dryRun = process.argv.includes("--dry-run");

const EVENT_KEYS = [
  "id",
  "status",
  "category",
  "featured",
  "date",
  "event_date",
  "gallery_collection",
  "galleryCollection",
];
const BLOG_KEYS = ["id", "slug", "status", "published_at", "publishedAt"];
const SHOWCASE_KEYS = [
  "id",
  "status",
  "published_at",
  "publishedAt",
  "sort_order",
  "sortOrder",
];
const GALLERY_KEYS = [
  "collection_key",
  "collectionKey",
  "sort_order",
  "sortOrder",
];

const MONTH_INDEX = {
  jan: 1,
  january: 1,
  feb: 2,
  february: 2,
  mar: 3,
  march: 3,
  apr: 4,
  april: 4,
  may: 5,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  dec: 12,
  december: 12,
};

function requireEnv(name) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function stripKeys(data, keys) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return { next: data, removed: [] };
  }
  const next = { ...data };
  const removed = [];
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(next, key)) {
      delete next[key];
      removed.push(key);
    }
  }
  return { next, removed };
}

function eventDateFromJson(data) {
  const date = data?.date;
  if (!date || typeof date !== "object") return null;
  const year = Number(date.year);
  const day = Number(date.day);
  const month = MONTH_INDEX[String(date.month ?? "").trim().toLowerCase()];
  if (!Number.isInteger(year) || !Number.isInteger(day) || !month) return null;
  const key = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const parsed = new Date(Date.UTC(year, month - 1, day, 12));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return null;
  }
  return key;
}

async function cleanTable(supabase, table, options) {
  const { select, keys, primaryKey, onRow } = options;
  const { data, error } = await supabase.from(table).select(select);
  if (error) throw new Error(`${table} select failed: ${error.message}`);

  let updated = 0;
  for (const row of data ?? []) {
    const patch = onRow ? onRow(row) : {};
    const { next, removed } = stripKeys(row.data, keys);
    if (removed.length) patch.data = next;
    if (Object.keys(patch).length === 0) continue;

    updated += 1;
    const label = Array.isArray(primaryKey)
      ? primaryKey.map((key) => row[key]).join("/")
      : row[primaryKey];
    console.log(
      `${dryRun ? "[dry-run] " : ""}update ${table}.${label}: ${Object.keys(patch).join(", ")}${
        removed.length ? ` (removed ${removed.join(", ")})` : ""
      }`
    );
    if (dryRun) continue;

    let query = supabase.from(table).update(patch);
    if (Array.isArray(primaryKey)) {
      for (const key of primaryKey) query = query.eq(key, row[key]);
    } else {
      query = query.eq(primaryKey, row[primaryKey]);
    }
    const { error: updateError } = await query;
    if (updateError) {
      throw new Error(`${table}.${label} update failed: ${updateError.message}`);
    }
  }
  return updated;
}

async function main() {
  const supabase = createClient(
    requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
    requireEnv("SUPABASE_SERVICE_ROLE_KEY"),
    { auth: { persistSession: false, autoRefreshToken: false } }
  );

  const eventsUpdated = await cleanTable(supabase, "events", {
    select: "id, event_date, data",
    keys: EVENT_KEYS,
    primaryKey: "id",
    onRow(row) {
      if (row.event_date || !row.data?.date) return {};
      const eventDate = eventDateFromJson(row.data);
      return eventDate ? { event_date: eventDate } : {};
    },
  });

  const blogsUpdated = await cleanTable(supabase, "blog_posts", {
    select: "slug, data",
    keys: BLOG_KEYS,
    primaryKey: "slug",
  });

  const showcasesUpdated = await cleanTable(supabase, "showcases", {
    select: "id, data",
    keys: SHOWCASE_KEYS,
    primaryKey: "id",
  });

  const galleriesUpdated = await cleanTable(supabase, "gallery_items", {
    select: "collection_key, sort_order, data",
    keys: GALLERY_KEYS,
    primaryKey: ["collection_key", "sort_order"],
  });

  console.log(
    `${dryRun ? "Dry run complete" : "Cleanup complete"}: events=${eventsUpdated}, blogs=${blogsUpdated}, showcases=${showcasesUpdated}, gallery_items=${galleriesUpdated}`
  );
  if (!dryRun) {
    console.log(
      "Apply supabase/migrations/202610180001_strip_duplicate_json_fields.sql in Supabase to add CHECK constraints (safe to re-run after this script)."
    );
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
