import type { JournalEntry, JournalSummary } from "../data/types.ts";
import {
  isLocalImagePath,
  isSafeRouteSegment,
} from "./content-validation.ts";
import { parseDateOnly } from "./dates.ts";

const JOURNAL_ROOT = "/journals";
const WINDOWS_UNSAFE_PATH_CHARACTER = /[<>:"/\\|?*\u0000-\u001f]/;

export function getJournalDate(
  entry: Pick<JournalEntry, "publishedAt">
): Date | null {
  return parseDateOnly(entry.publishedAt);
}

export function getJournalAssetDirectory(title: string): string {
  return `${JOURNAL_ROOT}/${encodeURIComponent(title.trim())}`;
}

function countSentences(value: string): number {
  return value
    .trim()
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean).length;
}

function hasExpectedJournalAssets(entry: JournalEntry): boolean {
  const directory = getJournalAssetDirectory(entry.title);
  const imagePattern = new RegExp(
    `^${directory.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/main\\.(?:avif|jpe?g|png|webp)$`,
    "i"
  );

  return (
    isLocalImagePath(entry.coverImageHref) &&
    imagePattern.test(entry.coverImageHref) &&
    entry.pdfHref === `${directory}/info.pdf`
  );
}

function hasFilesystemSafeTitle(title: string): boolean {
  const trimmedTitle = title.trim();
  return (
    trimmedTitle.length > 0 &&
    !WINDOWS_UNSAFE_PATH_CHARACTER.test(trimmedTitle) &&
    !/[. ]$/.test(trimmedTitle)
  );
}

export function isPublishedJournalEntry(entry: JournalEntry): boolean {
  const shortSentenceCount = countSentences(entry.shortSummary);
  const longSentenceCount = countSentences(entry.longSummary);

  return (
    entry.status === "published" &&
    isSafeRouteSegment(entry.slug) &&
    hasFilesystemSafeTitle(entry.title) &&
    Boolean(
      entry.title.trim() &&
        entry.shortSummary.trim() &&
        entry.longSummary.trim()
    ) &&
    shortSentenceCount >= 1 &&
    shortSentenceCount <= 2 &&
    longSentenceCount >= 4 &&
    longSentenceCount <= 5 &&
    hasExpectedJournalAssets(entry) &&
    getJournalDate(entry) !== null
  );
}

export function getPublishedJournalEntries(
  entries: readonly JournalEntry[]
): JournalEntry[] {
  return entries
    .filter(isPublishedJournalEntry)
    .toSorted(
      (a, b) =>
        (getJournalDate(b)?.getTime() ?? 0) -
        (getJournalDate(a)?.getTime() ?? 0)
    );
}

export function getJournalHref(
  entry: Pick<JournalEntry, "slug">
): `/journal/${string}` {
  return `/journal/${entry.slug}`;
}

export function formatJournalDate(
  entry: Pick<JournalEntry, "publishedAt">,
  options: Intl.DateTimeFormatOptions = {
    month: "long",
    day: "numeric",
    year: "numeric",
  }
): string {
  const date = getJournalDate(entry);
  if (!date) return "";

  return new Intl.DateTimeFormat("en-US", {
    ...options,
    timeZone: "UTC",
  }).format(date);
}

export function toJournalSummary(entry: JournalEntry): JournalSummary {
  return {
    slug: entry.slug,
    title: entry.title,
    publishedAt: entry.publishedAt,
    coverImageHref: entry.coverImageHref,
    shortSummary: entry.shortSummary,
    longSummary: entry.longSummary,
    pdfHref: entry.pdfHref,
    category: entry.category,
  };
}
