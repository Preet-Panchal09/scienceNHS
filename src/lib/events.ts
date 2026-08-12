import type { Event, EventSummary } from "@/data/types";
import {
  isLocalImagePath,
  isSafeRouteSegment,
} from "./content-validation.ts";
import {
  formatDateOnly,
  getDateKeyInTimeZone,
  getSchoolYearStartForDateOnly,
  parseDateOnly,
} from "./dates.ts";

export { formatSchoolYear } from "./dates.ts";

const MONTH_INDEX: Record<string, number> = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

type DatedEvent = Pick<Event, "date">;

export function getEventDateKey(event: DatedEvent): string | null {
  if (!event.date) return null;

  const monthIndex = MONTH_INDEX[event.date.month.trim().toLowerCase()];
  const day = Number(event.date.day);

  if (
    monthIndex === undefined ||
    !Number.isInteger(day) ||
    day < 1 ||
    !Number.isInteger(event.date.year) ||
    event.date.year < 1
  ) {
    return null;
  }

  const key = `${String(event.date.year).padStart(4, "0")}-${String(
    monthIndex + 1
  ).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  return parseDateOnly(key) ? key : null;
}

export function getEventDate(event: DatedEvent): Date | null {
  const key = getEventDateKey(event);
  return key ? parseDateOnly(key) : null;
}

export function isUpcomingEvent(
  event: DatedEvent,
  todayKey: string
): boolean {
  const eventKey = getEventDateKey(event);
  return eventKey !== null && eventKey >= todayKey;
}

export function getSchoolYear(event: DatedEvent): number | null {
  const key = getEventDateKey(event);
  return key ? getSchoolYearStartForDateOnly(key) : null;
}

export function formatEventDate(
  event: DatedEvent,
  options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }
): string {
  const key = getEventDateKey(event);
  return key ? formatDateOnly(key, options) : "";
}

export function getEventHref(
  event: Pick<Event, "id">
): "/events" | `/events/${string}` {
  if (event.id === "coming-soon") return "/events";

  return `/events/${event.id}`;
}

export function isPublishedEvent(event: Event): boolean {
  return (
    event.status === "published" &&
    isSafeRouteSegment(event.id) &&
    isLocalImagePath(event.primaryImage) &&
    (event.gallery?.every(
      (image) =>
        isLocalImagePath(image.image) && Boolean(image.label.trim())
    ) ??
      true) &&
    Boolean(
      event.id.trim() &&
        event.title.trim() &&
        event.descriptions.short.trim() &&
        event.location.name.trim() &&
        event.time.display.trim() &&
        event.primaryImage.trim()
    ) &&
    getEventDate(event) !== null
  );
}

export function getPublishedEvents(events: readonly Event[]): Event[] {
  return events.filter(isPublishedEvent);
}

export function toEventSummary(event: Event): EventSummary {
  const {
    id,
    title,
    category,
    date,
    time,
    descriptions,
    location,
    featured,
    primaryImage,
  } = event;

  return {
    id,
    title,
    category,
    date,
    time,
    descriptions,
    location,
    featured,
    primaryImage,
  };
}

function getComingSoonEvent(now = new Date()): Event {
  const siteYear = Number(getDateKeyInTimeZone(now).slice(0, 4));

  return {
    id: "coming-soon",
    title: "Coming soon",
    status: "published",
    category: "Community",
    schoolYear: undefined,
    date: {
      month: "Coming",
      day: "Soon",
      year: siteYear,
    },
    time: {
      display: "Date and time TBD",
    },
    location: {
      name: "Details coming soon",
    },
    descriptions: {
      short:
        "The next event is on the way. Event planning is happening now, and full details will be posted soon.",
      summary:
        "The next Science NHS event is currently being planned. Check back soon for the date, time, location, and event details.",
      purpose:
        "We are preparing the next opportunity for students to share science with the community.",
      details:
        "Event details are still being finalized. Once planning is complete, this card will be replaced by the next scheduled event.",
    },
    primaryImage: "/photos/events/event-coming-soon.png",
    featured: false,
    participants: [],
    organizers: [],
    highlights: [
      "Next event is on the way",
      "Planning is happening now",
      "More details coming soon",
    ],
    ctaText: "View full calendar",
    statusBadge: {
      label: "Event planning now",
      color: "bg-primary/10 text-primary",
      dotColor: "bg-primary",
    },
  };
}

export function getNextEvent(events: readonly Event[], now = new Date()): Event {
  const todayKey = getDateKeyInTimeZone(now);

  const nextPublishedEvent =
    getPublishedEvents(events)
      .map((event) => ({ event, dateKey: getEventDateKey(event) }))
      .filter(
        (item): item is { event: Event; dateKey: string } =>
          item.dateKey !== null && item.dateKey >= todayKey
      )
      .sort((a, b) => a.dateKey.localeCompare(b.dateKey))[0]?.event ?? null;

  return nextPublishedEvent ?? getComingSoonEvent(now);
}
