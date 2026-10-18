import type {
  BlogBodyBlock,
  BlogCategory,
  BlogPost,
  ClubInfo,
  ClubSponsor,
  Event,
  EventActivity,
  EventCategory,
  EventDate,
  EventDescriptions,
  EventGoal,
  EventImpact,
  EventLocation,
  EventQuote,
  EventStatus,
  EventTime,
  EventTimelineItem,
  GalleryItem,
  JournalCategory,
  JournalEntry,
  JournalStatus,
  LeadershipMember,
  MissionPillar,
  Showcase,
  ShowcaseGroup,
  ShowcaseStatus,
  SiteStat,
  SupportArea,
} from "../data/types.ts";
import {
  isLocalImagePath,
  isSafeHttpsUrl,
  isSafeRouteSegment,
} from "./content-validation.ts";
import { formatDateOnly, getDateOnlyParts } from "./dates.ts";

export type StoredClubInfo = Omit<
  ClubInfo,
  "navigation" | "eventColors" | "sponsors"
> & {
  sponsors?: ClubSponsor[];
};

export interface EventContentRow {
  id: unknown;
  status: unknown;
  category: unknown;
  featured: unknown;
  event_date: unknown;
  data: unknown;
  gallery_collection: unknown;
}

/** Keys that belong on dedicated columns, never inside JSON `data`. */
const FORBIDDEN_EVENT_DATA_KEYS = [
  "id",
  "status",
  "category",
  "featured",
  "date",
  "event_date",
  "gallery_collection",
  "galleryCollection",
] as const;

const FORBIDDEN_BLOG_DATA_KEYS = [
  "id",
  "slug",
  "status",
  "published_at",
  "publishedAt",
] as const;

const FORBIDDEN_SHOWCASE_DATA_KEYS = [
  "id",
  "status",
  "published_at",
  "publishedAt",
  "sort_order",
  "sortOrder",
] as const;

const FORBIDDEN_GALLERY_DATA_KEYS = [
  "collection_key",
  "collectionKey",
  "sort_order",
  "sortOrder",
] as const;

export interface BlogContentRow {
  slug: unknown;
  status: unknown;
  published_at: unknown;
  data: unknown;
}

export interface JournalContentRow {
  slug: unknown;
  status: unknown;
  category: unknown;
  published_at: unknown;
  title: unknown;
  cover_image_href: unknown;
  short_summary: unknown;
  long_summary: unknown;
  pdf_href: unknown;
}

export interface ShowcaseContentRow {
  id: unknown;
  status: unknown;
  published_at: unknown;
  data: unknown;
}

export interface GalleryContentRow {
  collection_key: unknown;
  data: unknown;
}

export class ContentValidationError extends Error {
  readonly source: string;
  readonly issues: readonly string[];

  constructor(source: string, issues: readonly string[]) {
    super(
      `Supabase content validation failed for ${source}: ${issues.join("; ")}`
    );
    this.name = "ContentValidationError";
    this.source = source;
    this.issues = issues;
  }
}

type UnknownRecord = Record<string, unknown>;

const EVENT_CATEGORIES = [
  "Outreach",
  "Internal",
  "Community",
  "Fundraiser",
] as const satisfies readonly EventCategory[];
const EVENT_STATUSES = ["published", "draft"] as const satisfies readonly EventStatus[];
const BLOG_CATEGORIES = [
  "Chapter News",
  "Science & Service",
  "Member Voices",
] as const satisfies readonly BlogCategory[];
const BLOG_STATUSES = ["published", "draft"] as const satisfies readonly BlogPost["status"][];
const JOURNAL_CATEGORIES = [
  "Mini Investigations",
  "Science Explained",
  "Visual Sciences",
  "Opinions & Reflections",
] as const satisfies readonly JournalCategory[];
const JOURNAL_STATUSES = ["published", "draft"] as const satisfies readonly JournalStatus[];
const SHOWCASE_GROUPS = ["Student", "Alumni"] as const satisfies readonly ShowcaseGroup[];
const SHOWCASE_STATUSES = ["published", "draft"] as const satisfies readonly ShowcaseStatus[];

