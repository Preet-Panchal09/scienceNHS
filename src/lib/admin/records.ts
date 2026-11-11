import type {
  BlogBodyBlock,
  BlogPost,
  Event,
  EventActivity,
  EventGoal,
  EventImpact,
  EventQuote,
  EventTimelineItem,
  GalleryItem,
  JournalEntry,
  Showcase,
} from "../../data/types.ts";
import { isPublishedBlog } from "../blogs.ts";
import {
  ContentValidationError,
  parseBlogRow,
  parseClubInfo,
  parseEventRow,
  parseGalleryRow,
  parseJournalRow,
  parseLeadership,
  parseMissionPillars,
  parseShowcaseRow,
  parseStats,
  parseSupportAreas,
  type StoredClubInfo,
} from "../content-schema.ts";
import { isPublishedEvent } from "../events.ts";
import { isPublishedJournalEntry } from "../journal.ts";
import { getVisibleShowcases } from "../showcases.ts";
import { checkedField, indexedRows, lines, textField } from "./form-data.ts";

export interface WriteFailure {
  ok: false;
  message: string;
  issues: string[];
}

export interface WriteSuccess<T> {
  ok: true;
  row: T;
}

export type WriteResult<T> = WriteSuccess<T> | WriteFailure;

export interface EventWriteRow {
  id: string;
  status: Event["status"];
  category: Event["category"];
  event_date: string | null;
  featured: boolean;
  gallery_collection: string | null;
  data: Record<string, unknown>;
}

export interface BlogWriteRow {
  slug: string;
  status: BlogPost["status"];
  published_at: string;
  data: Record<string, unknown>;
}

export interface JournalWriteRow {
  slug: string;
  status: JournalEntry["status"];
  category: JournalEntry["category"];
  published_at: string;
  title: string;
  cover_image_href: string;
  short_summary: string;
  long_summary: string;
  pdf_href: string;
}

export interface ShowcaseWriteRow {
  id: string;
  status: Showcase["status"];
  published_at: string;
  sort_order: number;
  data: Record<string, unknown>;
}

export interface GalleryWriteRow {
  collection_key: string;
  sort_order: number;
  data: Record<string, unknown>;
}

const FIELD_LABELS: Record<string, string> = {
  "row.id": "Web address",
  "row.slug": "Web address",
  "row.status": "Status",
  "row.category": "Category",
  "row.featured": "Featured",
  "row.event_date": "Date",
  "row.published_at": "Date",
  "row.gallery_collection": "Gallery name",
  "row.title": "Title",
  "row.cover_image_href": "Cover image path",
  "row.short_summary": "Short summary",
  "row.long_summary": "Long summary",
  "row.pdf_href": "PDF path",
  "row.data.title": "Title",
  "row.data.category": "Category",
  "row.data.author": "Author",
  "row.data.excerpt": "Excerpt",
  "row.data.coverImage": "Cover image path",
  "row.data.coverAlt": "Cover description",
  "row.data.body": "Body",
  "row.data.primaryImage": "Main image path",
  "row.data.time": "Time",
  "row.data.time.display": "Time",
  "row.data.location": "Location",
  "row.data.location.name": "Location",
  "row.data.descriptions": "Description",
  "row.data.descriptions.short": "Short description",
  "row.data.name": "Name",
  "row.data.group": "Group",
  "row.data.classYear": "Class year",
  "row.data.focus": "Focus",
  "row.data.currentPath": "Current path",
  "row.data.quote": "Quote",
  "row.data.contribution": "Contribution",
  "row.data.photo": "Photo path",
  "row.data.image": "Image path",
  "row.data.label": "Label",
  "row.data.aspect": "Shape",
  "row.data.sublabel": "Sublabel",
  "row.collection_key": "Gallery name",
};

function fail(issues: string[]): WriteFailure {
  return {
    ok: false,
    message: issues.length === 1 ? (issues[0] ?? "Check the form and try again.") : "Check the form and try again.",
    issues: issues.length === 1 ? [] : issues,
  };
}

