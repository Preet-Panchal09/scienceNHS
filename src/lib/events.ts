import type { Event, EventSummary } from "@/data/types";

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

export function getEventDate(event: DatedEvent): Date | null {
  if (!event.date) return null;

  const monthIndex = MONTH_INDEX[event.date.month.trim().toLowerCase()];
  const day = Number(event.date.day);

  if (
    monthIndex === undefined ||
    !Number.isInteger(day) ||
    day < 1 ||
    event.date.year < 1
  ) {
    return null;
  }

  const date = new Date(event.date.year, monthIndex, day);
  if (
    date.getFullYear() !== event.date.year ||
    date.getMonth() !== monthIndex ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

export function getSchoolYear(event: DatedEvent): number | null {
  const date = getEventDate(event);
  if (!date) return null;
  return date.getMonth() >= 8 ? date.getFullYear() : date.getFullYear() - 1;
}

export function formatSchoolYear(startYear: number): string {
  return `${startYear}-${String(startYear + 1).slice(-2)}`;
}

export function getEventHref(event: Pick<Event, "id">): `/events/${string}` {
  return `/events/${event.id}`;
}

export function isPublishedEvent(event: Event): boolean {
  return (
    event.status === "published" &&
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

  return { id, title, category, date, time, descriptions, location, featured, primaryImage };
}

export function getNextEvent(events: readonly Event[], now = new Date()): Event | null {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  return (
    getPublishedEvents(events)
      .map((event) => ({ event, date: getEventDate(event) }))
      .filter(
        (item): item is { event: Event; date: Date } =>
          item.date !== null && item.date.getTime() >= today
      )
      .sort((a, b) => a.date.getTime() - b.date.getTime())[0]?.event ?? null
  );
}