function describe(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}

function addIssue(issues: string[], path: string, expected: string, value: unknown) {
  issues.push(`${path} must be ${expected} (received ${describe(value)})`);
}

function objectValue(value: unknown, path: string, issues: string[]): UnknownRecord {
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    return value as UnknownRecord;
  }
  addIssue(issues, path, "an object", value);
  return {};
}

function arrayValue(value: unknown, path: string, issues: string[]): unknown[] {
  if (Array.isArray(value)) return value;
  addIssue(issues, path, "an array", value);
  return [];
}

function textValue(value: unknown, path: string, issues: string[]): string {
  if (typeof value === "string" && value.trim().length > 0) return value;
  addIssue(issues, path, "a non-empty string", value);
  return "";
}

function optionalText(
  value: unknown,
  path: string,
  issues: string[]
): string | undefined {
  if (value === undefined) return undefined;
  // CMS rows sometimes store blank placeholders for unused optional fields.
  if (typeof value === "string" && value.trim().length === 0) return undefined;
  return textValue(value, path, issues);
}

function nullableText(
  value: unknown,
  path: string,
  issues: string[]
): string | null {
  if (value === null) return null;
  return textValue(value, path, issues);
}

function booleanValue(value: unknown, path: string, issues: string[]): boolean {
  if (typeof value === "boolean") return value;
  addIssue(issues, path, "a boolean", value);
  return false;
}

function optionalNumber(
  value: unknown,
  path: string,
  issues: string[]
): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value === "number" && Number.isFinite(value)) return value;
  addIssue(issues, path, "a finite number", value);
  return undefined;
}

function enumValue<const T extends readonly string[]>(
  value: unknown,
  allowed: T,
  path: string,
  issues: string[]
): T[number] {
  if (typeof value === "string" && allowed.includes(value)) return value as T[number];
  addIssue(issues, path, `one of ${allowed.join(", ")}`, value);
  return allowed[0];
}

function dateOnly(value: unknown, path: string, issues: string[]): string {
  const date = textValue(value, path, issues);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) {
    if (date) issues.push(`${path} must use YYYY-MM-DD`);
    return date;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    issues.push(`${path} must be a real calendar date`);
  }
  return date;
}

function localPath(value: unknown, path: string, issues: string[]): string {
  const result = textValue(value, path, issues);
  if (result && !isLocalImagePath(result)) {
    issues.push(`${path} must be a safe root-relative path`);
  }
  return result;
}

function routeSegment(value: unknown, path: string, issues: string[]): string {
  const result = textValue(value, path, issues);
  if (result && !isSafeRouteSegment(result)) {
    issues.push(`${path} must be a lowercase kebab-case route segment`);
  }
  return result;
}

function isSafeGalleryCollectionKey(value: string): boolean {
  return (
    value === "home" ||
    value === "about" ||
    /^event:[A-Za-z0-9]+(?:[-_][A-Za-z0-9]+)*$/.test(value)
  );
}

function instagramProfileUrl(
  value: unknown,
  path: string,
  issues: string[]
): string {
  const raw = textValue(value, path, issues);
  if (!raw) return raw;

  let handle = raw.startsWith("@") ? raw.slice(1) : raw;
  if (isSafeHttpsUrl(raw)) {
    const url = new URL(raw);
    const hostname = url.hostname.toLowerCase();
    const segments = url.pathname.split("/").filter(Boolean);
    if (
      (hostname === "instagram.com" || hostname === "www.instagram.com") &&
      segments.length === 1 &&
      !url.search &&
      !url.hash
    ) {
      [handle] = segments;
    } else {
      issues.push(`${path} must identify an Instagram profile`);
      return raw;
    }
  }

  if (!/^[A-Za-z0-9._]{1,30}$/.test(handle)) {
    issues.push(`${path} must be an Instagram handle or profile URL`);
    return raw;
  }

  return `https://www.instagram.com/${handle}/`;
}