function friendlyIssue(issue: string): string {
  if (issue === "row.event_date is required for a published event") {
    return "Add a date before publishing this event.";
  }
  const match = /^([A-Za-z0-9_.[\]]+) (must .+?) \(received [^)]+\)$/.exec(issue);
  if (!match?.[1] || !match[2]) {
    return issue.replaceAll("row.data.", "").replaceAll("row.", "");
  }
  const label = FIELD_LABELS[match[1]] ?? match[1].replace(/^row\.(data\.)?/, "");
  const requirement = match[2]
    .replace("must be a non-empty string", "is required")
    .replace("must be one of ", "must be one of: ")
    .replace("must be a boolean", "has an invalid value")
    .replace("must be a safe root-relative path", "must start with / and cannot contain spaces")
    .replace(
      "must be a lowercase kebab-case route segment",
      "must use lowercase letters, numbers, and hyphens"
    )
    .replace("must use YYYY-MM-DD", "must be a real date")
    .replace("must be a real calendar date", "must be a real date");
  if (requirement === "is required") return `${label} is required.`;
  return `${label} ${requirement}.`;
}

function fromParser(error: unknown): WriteFailure {
  if (error instanceof ContentValidationError) {
    return fail(error.issues.map(friendlyIssue));
  }
  throw error;
}

function assignOptional(
  target: Record<string, unknown>,
  key: string,
  value: unknown
): void {
  if (value === undefined || value === null) return;
  if (typeof value === "string" && value.trim() === "") return;
  if (Array.isArray(value) && value.length === 0) return;
  target[key] = value;
}

function eventData(event: Event): Record<string, unknown> {
  const time: Record<string, string> = { display: event.time.display };
  if (event.time.start) time.start = event.time.start;
  if (event.time.end) time.end = event.time.end;
  if (event.time.duration) time.duration = event.time.duration;

  const location: Record<string, string> = { name: event.location.name };
  if (event.location.address) location.address = event.location.address;

  const descriptions: Record<string, string> = { short: event.descriptions.short };
  if (event.descriptions.summary) descriptions.summary = event.descriptions.summary;
  if (event.descriptions.purpose) descriptions.purpose = event.descriptions.purpose;
  if (event.descriptions.details) descriptions.details = event.descriptions.details;

  const data: Record<string, unknown> = {
    title: event.title,
    time,
    location,
    descriptions,
    primaryImage: event.primaryImage,
  };
  assignOptional(data, "schoolYear", event.schoolYear);
  assignOptional(data, "participants", event.participants);
  assignOptional(data, "capacity", event.capacity);
  assignOptional(data, "organizers", event.organizers);
  assignOptional(data, "galleryCaption", event.galleryCaption);
  assignOptional(data, "activities", event.activities);
  assignOptional(data, "goals", event.goals);
  assignOptional(data, "learningObjectives", event.learningObjectives);
  assignOptional(data, "skills", event.skills);
  assignOptional(data, "highlights", event.highlights);
  assignOptional(data, "impact", event.impact);
  assignOptional(data, "statistics", event.statistics);
  assignOptional(data, "timeline", event.timeline);
  assignOptional(data, "lessonsLearned", event.lessonsLearned);
  assignOptional(data, "quotes", event.quotes);
  assignOptional(data, "relatedEventIds", event.relatedEventIds);
  assignOptional(data, "ctaText", event.ctaText);
  assignOptional(data, "statusBadge", event.statusBadge);
  return data;
}

function optionalText(row: Record<string, string>, key: string): string | undefined {
  const value = row[key]?.trim() ?? "";
  return value ? value : undefined;
}

function activitiesFrom(rows: Record<string, string>[]): EventActivity[] | undefined {
  if (!rows.length) return undefined;
  return rows.map((row) => {
    const activity: EventActivity = {
      icon: row.icon ?? "",
      name: row.name ?? "",
      grades: row.grades ?? "",
      description: row.description ?? "",
    };
    const concept = optionalText(row, "concept");
    const color = optionalText(row, "color");
    const lightColor = optionalText(row, "lightColor");
    const textColor = optionalText(row, "textColor");
    if (concept) activity.concept = concept;
    if (color) activity.color = color;
    if (lightColor) activity.lightColor = lightColor;
    if (textColor) activity.textColor = textColor;
    return activity;
  });
}

function goalsFrom(rows: Record<string, string>[]): EventGoal[] | undefined {
  if (!rows.length) return undefined;
  return rows.map((row) => ({
    icon: row.icon ?? "",
    title: row.title ?? "",
    desc: row.desc ?? "",
  }));
}

