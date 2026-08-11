import type { Event } from "../data/types.ts";
import { getDateKeyInTimeZone, SITE_TIME_ZONE } from "./dates.ts";
import { getEventDateKey, getPublishedEvents } from "./events.ts";

const CALENDAR_PRODUCT_ID =
  "-//Center Grove Science NHS//Public Events Calendar//EN";
const CALENDAR_NAME = "Center Grove Science NHS Events";
const CALENDAR_UID_DOMAIN = "centergrovesciencenhs.org";
const CLOCK_PATTERN = /^(\d{1,2})(?::(\d{2}))?\s*([ap]m)?$/i;
const RANGE_PATTERN = /^(.+?)\s*(?:-|\u2013|\u2014|to)\s*(.+)$/i;

interface ClockTime {
  hour: number;
  minute: number;
}

export interface CalendarPeriod {
  allDay: boolean;
  start: string;
  end?: string;
}

export interface EventCalendarLinks {
  download: string;
  google: string;
}

function compactDate(dateKey: string): string {
  return dateKey.replaceAll("-", "");
}

function nextDateKey(dateKey: string): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day, 12));
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

function clockMeridiem(value: string | undefined): string | undefined {
  return value?.toLowerCase().replaceAll(".", "").match(/\b([ap]m)\b/)?.[1];
}

function parseClockTime(
  value: string | undefined,
  fallbackMeridiem?: string
): ClockTime | null {
  const match = value
    ?.trim()
    .toLowerCase()
    .replaceAll(".", "")
    .match(CLOCK_PATTERN);
  if (!match) return null;

  let hour = Number(match[1]);
  const minute = Number(match[2] ?? 0);
  const meridiem = match[3] ?? fallbackMeridiem;

  if (minute > 59) return null;
  if (meridiem) {
    if (hour < 1 || hour > 12) return null;
    if (hour === 12) hour = 0;
    if (meridiem === "pm") hour += 12;
  } else if (hour > 23) {
    return null;
  }

  return { hour, minute };
}

function compactLocalDateTime(dateKey: string, time: ClockTime): string {
  return `${compactDate(dateKey)}T${String(time.hour).padStart(2, "0")}${String(
    time.minute
  ).padStart(2, "0")}00`;
}

function getClockRange(event: Pick<Event, "time">): {
  start: ClockTime | null;
  end: ClockTime | null;
} {
  const displayRange = event.time.display.match(RANGE_PATTERN);
  const startValue = event.time.start ?? displayRange?.[1] ?? event.time.display;
  const endValue = event.time.end ?? displayRange?.[2];
  const start = parseClockTime(startValue, clockMeridiem(endValue));
  const end = parseClockTime(endValue, clockMeridiem(startValue));
  return { start, end };
}

export function getEventCalendarPeriod(
  event: Pick<Event, "date" | "time">
): CalendarPeriod | null {
  const dateKey = getEventDateKey(event);
  if (!dateKey) return null;

  const { start, end } = getClockRange(event);
  if (!start) {
    return {
      allDay: true,
      start: compactDate(dateKey),
      end: compactDate(nextDateKey(dateKey)),
    };
  }

  const period: CalendarPeriod = {
    allDay: false,
    start: compactLocalDateTime(dateKey, start),
  };

  if (end) {
    const startMinutes = start.hour * 60 + start.minute;
    const endMinutes = end.hour * 60 + end.minute;
    if (startMinutes !== endMinutes) {
      const endDateKey = endMinutes < startMinutes ? nextDateKey(dateKey) : dateKey;
      period.end = compactLocalDateTime(endDateKey, end);
    }
  }

  return period;
}

export function escapeCalendarText(value: string): string {
  return value
    .replaceAll("\\", "\\\\")
    .replaceAll(/\r\n|\r|\n/g, "\\n")
    .replaceAll(";", "\\;")
    .replaceAll(",", "\\,");
}