function stringArray(value: unknown, path: string, issues: string[]): string[] {
  return arrayValue(value, path, issues).map((item, index) =>
    textValue(item, `${path}[${index}]`, issues)
  );
}

function optionalStringArray(
  value: unknown,
  path: string,
  issues: string[]
): string[] | undefined {
  if (value === undefined) return undefined;
  return stringArray(value, path, issues);
}

function finish<T>(source: string, issues: string[], result: T): T {
  if (issues.length) throw new ContentValidationError(source, issues);
  return result;
}

function parseGalleryItemValue(
  value: unknown,
  path: string,
  issues: string[]
): GalleryItem {
  const row = objectValue(value, path, issues);
  const aspect = textValue(row.aspect, `${path}.aspect`, issues);
  if (
    aspect &&
    aspect !== "aspect-square" &&
    aspect !== "aspect-video" &&
    !/^aspect-\[[^\]\s]+\]$/.test(aspect)
  ) {
    issues.push(`${path}.aspect must be a supported aspect utility`);
  }

  return {
    image: localPath(row.image, `${path}.image`, issues),
    alt: optionalText(row.alt, `${path}.alt`, issues),
    label: textValue(row.label, `${path}.label`, issues),
    aspect: aspect as GalleryItem["aspect"],
    width: optionalNumber(row.width, `${path}.width`, issues),
    height: optionalNumber(row.height, `${path}.height`, issues),
    sublabel: textValue(row.sublabel, `${path}.sublabel`, issues),
    caption: optionalText(row.caption, `${path}.caption`, issues),
    shade: optionalText(row.shade, `${path}.shade`, issues),
  };
}

function rejectForbiddenDataKeys(
  data: UnknownRecord,
  path: string,
  forbidden: readonly string[],
  issues: string[]
) {
  for (const key of forbidden) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      issues.push(
        `${path}.${key} must not be set; use the dedicated column instead`
      );
    }
  }
}

/** Build the display EventDate from the indexed `event_date` column. */
function eventDateFromColumn(
  value: unknown,
  path: string,
  issues: string[]
): EventDate | null {
  if (value === null || value === undefined) return null;
  const key = dateOnly(value, path, issues);
  const parts = getDateOnlyParts(key);
  if (!parts) {
    if (key) issues.push(`${path} must be a real calendar date`);
    return null;
  }
  return {
    month: formatDateOnly(key, { month: "short" }),
    day: String(parts.day),
    year: parts.year,
  };
}

function parseEventTime(value: unknown, path: string, issues: string[]): EventTime {
  const row = objectValue(value, path, issues);
  return {
    display: textValue(row.display, `${path}.display`, issues),
    start: optionalText(row.start, `${path}.start`, issues),
    end: optionalText(row.end, `${path}.end`, issues),
    duration: optionalText(row.duration, `${path}.duration`, issues),
  };
}

function parseEventLocation(value: unknown, path: string, issues: string[]): EventLocation {
  const row = objectValue(value, path, issues);
  return {
    name: textValue(row.name, `${path}.name`, issues),
    address: optionalText(row.address, `${path}.address`, issues),
  };
}

function parseEventDescriptions(
  value: unknown,
  path: string,
  issues: string[]
): EventDescriptions {
  const row = objectValue(value, path, issues);
  return {
    short: textValue(row.short, `${path}.short`, issues),
    summary: optionalText(row.summary, `${path}.summary`, issues),
    purpose: optionalText(row.purpose, `${path}.purpose`, issues),
    details: optionalText(row.details, `${path}.details`, issues),
  };
}

function optionalObjects<T>(
  value: unknown,
  path: string,
  issues: string[],
  parse: (item: unknown, itemPath: string, itemIssues: string[]) => T
): T[] | undefined {
  if (value === undefined) return undefined;
  return arrayValue(value, path, issues).map((item, index) =>
    parse(item, `${path}[${index}]`, issues)
  );
}