function impactsFrom(rows: Record<string, string>[]): EventImpact[] | undefined {
  if (!rows.length) return undefined;
  return rows.map((row) => {
    const impact: EventImpact = { value: row.value ?? "", label: row.label ?? "" };
    const sub = optionalText(row, "sub");
    if (sub) impact.sub = sub;
    return impact;
  });
}

function timelineFrom(rows: Record<string, string>[]): EventTimelineItem[] | undefined {
  if (!rows.length) return undefined;
  return rows.map((row) => {
    const item: EventTimelineItem = { label: row.label ?? "" };
    const time = optionalText(row, "time");
    const description = optionalText(row, "description");
    if (time) item.time = time;
    if (description) item.description = description;
    return item;
  });
}

function quotesFrom(rows: Record<string, string>[]): EventQuote[] | undefined {
  if (!rows.length) return undefined;
  return rows.map((row) => {
    const quote: EventQuote = { quote: row.quote ?? "" };
    const attribution = optionalText(row, "attribution");
    if (attribution) quote.attribution = attribution;
    return quote;
  });
}

function wholeNumber(value: string, label: string, issues: string[]): number | undefined {
  if (!value) return undefined;
  if (!/^\d+$/.test(value)) {
    issues.push(`${label} must be a whole number.`);
    return undefined;
  }
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed)) {
    issues.push(`${label} is too large.`);
    return undefined;
  }
  return parsed;
}

export function buildEventWrite(formData: FormData, idOverride?: string): WriteResult<EventWriteRow> {
  const early: string[] = [];
  const capacity = wholeNumber(textField(formData, "capacity"), "Capacity", early);
  if (early.length) return fail(early);

  const badgeLabel = textField(formData, "statusBadgeLabel");
  const badgeColor = textField(formData, "statusBadgeColor");
  const badgeDot = textField(formData, "statusBadgeDotColor");
  const badgeValues = [badgeLabel, badgeColor, badgeDot].filter(Boolean);
  const statusBadge =
    badgeValues.length === 0
      ? undefined
      : { label: badgeLabel, color: badgeColor, dotColor: badgeDot };

  const data: Record<string, unknown> = {
    title: textField(formData, "title"),
    time: {
      display: textField(formData, "timeDisplay"),
      ...(textField(formData, "timeStart") ? { start: textField(formData, "timeStart") } : {}),
      ...(textField(formData, "timeEnd") ? { end: textField(formData, "timeEnd") } : {}),
      ...(textField(formData, "timeDuration")
        ? { duration: textField(formData, "timeDuration") }
        : {}),
    },
    location: {
      name: textField(formData, "locationName"),
      ...(textField(formData, "locationAddress")
        ? { address: textField(formData, "locationAddress") }
        : {}),
    },
    descriptions: {
      short: textField(formData, "descriptionShort"),
      ...(textField(formData, "descriptionSummary")
        ? { summary: textField(formData, "descriptionSummary") }
        : {}),
      ...(textField(formData, "descriptionPurpose")
        ? { purpose: textField(formData, "descriptionPurpose") }
        : {}),
      ...(textField(formData, "descriptionDetails")
        ? { details: textField(formData, "descriptionDetails") }
        : {}),
    },
    primaryImage: textField(formData, "primaryImage"),
  };
  assignOptional(data, "schoolYear", textField(formData, "schoolYear"));
  assignOptional(data, "participants", lines(textField(formData, "participants")));
  assignOptional(data, "capacity", capacity);
  assignOptional(data, "organizers", lines(textField(formData, "organizers")));
  assignOptional(data, "galleryCaption", textField(formData, "galleryCaption"));
  assignOptional(data, "activities", activitiesFrom(indexedRows(formData, "activities")));
  assignOptional(data, "goals", goalsFrom(indexedRows(formData, "goals")));
  assignOptional(data, "learningObjectives", lines(textField(formData, "learningObjectives")));
  assignOptional(data, "skills", lines(textField(formData, "skills")));
  assignOptional(data, "highlights", lines(textField(formData, "highlights")));
  assignOptional(data, "impact", impactsFrom(indexedRows(formData, "impact")));
  assignOptional(data, "statistics", impactsFrom(indexedRows(formData, "statistics")));
  assignOptional(data, "timeline", timelineFrom(indexedRows(formData, "timeline")));
  assignOptional(data, "lessonsLearned", lines(textField(formData, "lessonsLearned")));
  assignOptional(data, "quotes", quotesFrom(indexedRows(formData, "quotes")));
  assignOptional(data, "relatedEventIds", lines(textField(formData, "relatedEventIds")));
  assignOptional(data, "ctaText", textField(formData, "ctaText"));
  assignOptional(data, "statusBadge", statusBadge);

  const eventDate = textField(formData, "eventDate");
  const galleryCollection = textField(formData, "galleryCollection");
  const rough = {
    id: idOverride ?? textField(formData, "id"),
    status: textField(formData, "status") || "draft",
    category: textField(formData, "category"),
    featured: checkedField(formData, "featured"),
    event_date: eventDate || null,
    gallery_collection: galleryCollection || null,
    data,
  };

  try {
    const parsed = parseEventRow(rough, "admin.events");
    if (parsed.event.status === "published" && !isPublishedEvent(parsed.event)) {
      return fail([
        "Add a real date, title, short description, location, time, and image path before publishing.",
      ]);
    }
    return {
      ok: true,
      row: {
        id: parsed.event.id,
        status: parsed.event.status,
        category: parsed.event.category,
        event_date: parsed.event.date ? eventDate : null,
        featured: parsed.event.featured,
        gallery_collection: parsed.galleryCollection,
        data: eventData(parsed.event),
      },
    };
  } catch (error) {
    return fromParser(error);
  }
}

