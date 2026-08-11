import assert from "node:assert/strict";
import test from "node:test";
import type { Event } from "../data/types.ts";
import {
  buildEventCalendarLinks,
  buildEventsCalendar,
  escapeCalendarText,
  foldCalendarLine,
  getEventCalendarPeriod,
  getUpcomingPublishedEvents,
} from "./calendar.ts";

function event(overrides: Partial<Event> = {}): Event {
  return {
    id: "science-night",
    title: "Science Night",
    status: "published",
    category: "Outreach",
    date: { month: "Aug", day: "11", year: 2026 },
    time: { display: "5:30 PM - 7:00 PM" },
    location: { name: "Center Grove High School", address: "Room 101" },
    descriptions: { short: "Hands-on science for families." },
    primaryImage: "/photos/events/science-night.jpg",
    featured: false,
    ...overrides,
  };
}

test("calendar periods preserve supported local times and fall back to all-day dates", () => {
  assert.deepEqual(getEventCalendarPeriod(event()), {
    allDay: false,
    start: "20260811T173000",
    end: "20260811T190000",
  });
  assert.deepEqual(
    getEventCalendarPeriod(event({ time: { display: "Time to be announced" } })),
    { allDay: true, start: "20260811", end: "20260812" }
  );
});

test("iCalendar output escapes text, uses CRLF, stable UIDs, and byte-safe folds", () => {
  assert.equal(
    escapeCalendarText("Lab, room; note\\line\nnext"),
    "Lab\\, room\\; note\\\\line\\nnext"
  );

  const longLine = `DESCRIPTION:${"é science, service; ".repeat(8)}`;
  const folded = foldCalendarLine(longLine);
  assert.ok(folded.length > 1);
  assert.ok(folded.slice(1).every((line) => line.startsWith(" ")));
  assert.ok(
    folded.every((line) => new TextEncoder().encode(line).byteLength <= 75)
  );

  const calendar = buildEventsCalendar(
    [event({ title: "Science, Service; Night" })],
    "https://example.org",
    new Date("2026-08-10T12:34:56.000Z")
  );
  assert.match(calendar, /UID:event-science-night@centergrovesciencenhs\.org/);
  assert.match(calendar, /DTSTAMP:20260810T123456Z/);
  assert.match(
    calendar,
    /DTSTART;TZID=America\/Indiana\/Indianapolis:20260811T173000/
  );
  assert.match(calendar, /SUMMARY:Science\\, Service\\; Night/);
  assert.equal(/(?<!\r)\n/.test(calendar), false);
  assert.equal(calendar.endsWith("\r\n"), true);
});

test("calendar publication helpers expose only upcoming published events", () => {
  const events = [
    event(),
    event({ id: "past", date: { month: "Aug", day: "9", year: 2026 } }),
    event({ id: "draft", status: "draft" }),
  ];
  assert.deepEqual(
    getUpcomingPublishedEvents(
      events,
      new Date("2026-08-10T16:00:00.000Z")
    ).map(({ id }) => id),
    ["science-night"]
  );

  const links = buildEventCalendarLinks(event(), "https://example.org");
  assert.equal(links?.download, "/events/science-night/calendar.ics");
  const google = new URL(links?.google ?? "");
  assert.equal(google.searchParams.get("dates"), "20260811T173000/20260811T190000");
  assert.equal(
    google.searchParams.get("ctz"),
    "America/Indiana/Indianapolis"
  );
});