function parseEventActivity(value: unknown, path: string, issues: string[]): EventActivity {
  const row = objectValue(value, path, issues);
  return {
    icon: textValue(row.icon, `${path}.icon`, issues),
    name: textValue(row.name, `${path}.name`, issues),
    concept: optionalText(row.concept, `${path}.concept`, issues),
    grades: textValue(row.grades, `${path}.grades`, issues),
    description: textValue(row.description, `${path}.description`, issues),
    color: optionalText(row.color, `${path}.color`, issues),
    lightColor: optionalText(row.lightColor, `${path}.lightColor`, issues),
    textColor: optionalText(row.textColor, `${path}.textColor`, issues),
  };
}

function parseEventGoal(value: unknown, path: string, issues: string[]): EventGoal {
  const row = objectValue(value, path, issues);
  return {
    icon: textValue(row.icon, `${path}.icon`, issues),
    title: textValue(row.title, `${path}.title`, issues),
    desc: textValue(row.desc, `${path}.desc`, issues),
  };
}

function parseEventImpact(value: unknown, path: string, issues: string[]): EventImpact {
  const row = objectValue(value, path, issues);
  return {
    value: textValue(row.value, `${path}.value`, issues),
    label: textValue(row.label, `${path}.label`, issues),
    sub: optionalText(row.sub, `${path}.sub`, issues),
  };
}

function parseEventTimelineItem(
  value: unknown,
  path: string,
  issues: string[]
): EventTimelineItem {
  const row = objectValue(value, path, issues);
  return {
    time: optionalText(row.time, `${path}.time`, issues),
    label: textValue(row.label, `${path}.label`, issues),
    description: optionalText(row.description, `${path}.description`, issues),
  };
}

function parseEventQuote(value: unknown, path: string, issues: string[]): EventQuote {
  const row = objectValue(value, path, issues);
  return {
    quote: textValue(row.quote, `${path}.quote`, issues),
    attribution: optionalText(row.attribution, `${path}.attribution`, issues),
  };
}

export function parseGalleryRow(value: unknown, source: string): {
  collectionKey: string;
  item: GalleryItem;
} {
  const issues: string[] = [];
  const row = objectValue(value, "row", issues);
  const data = objectValue(row.data, "row.data", issues);
  rejectForbiddenDataKeys(data, "row.data", FORBIDDEN_GALLERY_DATA_KEYS, issues);
  const result = {
    collectionKey: textValue(row.collection_key, "row.collection_key", issues),
    item: parseGalleryItemValue(data, "row.data", issues),
  };
  if (result.collectionKey && !isSafeGalleryCollectionKey(result.collectionKey)) {
    issues.push("row.collection_key contains unsupported characters");
  }
  return finish(source, issues, result);
}