function blogBlocks(rows: Record<string, string>[]): BlogBodyBlock[] {
  return rows.map((row) => {
    const type = row.type;
    if (type === "list") return { type, items: lines(row.items ?? "") };
    if (type === "image") {
      const block: BlogBodyBlock = {
        type,
        src: row.src ?? "",
        alt: row.alt ?? "",
      };
      if (row.caption) return { ...block, caption: row.caption };
      return block;
    }
    if (type === "quote") {
      const block: BlogBodyBlock = { type, text: row.text ?? "" };
      if (row.attribution) return { ...block, attribution: row.attribution };
      return block;
    }
    if (type === "heading") return { type, text: row.text ?? "" };
    return { type: "paragraph", text: row.text ?? "" };
  });
}

function blogData(post: BlogPost): Record<string, unknown> {
  return {
    title: post.title,
    category: post.category,
    author: post.author,
    excerpt: post.excerpt,
    coverImage: post.coverImage,
    coverAlt: post.coverAlt,
    body: post.body,
  };
}

export function buildBlogWrite(formData: FormData, slugOverride?: string): WriteResult<BlogWriteRow> {
  const rough = {
    slug: slugOverride ?? textField(formData, "slug"),
    status: textField(formData, "status") || "draft",
    published_at: textField(formData, "publishedAt"),
    data: {
      title: textField(formData, "title"),
      category: textField(formData, "category"),
      author: textField(formData, "author"),
      excerpt: textField(formData, "excerpt"),
      coverImage: textField(formData, "coverImage"),
      coverAlt: textField(formData, "coverAlt"),
      body: blogBlocks(indexedRows(formData, "body")),
    },
  };
  try {
    const post = parseBlogRow(rough, "admin.blog_posts");
    if (post.status === "published" && !isPublishedBlog(post)) {
      return fail([
        "A published post needs a real date, a cover image and description, and at least one complete section.",
      ]);
    }
    return {
      ok: true,
      row: {
        slug: post.slug,
        status: post.status,
        published_at: post.publishedAt,
        data: blogData(post),
      },
    };
  } catch (error) {
    return fromParser(error);
  }
}

function countSentences(value: string): number {
  return value
    .trim()
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean).length;
}

