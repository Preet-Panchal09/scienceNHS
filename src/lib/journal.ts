import type { JournalEntry, JournalSummary } from "../data/types.ts";
import {
  isLocalImagePath,
  isSafeHttpsUrl,
  isSafeRouteSegment,
} from "./content-validation.ts";
import { parseDateOnly } from "./dates.ts";

export function getJournalDate(
  entry: Pick<JournalEntry, "publishedAt">
): Date | null {
  return parseDateOnly(entry.publishedAt);
}

function hasText(items: readonly string[]): boolean {
  return items.length > 0 && items.every((item) => item.trim().length > 0);
}

function hasValidEvidence(entry: JournalEntry): boolean {
  return (
    entry.evidence.length > 0 &&
    entry.evidence.every((block) => {
      if (block.type === "paragraph") return Boolean(block.text.trim());
      if (block.type === "image") {
        return (
          isLocalImagePath(block.src) &&
          Boolean(block.alt.trim() && block.caption.trim())
        );
      }

      return Boolean(
        block.caption.trim() &&
          block.summary.trim() &&
          block.columns.length > 0 &&
          block.rows.length > 0 &&
          block.rows.every((row) => row.length === block.columns.length)
      );
    })
  );
}

function hasValidSources(entry: JournalEntry): boolean {
  return entry.sources.every(
    (source) =>
      Boolean(source.label.trim()) &&
      (!source.url || isSafeHttpsUrl(source.url))
  );
}

export function isPublishedJournalEntry(entry: JournalEntry): boolean {
  return (
    entry.status === "published" &&
    isSafeRouteSegment(entry.slug) &&
    isLocalImagePath(entry.coverImage) &&
    entry.author.grade >= 3 &&
    entry.author.grade <= 8 &&
    Boolean(
      entry.slug.trim() &&
        entry.title.trim() &&
        entry.author.name.trim() &&
        entry.excerpt.trim() &&
        entry.question.trim() &&
        entry.coverImage.trim() &&
        entry.coverAlt.trim() &&
        entry.recreationNotes.trim()
    ) &&
    hasText(entry.materials) &&
    entry.procedure.length > 0 &&
    entry.procedure.every(
      (step) => step.title.trim() && step.description.trim()
    ) &&
    hasValidEvidence(entry) &&
    hasValidSources(entry) &&
    hasText(entry.results) &&
    hasText(entry.limitations) &&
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
  entry: Pick<JournalEntry, "publishedAt">
): string {
  const date = getJournalDate(entry);
  if (!date) return "";

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function getJournalGradeBand(
  entry: Pick<JournalEntry, "author">
): "Grades 3–5" | "Grades 6–8" {
  return entry.author.grade <= 5 ? "Grades 3–5" : "Grades 6–8";
}

export function getJournalReadingTime(entry: JournalEntry): number {
  const evidenceWords = entry.evidence.reduce((total, block) => {
    if (block.type === "paragraph") return total + block.text.split(/\s+/).length;
    if (block.type === "image") return total + block.caption.split(/\s+/).length;
    return total + `${block.caption} ${block.summary}`.split(/\s+/).length;
  }, 0);
  const procedureWords = entry.procedure.reduce(
    (total, step) =>
      total + `${step.title} ${step.description}`.split(/\s+/).length,
    0
  );
  const otherWords = [
    entry.excerpt,
    entry.question,
    ...entry.materials,
    ...entry.safetyNotes,
    ...entry.results,
    ...entry.limitations,
    ...entry.improvements,
    entry.recreationNotes,
  ]
    .join(" ")
    .split(/\s+/).length;

  return Math.max(
    1,
    Math.ceil((evidenceWords + procedureWords + otherWords) / 220)
  );
}

export function toJournalSummary(entry: JournalEntry): JournalSummary {
  const {
    slug,
    title,
    category,
    publishedAt,
    author,
    excerpt,
    question,
    coverImage,
    coverAlt,
    featured,
  } = entry;

  return {
    slug,
    title,
    category,
    publishedAt,
    author,
    excerpt,
    question,
    coverImage,
    coverAlt,
    featured,
    readingTime: getJournalReadingTime(entry),
  };
}