export function parseEventRow(value: unknown, source: string): {
  event: Event;
  galleryCollection: string | null;
} {
  const issues: string[] = [];
  const row = objectValue(value, "row", issues);
  const data = objectValue(row.data, "row.data", issues);
  rejectForbiddenDataKeys(data, "row.data", FORBIDDEN_EVENT_DATA_KEYS, issues);
  const status = enumValue(row.status, EVENT_STATUSES, "row.status", issues);
  const galleryCollection = nullableText(
    row.gallery_collection,
    "row.gallery_collection",
    issues
  );
  if (galleryCollection && !isSafeGalleryCollectionKey(galleryCollection)) {
    issues.push("row.gallery_collection contains unsupported characters");
  }

  const statusBadge = data.statusBadge === undefined
    ? undefined
    : (() => {
        const badge = objectValue(data.statusBadge, "row.data.statusBadge", issues);
        return {
          label: textValue(badge.label, "row.data.statusBadge.label", issues),
          color: textValue(badge.color, "row.data.statusBadge.color", issues),
          dotColor: textValue(badge.dotColor, "row.data.statusBadge.dotColor", issues),
        };
      })();

  const event: Event = {
    id: routeSegment(row.id, "row.id", issues),
    title: textValue(data.title, "row.data.title", issues),
    status,
    category: enumValue(row.category, EVENT_CATEGORIES, "row.category", issues),
    schoolYear: optionalText(data.schoolYear, "row.data.schoolYear", issues),
    date: eventDateFromColumn(row.event_date, "row.event_date", issues),
    time: parseEventTime(data.time, "row.data.time", issues),
    location: parseEventLocation(data.location, "row.data.location", issues),
    descriptions: parseEventDescriptions(
      data.descriptions,
      "row.data.descriptions",
      issues
    ),
    primaryImage: localPath(data.primaryImage, "row.data.primaryImage", issues),
    featured: booleanValue(row.featured, "row.featured", issues),
    participants: optionalStringArray(data.participants, "row.data.participants", issues),
    capacity: optionalNumber(data.capacity, "row.data.capacity", issues),
    organizers: optionalStringArray(data.organizers, "row.data.organizers", issues),
    galleryCaption: optionalText(data.galleryCaption, "row.data.galleryCaption", issues),
    activities: optionalObjects(data.activities, "row.data.activities", issues, parseEventActivity),
    goals: optionalObjects(data.goals, "row.data.goals", issues, parseEventGoal),
    learningObjectives: optionalStringArray(
      data.learningObjectives,
      "row.data.learningObjectives",
      issues
    ),
    skills: optionalStringArray(data.skills, "row.data.skills", issues),
    highlights: optionalStringArray(data.highlights, "row.data.highlights", issues),
    impact: optionalObjects(data.impact, "row.data.impact", issues, parseEventImpact),
    statistics: optionalObjects(
      data.statistics,
      "row.data.statistics",
      issues,
      parseEventImpact
    ),
    timeline: optionalObjects(
      data.timeline,
      "row.data.timeline",
      issues,
      parseEventTimelineItem
    ),
    lessonsLearned: optionalStringArray(
      data.lessonsLearned,
      "row.data.lessonsLearned",
      issues
    ),
    quotes: optionalObjects(data.quotes, "row.data.quotes", issues, parseEventQuote),
    relatedEventIds: optionalStringArray(
      data.relatedEventIds,
      "row.data.relatedEventIds",
      issues
    ),
    ctaText: optionalText(data.ctaText, "row.data.ctaText", issues),
    statusBadge,
  };

  if (status === "published" && event.date === null) {
    issues.push("row.event_date is required for a published event");
  }

  // The collection name is validated here but attached after its rows are decoded.
  return finish(source, issues, { event, galleryCollection });
}

function parseBlogBodyBlock(
  value: unknown,
  path: string,
  issues: string[]
): BlogBodyBlock {
  const row = objectValue(value, path, issues);
  const type = enumValue(
    row.type,
    ["paragraph", "heading", "list", "quote", "image"] as const,
    `${path}.type`,
    issues
  );
  if (type === "list") {
    return { type, items: stringArray(row.items, `${path}.items`, issues) };
  }
  if (type === "image") {
    return {
      type,
      src: localPath(row.src, `${path}.src`, issues),
      alt: textValue(row.alt, `${path}.alt`, issues),
      caption: optionalText(row.caption, `${path}.caption`, issues),
    };
  }
  if (type === "quote") {
    return {
      type,
      text: textValue(row.text, `${path}.text`, issues),
      attribution: optionalText(row.attribution, `${path}.attribution`, issues),
    };
  }
  return { type, text: textValue(row.text, `${path}.text`, issues) };
}

export function parseBlogRow(value: unknown, source: string): BlogPost {
  const issues: string[] = [];
  const row = objectValue(value, "row", issues);
  const data = objectValue(row.data, "row.data", issues);
  rejectForbiddenDataKeys(data, "row.data", FORBIDDEN_BLOG_DATA_KEYS, issues);
  const result: BlogPost = {
    slug: routeSegment(row.slug, "row.slug", issues),
    title: textValue(data.title, "row.data.title", issues),
    status: enumValue(row.status, BLOG_STATUSES, "row.status", issues),
    category: enumValue(data.category, BLOG_CATEGORIES, "row.data.category", issues),
    publishedAt: dateOnly(row.published_at, "row.published_at", issues),
    author: textValue(data.author, "row.data.author", issues),
    excerpt: textValue(data.excerpt, "row.data.excerpt", issues),
    coverImage: localPath(data.coverImage, "row.data.coverImage", issues),
    coverAlt: textValue(data.coverAlt, "row.data.coverAlt", issues),
    body: arrayValue(data.body, "row.data.body", issues).map((block, index) =>
      parseBlogBodyBlock(block, `row.data.body[${index}]`, issues)
    ),
  };
  return finish(source, issues, result);
}