export function buildJournalWrite(
  formData: FormData,
  slugOverride?: string
): WriteResult<JournalWriteRow> {
  const rough = {
    slug: slugOverride ?? textField(formData, "slug"),
    status: textField(formData, "status") || "draft",
    category: textField(formData, "category"),
    published_at: textField(formData, "publishedAt"),
    title: textField(formData, "title"),
    cover_image_href: textField(formData, "coverImageHref"),
    short_summary: textField(formData, "shortSummary"),
    long_summary: textField(formData, "longSummary"),
    pdf_href: textField(formData, "pdfHref"),
  };
  try {
    const entry = parseJournalRow(rough, "admin.journal_entries");
    if (entry.status === "published" && !isPublishedJournalEntry(entry)) {
      const issues: string[] = [];
      const shortCount = countSentences(entry.shortSummary);
      const longCount = countSentences(entry.longSummary);
      if (shortCount < 1 || shortCount > 2) {
        issues.push("The short summary must be one or two sentences before publishing.");
      }
      if (longCount < 4 || longCount > 5) {
        issues.push("The long summary must be four or five sentences before publishing.");
      }
      if (!issues.length) {
        issues.push(
          "The cover must be /journals/<title>/main.jpg and the PDF must be /journals/<title>/info.pdf, using the exact title."
        );
      }
      return fail(issues);
    }
    return { ok: true, row: { ...rough, ...{
      slug: entry.slug,
      status: entry.status,
      category: entry.category,
      published_at: entry.publishedAt,
      title: entry.title,
      cover_image_href: entry.coverImageHref,
      short_summary: entry.shortSummary,
      long_summary: entry.longSummary,
      pdf_href: entry.pdfHref,
    } } };
  } catch (error) {
    return fromParser(error);
  }
}

function showcaseData(showcase: Showcase): Record<string, unknown> {
  const data: Record<string, unknown> = {
    name: showcase.name,
    group: showcase.group,
    classYear: showcase.classYear,
    focus: showcase.focus,
    currentPath: showcase.currentPath,
    quote: showcase.quote,
    contribution: showcase.contribution,
    photo: showcase.photo,
  };
  assignOptional(data, "photoPosition", showcase.photoPosition);
  return data;
}

export function buildShowcaseWrite(
  formData: FormData,
  idOverride?: string
): WriteResult<ShowcaseWriteRow> {
  const issues: string[] = [];
  const sortOrder = wholeNumber(textField(formData, "sortOrder"), "Sort order", issues);
  if (sortOrder === undefined && !issues.length) issues.push("Sort order is required.");
  if (issues.length || sortOrder === undefined) return fail(issues);

  const rough = {
    id: idOverride ?? textField(formData, "id"),
    status: textField(formData, "status") || "draft",
    published_at: textField(formData, "publishedAt"),
    data: {
      name: textField(formData, "name"),
      group: textField(formData, "group"),
      classYear: textField(formData, "classYear"),
      focus: textField(formData, "focus"),
      currentPath: textField(formData, "currentPath"),
      quote: textField(formData, "quote"),
      contribution: textField(formData, "contribution"),
      photo: textField(formData, "photo"),
      ...(textField(formData, "photoPosition")
        ? { photoPosition: textField(formData, "photoPosition") }
        : {}),
    },
  };
  try {
    const showcase = parseShowcaseRow(rough, "admin.showcases");
    if (
      showcase.status === "published" &&
      getVisibleShowcases([showcase]).length === 0
    ) {
      return fail([
        "Use a real photo before publishing. Placeholder portraits stay hidden on the site.",
      ]);
    }
    return {
      ok: true,
      row: {
        id: showcase.id,
        status: showcase.status,
        published_at: showcase.publishedAt,
        sort_order: sortOrder,
        data: showcaseData(showcase),
      },
    };
  } catch (error) {
    return fromParser(error);
  }
}

function galleryData(item: GalleryItem): Record<string, unknown> {
  const data: Record<string, unknown> = {
    image: item.image,
    label: item.label,
    aspect: item.aspect,
    sublabel: item.sublabel,
  };
  assignOptional(data, "alt", item.alt);
  assignOptional(data, "width", item.width);
  assignOptional(data, "height", item.height);
  assignOptional(data, "caption", item.caption);
  assignOptional(data, "shade", item.shade);
  return data;
}

export function buildGalleryWrite(
  formData: FormData,
  collectionOverride?: string
): WriteResult<GalleryWriteRow> {
  const issues: string[] = [];
  const sortOrder = wholeNumber(textField(formData, "sortOrder"), "Sort order", issues);
  const width = wholeNumber(textField(formData, "width"), "Width", issues);
  const height = wholeNumber(textField(formData, "height"), "Height", issues);
  if (sortOrder === undefined && !issues.some((issue) => issue.startsWith("Sort order"))) {
    issues.push("Sort order is required.");
  }
  if (issues.length || sortOrder === undefined) return fail(issues);

  const rough = {
    collection_key: collectionOverride ?? textField(formData, "collectionKey"),
    data: {
      image: textField(formData, "image"),
      ...(textField(formData, "alt") ? { alt: textField(formData, "alt") } : {}),
      label: textField(formData, "label"),
      aspect: textField(formData, "aspect"),
      ...(width !== undefined ? { width } : {}),
      ...(height !== undefined ? { height } : {}),
      sublabel: textField(formData, "sublabel"),
      ...(textField(formData, "caption") ? { caption: textField(formData, "caption") } : {}),
      ...(textField(formData, "shade") ? { shade: textField(formData, "shade") } : {}),
    },
  };
  try {
    const parsed = parseGalleryRow(rough, "admin.gallery_items");
    return {
      ok: true,
      row: {
        collection_key: parsed.collectionKey,
        sort_order: sortOrder,
        data: galleryData(parsed.item),
      },
    };
  } catch (error) {
    return fromParser(error);
  }
}

