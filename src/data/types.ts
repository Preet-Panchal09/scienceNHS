export interface GalleryItem {
  image: string;
  /** A concise description of what is visibly pictured. */
  alt?: string;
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
  month: string;
  day: string;
  year: number;
}

export interface EventTime {
  display: string;
  start?: string;
  end?: string;
  duration?: string;
}

export interface EventLocation {
  name: string;
  address?: string;
}

export interface EventDescriptions {
  short: string;
  summary?: string;
  purpose?: string;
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
  id: string;
  title: string;
  status: EventStatus;
  category: EventCategory;
  schoolYear?: string;
  date: EventDate | null;
  time: EventTime;
  location: EventLocation;
  descriptions: EventDescriptions;
  primaryImage: string;
  featured: boolean;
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

export type EventSummary = Pick<Event, "id" | "title" | "category" | "date" | "time" | "descriptions" | "location" | "featured" | "primaryImage">;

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

export interface BlogSummary extends Pick<BlogPost, "slug" | "title" | "category" | "publishedAt" | "author" | "excerpt" | "coverImage" | "coverAlt"> {
  readingTime: number;
}

export type JournalCategory = "Mini Investigations" | "Science Explained" | "Visual Sciences" | "Opinions & Reflections";
export type JournalStatus = "published" | "draft";

export interface JournalEntry {
  slug: string;
  status: JournalStatus;
  title: string;
  publishedAt: string;
  coverImageHref: string;
  shortSummary: string;
  longSummary: string;
  pdfHref: string;
  category: JournalCategory;
}

export type JournalSummary = Omit<JournalEntry, "status">;

export type ShowcaseGroup = "Student" | "Alumni";
export type ShowcaseStatus = "published" | "draft";

export interface Showcase {
  id: string;
  status: ShowcaseStatus;
  publishedAt: string;
  name: string;
  group: ShowcaseGroup;
  classYear: string;
  focus: string;
  currentPath: string;
  quote: string;
  contribution: string;
  photo: string;
  /** Optional additional images shown in the showcase lightbox. */
  gallery?: string[];
  photoPosition?: string;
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
  contact: { sponsorName: string; sponsorEmail: string; sponsorLocation: string };
  leadershipYear: string;
  copyrightYear: string;
  navigation: readonly { href: string; label: string }[];
  eventColors: Record<EventCategory, { bg: string; text: string }>;
}

export interface SiteStat { value: string; label: string; }
export interface LeadershipMember { role: string; name: string; grade: string; image: string; }
export interface MissionPillar { icon: string; title: string; description: string; }
export interface SupportArea { title: string; description: string; }
