export interface GalleryItem {
  image: string;
  label: string;
  aspect: `aspect-[${string}]` | "aspect-square" | "aspect-video";
  sublabel: string;
  caption?: string;
  shade?: string;
}

export type EventType = "Outreach" | "Internal" | "Community" | "Fundraiser";

export interface EventActivity {
  icon: string;
  name: string;
  concept: string;
  grades: string;
  description: string;
  color: string;
  lightColor: string;
  textColor: string;
}

export interface EventGoal {
  icon: string;
  title: string;
  desc: string;
}

export interface EventImpact {
  value: string;
  label: string;
  sub: string;
}

export interface EventTimelineItem {
  time: string;
  label: string;
}

export interface Event {
  id: string;
  day: string;
  month: string;
  year: number;
  name: string;
  type: EventType;
  description: string;
  purpose?: string;
  details?: string;
  location: string;
  address: string;
  time: string;
  image: string;
  featured: boolean;
  draft?: boolean;
  gallery?: GalleryItem[];
  activities?: EventActivity[];
  goals?: EventGoal[];
  impact?: EventImpact[];
  timeline?: EventTimelineItem[];
  statusBadge?: {
    label: string;
    color: string;
    dotColor: string;
  };
}

export type EventSummary = Pick<
  Event,
  | "id"
  | "day"
  | "month"
  | "year"
  | "name"
  | "type"
  | "description"
  | "location"
  | "time"
  | "featured"
  | "image"
>;
