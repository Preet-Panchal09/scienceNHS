export interface GalleryItem {
  image: string;
  label: string;
  aspect: `aspect-[${string}]` | "aspect-square" | "aspect-video";
  width?: number;
  height?: number;
  sublabel: string;
  caption?: string;
  shade?: string;
}

export type EventCategory = "Outreach" | "Internal" | "Community" | "Fundraiser";
export type EventStatus = "published" | "draft";

export interface EventDate {
  /**
   * Use the label exactly as it should appear on event cards.
   * Examples: "FEB", "Sep", "October".
   */
  month: string;
  /** Day of the month, written as text so leading zeroes can be preserved if needed. */
  day: string;
  /** Four-digit calendar year. */
  year: number;
}

export interface EventTime {
  /** Required. The time shown on event cards and the home page. */
  display: string;
  /** Optional. Used on detail pages when a start/end range should be shown. */
  start?: string;
  /** Optional. Used with start to render a time range. */
  end?: string;
  /** Optional. Human-readable duration, such as "3 hours". */
  duration?: string;
}

export interface EventLocation {
  /** Required. Short venue name shown throughout the site. */
  name: string;
  /** Optional. Street address shown on event detail pages. */
  address?: string;
}

export interface EventDescriptions {
  /** Required. Short card/home-page description. */
  short: string;
  /** Optional. Detail-page hero summary. Falls back to short when omitted. */
  summary?: string;
  /** Optional. Detail-page "Why we did it" copy. */
  purpose?: string;
  /** Optional. Detail-page "What participants did" copy. */
  details?: string;
}

export interface EventActivity {
  icon: string;
  name: string;
  concept: string;
  grades: string;
  description: string;
  color?: string;
  lightColor?: string;
  textColor?: string;
}

export interface EventGoal {
  icon: string;
  title: string;
  desc: string;
}

export interface EventImpact {
  value: string;
  label: string;
  sub?: string;
}

export interface EventTimelineItem {
  time?: string;
  label: string;
  description?: string;
}

export interface EventQuote {
  quote: string;
  attribution?: string;
}

export interface Event {
  /** Required. This is the public URL slug: /events/[id]. Keep it stable. */
  id: string;
  /** Required. Main event name shown on cards, pages, metadata, and links. */
  title: string;
  /** Required. Use "draft" to keep an event hidden while content is incomplete. */
  status: EventStatus;
  /** Required. The broad filter/color category used by the site. */
  category: EventCategory;
  /** Optional. Human-readable school year, usually copied from the photo folder suffix. */
  schoolYear?: string;
  /** Required for published events. Draft events may leave this as null. */
  date: EventDate | null;
  /** Required for published events. */
  time: EventTime;
  /** Required for published events. */
  location: EventLocation;
  /** Required for published events. */
  descriptions: EventDescriptions;
  /** Required. Main image used on cards and event detail hero sections. */
  primaryImage: string;
  /** Required. Set true to mark an event as featured in data. */
  featured: boolean;
  /** Optional. Specific participant groups shown on detail pages. */
  participants?: string[];
  capacity?: number;
  organizers?: string[];
  gallery?: GalleryItem[];
  galleryCaption?: string;
  activities?: EventActivity[];
  goals?: EventGoal[];
  learningObjectives?: string[];
  skills?: string[];
  highlights?: string[];
  impact?: EventImpact[];
  statistics?: EventImpact[];
  timeline?: EventTimelineItem[];
  lessonsLearned?: string[];
  quotes?: EventQuote[];
  relatedEventIds?: string[];
  ctaText?: string;
  statusBadge?: {
    label: string;
    color: string;
    dotColor: string;
  };
}

export type EventSummary = Pick<
  Event,
  | "id"
  | "title"
  | "category"
  | "date"
  | "time"
  | "descriptions"
  | "location"
  | "featured"
  | "primaryImage"
>;

export type BlogStatus = "published" | "draft";
export type BlogCategory = "Chapter News" | "Science & Service" | "Member Voices";

export type BlogBodyBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export interface BlogPost {
  slug: string;
  title: string;
  status: BlogStatus;
  category: BlogCategory;
  publishedAt: string;
  author: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  body: BlogBodyBlock[];
}

export interface BlogSummary
  extends Pick<
    BlogPost,
    | "slug"
    | "title"
    | "category"
    | "publishedAt"
    | "author"
    | "excerpt"
    | "coverImage"
    | "coverAlt"
  > {
  readingTime: number;
}

export type JournalCategory =
  | "Mini Investigations"
  | "Science Explained"
  | "Visual Sciences"
  | "Opinions & Reflections";
export type JournalStatus = "published" | "draft";

export interface JournalAuthor {
  /** Use only the public display name approved during editorial review. */
  name: string;
  /** Grade 3 through 8. */
  grade: number;
  /** Optional, and only published with approval. */
  school?: string;
}

export interface JournalProcedureStep {
  title: string;
  description: string;
}

export interface JournalSource {
  label: string;
  url?: string;
}

export type JournalEvidenceBlock =
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt: string; caption: string; source?: string }
  | {
      type: "table";
      caption: string;
      columns: string[];
      rows: string[][];
      summary: string;
      source?: string;
    };

export interface JournalEntry {
  /** Public URL: /journal/[slug]. Keep stable after publishing. */
  slug: string;
  title: string;
  status: JournalStatus;
  category: JournalCategory;
  /** Use YYYY-MM-DD. */
  publishedAt: string;
  author: JournalAuthor;
  editor?: string;
  excerpt: string;
  question: string;
  coverImage: string;
  coverAlt: string;
  materials: string[];
  safetyNotes: string[];
  procedure: JournalProcedureStep[];
  evidence: JournalEvidenceBlock[];
  results: string[];
  limitations: string[];
  improvements: string[];
  recreationNotes: string;
  sources: JournalSource[];
  featured: boolean;
}

export interface JournalSummary
  extends Pick<
    JournalEntry,
    | "slug"
    | "title"
    | "category"
    | "publishedAt"
    | "author"
    | "excerpt"
    | "question"
    | "coverImage"
    | "coverAlt"
    | "featured"
  > {
  readingTime: number;
}

export type ShowcaseGroup = "Student" | "Alumni";

export interface Showcase {
  id: string;
  name: string;
  group: ShowcaseGroup;
  classYear: string;
  focus: string;
  currentPath: string;
  quote: string;
  contribution: string;
  photo: string;
  photoPosition?: string;
  /** Optional YYYY-MM values identifying newsletter editions that feature this profile. */
  newsletterMonths?: string[];
}

export interface ClubSponsor {
  name: string;
  email: string;
  location?: string;
}

export interface ClubInfo {
  name: string;
  shortName: string;
  chapter: string;
  founded: string;
  founder: string;
  school: string;
  city: string;
  meetingDay: string;
  meetingTime: string;
  room: string;
  sponsor: string;
  sponsors: ClubSponsor[];
  nationalBody: string;
  email: string;
  instagram: string;
  logoPath: string;
  contact: {
    sponsorName: string;
    sponsorEmail: string;
    sponsorLocation: string;
  };
  leadershipYear: string;
  copyrightYear: string;
  navigation: readonly { href: string; label: string }[];
  eventColors: Record<EventCategory, { bg: string; text: string }>;
}

export interface SiteStat {
  value: string;
  label: string;
}

export interface LeadershipMember {
  role: string;
  name: string;
  grade: string;
  image: string;
}

export interface MissionPillar {
  icon: string;
  title: string;
  description: string;
}

export interface SupportArea {
  title: string;
  description: string;
}