export const SITE_DOCUMENT_KEYS = [
  "club_info",
  "stats",
  "leadership",
  "mission_pillars",
  "future_support_areas",
] as const;

export type SiteDocumentKey = (typeof SITE_DOCUMENT_KEYS)[number];

export function isSiteDocumentKey(value: string): value is SiteDocumentKey {
  return SITE_DOCUMENT_KEYS.some((key) => key === value);
}

export function buildClubInfoWrite(formData: FormData): WriteResult<StoredClubInfo> {
  const sponsors = indexedRows(formData, "sponsors").map((row) => ({
    name: row.name ?? "",
    email: row.email ?? "",
    ...(row.location ? { location: row.location } : {}),
  }));
  const data = {
    name: textField(formData, "name"),
    shortName: textField(formData, "shortName"),
    chapter: textField(formData, "chapter"),
    founded: textField(formData, "founded"),
    founder: textField(formData, "founder"),
    school: textField(formData, "school"),
    city: textField(formData, "city"),
    meetingDay: textField(formData, "meetingDay"),
    meetingTime: textField(formData, "meetingTime"),
    room: textField(formData, "room"),
    sponsor: textField(formData, "sponsor"),
    nationalBody: textField(formData, "nationalBody"),
    email: textField(formData, "email"),
    instagram: textField(formData, "instagram"),
    logoPath: textField(formData, "logoPath"),
    contact: {
      sponsorName: textField(formData, "sponsorName"),
      sponsorEmail: textField(formData, "sponsorEmail"),
      sponsorLocation: textField(formData, "sponsorLocation"),
    },
    leadershipYear: textField(formData, "leadershipYear"),
    copyrightYear: textField(formData, "copyrightYear"),
    ...(sponsors.length ? { sponsors } : {}),
  };
  try {
    return { ok: true, row: parseClubInfo(data, "admin.site_documents.club_info") };
  } catch (error) {
    return fromParser(error);
  }
}

export function buildStatsWrite(formData: FormData): WriteResult<{ value: string; label: string }[]> {
  const rough = indexedRows(formData, "stats").map((row) => ({
    value: row.value ?? "",
    label: row.label ?? "",
  }));
  try {
    return { ok: true, row: parseStats(rough, "admin.site_documents.stats") };
  } catch (error) {
    return fromParser(error);
  }
}

export function buildLeadershipWrite(
  formData: FormData
): WriteResult<{ role: string; name: string; grade: string; image: string }[]> {
  const rough = indexedRows(formData, "leadership").map((row) => ({
    role: row.role ?? "",
    name: row.name ?? "",
    grade: row.grade ?? "",
    image: row.image ?? "",
  }));
  try {
    return { ok: true, row: parseLeadership(rough, "admin.site_documents.leadership") };
  } catch (error) {
    return fromParser(error);
  }
}

export function buildMissionWrite(
  formData: FormData
): WriteResult<{ icon: string; title: string; description: string }[]> {
  const rough = indexedRows(formData, "pillars").map((row) => ({
    icon: row.icon ?? "",
    title: row.title ?? "",
    description: row.description ?? "",
  }));
  try {
    return { ok: true, row: parseMissionPillars(rough, "admin.site_documents.mission_pillars") };
  } catch (error) {
    return fromParser(error);
  }
}

export function buildSupportWrite(
  formData: FormData
): WriteResult<{ title: string; description: string }[]> {
  const rough = indexedRows(formData, "support").map((row) => ({
    title: row.title ?? "",
    description: row.description ?? "",
  }));
  try {
    return { ok: true, row: parseSupportAreas(rough, "admin.site_documents.future_support_areas") };
  } catch (error) {
    return fromParser(error);
  }
}