export function parseJournalRow(value: unknown, source: string): JournalEntry {
  const issues: string[] = [];
  const row = objectValue(value, "row", issues);
  const result: JournalEntry = {
    slug: routeSegment(row.slug, "row.slug", issues),
    status: enumValue(row.status, JOURNAL_STATUSES, "row.status", issues),
    title: textValue(row.title, "row.title", issues),
    category: enumValue(row.category, JOURNAL_CATEGORIES, "row.category", issues),
    publishedAt: dateOnly(row.published_at, "row.published_at", issues),
    coverImageHref: localPath(row.cover_image_href, "row.cover_image_href", issues),
    shortSummary: textValue(row.short_summary, "row.short_summary", issues),
    longSummary: textValue(row.long_summary, "row.long_summary", issues),
    pdfHref: localPath(row.pdf_href, "row.pdf_href", issues),
  };
  return finish(source, issues, result);
}

export function parseShowcaseRow(value: unknown, source: string): Showcase {
  const issues: string[] = [];
  const row = objectValue(value, "row", issues);
  const data = objectValue(row.data, "row.data", issues);
  rejectForbiddenDataKeys(data, "row.data", FORBIDDEN_SHOWCASE_DATA_KEYS, issues);
  const result: Showcase = {
    id: routeSegment(row.id, "row.id", issues),
    status: enumValue(
      row.status,
      SHOWCASE_STATUSES,
      "row.status",
      issues
    ),
    publishedAt: dateOnly(row.published_at, "row.published_at", issues),
    name: textValue(data.name, "row.data.name", issues),
    group: enumValue(data.group, SHOWCASE_GROUPS, "row.data.group", issues),
    classYear: textValue(data.classYear, "row.data.classYear", issues),
    focus: textValue(data.focus, "row.data.focus", issues),
    currentPath: textValue(data.currentPath, "row.data.currentPath", issues),
    quote: textValue(data.quote, "row.data.quote", issues),
    contribution: textValue(data.contribution, "row.data.contribution", issues),
    photo: localPath(data.photo, "row.data.photo", issues),
    photoPosition: optionalText(data.photoPosition, "row.data.photoPosition", issues),
  };
  return finish(source, issues, result);
}

function parseSponsor(value: unknown, path: string, issues: string[]): ClubSponsor {
  const row = objectValue(value, path, issues);
  const email = textValue(row.email, `${path}.email`, issues);
  if (email && !/^\S+@\S+\.\S+$/.test(email)) issues.push(`${path}.email must be an email address`);
  return {
    name: textValue(row.name, `${path}.name`, issues),
    email,
    location: optionalText(row.location, `${path}.location`, issues),
  };
}