export function foldCalendarLine(line: string): string[] {
  const encoder = new TextEncoder();
  const lines: string[] = [];
  let current = "";
  let byteLimit = 75;

  for (const character of line) {
    if (encoder.encode(current + character).byteLength > byteLimit) {
      lines.push(current);
      current = ` ${character}`;
      byteLimit = 75;
    } else {
      current += character;
    }
  }

  lines.push(current);
  return lines;
}

function formatTimestamp(date: Date): string {
  return date
    .toISOString()
    .replaceAll("-", "")
    .replaceAll(":", "")
    .replace(/\.\d{3}Z$/, "Z");
}

function eventLocation(event: Pick<Event, "location">): string {
  return [event.location.name, event.location.address].filter(Boolean).join(", ");
}

function stableEventUid(event: Pick<Event, "id">): string {
  return `event-${event.id}@${CALENDAR_UID_DOMAIN}`;
}

export function getUpcomingPublishedEvents(
  events: readonly Event[],
  now = new Date()
): Event[] {
  const todayKey = getDateKeyInTimeZone(now);
  return getPublishedEvents(events)
    .filter((event) => (getEventDateKey(event) ?? "") >= todayKey)
    .toSorted((left, right) =>
      (getEventDateKey(left) ?? "").localeCompare(getEventDateKey(right) ?? "")
    );
}

function eventCalendarLines(event: Event, siteOrigin: string, now: Date): string[] {
  const period = getEventCalendarPeriod(event);
  if (!period) return [];

  const eventUrl = new URL(`/events/${event.id}`, `${siteOrigin}/`).href;
  const description = event.descriptions.summary ?? event.descriptions.short;
  const lines = [
    "BEGIN:VEVENT",
    `UID:${stableEventUid(event)}`,
    `DTSTAMP:${formatTimestamp(now)}`,
    period.allDay
      ? `DTSTART;VALUE=DATE:${period.start}`
      : `DTSTART;TZID=${SITE_TIME_ZONE}:${period.start}`,
    ...(period.end
      ? [
          period.allDay
            ? `DTEND;VALUE=DATE:${period.end}`
            : `DTEND;TZID=${SITE_TIME_ZONE}:${period.end}`,
        ]
      : []),
    `SUMMARY:${escapeCalendarText(event.title)}`,
    `DESCRIPTION:${escapeCalendarText(description)}`,
    `LOCATION:${escapeCalendarText(eventLocation(event))}`,
    `URL:${eventUrl}`,
    "STATUS:CONFIRMED",
    "TRANSP:OPAQUE",
    "END:VEVENT",
  ];

  return lines;
}

export function buildEventsCalendar(
  events: readonly Event[],
  siteOrigin: string,
  now = new Date()
): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:${CALENDAR_PRODUCT_ID}`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${CALENDAR_NAME}`,
    `X-WR-TIMEZONE:${SITE_TIME_ZONE}`,
    ...events.flatMap((event) => eventCalendarLines(event, siteOrigin, now)),
    "END:VCALENDAR",
  ];

  return `${lines.flatMap(foldCalendarLine).join("\r\n")}\r\n`;
}

export function buildEventCalendarLinks(
  event: Event,
  siteOrigin: string
): EventCalendarLinks | null {
  const period = getEventCalendarPeriod(event);
  if (!period) return null;

  const eventUrl = new URL(`/events/${event.id}`, `${siteOrigin}/`).href;
  const googleUrl = new URL("https://calendar.google.com/calendar/render");
  googleUrl.searchParams.set("action", "TEMPLATE");
  googleUrl.searchParams.set("text", event.title);
  googleUrl.searchParams.set("dates", `${period.start}/${period.end ?? period.start}`);
  googleUrl.searchParams.set(
    "details",
    `${event.descriptions.summary ?? event.descriptions.short}\n\n${eventUrl}`
  );
  googleUrl.searchParams.set("location", eventLocation(event));
  if (!period.allDay) googleUrl.searchParams.set("ctz", SITE_TIME_ZONE);

  return {
    download: `/events/${encodeURIComponent(event.id)}/calendar.ics`,
    google: googleUrl.href,
  };
}