export function parseClubInfo(value: unknown, source: string): StoredClubInfo {
  const issues: string[] = [];
  const row = objectValue(value, "data", issues);
  const contact = objectValue(row.contact, "data.contact", issues);
  const sponsorEmail = textValue(contact.sponsorEmail, "data.contact.sponsorEmail", issues);
  const email = textValue(row.email, "data.email", issues);
  if (sponsorEmail && !/^\S+@\S+\.\S+$/.test(sponsorEmail)) {
    issues.push("data.contact.sponsorEmail must be an email address");
  }
  if (email && !/^\S+@\S+\.\S+$/.test(email)) {
    issues.push("data.email must be an email address");
  }

  const instagram = instagramProfileUrl(row.instagram, "data.instagram", issues);

  const result: StoredClubInfo = {
    name: textValue(row.name, "data.name", issues),
    shortName: textValue(row.shortName, "data.shortName", issues),
    chapter: textValue(row.chapter, "data.chapter", issues),
    founded: textValue(row.founded, "data.founded", issues),
    founder: textValue(row.founder, "data.founder", issues),
    school: textValue(row.school, "data.school", issues),
    city: textValue(row.city, "data.city", issues),
    meetingDay: textValue(row.meetingDay, "data.meetingDay", issues),
    meetingTime: textValue(row.meetingTime, "data.meetingTime", issues),
    room: textValue(row.room, "data.room", issues),
    sponsor: textValue(row.sponsor, "data.sponsor", issues),
    nationalBody: textValue(row.nationalBody, "data.nationalBody", issues),
    email,
    instagram,
    logoPath: localPath(row.logoPath, "data.logoPath", issues),
    contact: {
      sponsorName: textValue(contact.sponsorName, "data.contact.sponsorName", issues),
      sponsorEmail,
      sponsorLocation: textValue(
        contact.sponsorLocation,
        "data.contact.sponsorLocation",
        issues
      ),
    },
    leadershipYear: textValue(row.leadershipYear, "data.leadershipYear", issues),
    copyrightYear: textValue(row.copyrightYear, "data.copyrightYear", issues),
    sponsors: row.sponsors === undefined
      ? undefined
      : arrayValue(row.sponsors, "data.sponsors", issues).map((item, index) =>
          parseSponsor(item, `data.sponsors[${index}]`, issues)
        ),
  };
  return finish(source, issues, result);
}

export function parseStats(value: unknown, source: string): SiteStat[] {
  const issues: string[] = [];
  const result = arrayValue(value, "data", issues).map((item, index): SiteStat => {
    const row = objectValue(item, `data[${index}]`, issues);
    return {
      value: textValue(row.value, `data[${index}].value`, issues),
      label: textValue(row.label, `data[${index}].label`, issues),
    };
  });
  return finish(source, issues, result);
}

export function parseLeadership(value: unknown, source: string): LeadershipMember[] {
  const issues: string[] = [];
  const result = arrayValue(value, "data", issues).map(
    (item, index): LeadershipMember => {
      const path = `data[${index}]`;
      const row = objectValue(item, path, issues);
      return {
        role: textValue(row.role, `${path}.role`, issues),
        name: textValue(row.name, `${path}.name`, issues),
        grade: textValue(row.grade, `${path}.grade`, issues),
        image: localPath(row.image, `${path}.image`, issues),
      };
    }
  );
  return finish(source, issues, result);
}

export function parseMissionPillars(value: unknown, source: string): MissionPillar[] {
  const issues: string[] = [];
  const result = arrayValue(value, "data", issues).map(
    (item, index): MissionPillar => {
      const path = `data[${index}]`;
      const row = objectValue(item, path, issues);
      return {
        icon: textValue(row.icon, `${path}.icon`, issues),
        title: textValue(row.title, `${path}.title`, issues),
        description: textValue(row.description, `${path}.description`, issues),
      };
    }
  );
  return finish(source, issues, result);
}

export function parseSupportAreas(value: unknown, source: string): SupportArea[] {
  const issues: string[] = [];
  const result = arrayValue(value, "data", issues).map(
    (item, index): SupportArea => {
      const path = `data[${index}]`;
      const row = objectValue(item, path, issues);
      return {
        title: textValue(row.title, `${path}.title`, issues),
        description: textValue(row.description, `${path}.description`, issues),
      };
    }
  );
  return finish(source, issues, result);
}

export function parseContentRows(value: unknown, source: string): unknown[] {
  const issues: string[] = [];
  const result = arrayValue(value, "query result", issues);
  return finish(source, issues, result);
}

export function parseSiteDocumentRow(value: unknown, source: string): unknown {
  const issues: string[] = [];
  const row = objectValue(value, "row", issues);
  if (!("data" in row)) issues.push("row.data is required");
  return finish(source, issues, row.data);
}
