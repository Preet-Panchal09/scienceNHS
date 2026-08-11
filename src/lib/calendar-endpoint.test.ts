import assert from "node:assert/strict";
import test from "node:test";
import type { Event } from "../data/types.ts";
import {
  createEventCalendarHandler,
  createEventsCalendarHandler,
} from "./calendar-endpoint.ts";

function event(overrides: Partial<Event> = {}): Event {
  return {
    id: "future-event",
    title: "Future Event",
    status: "published",
    category: "Community",
    date: { month: "Aug", day: "12", year: 2026 },
    time: { display: "10:00 AM" },
    location: { name: "Center Grove High School" },
    descriptions: { short: "A future community event." },
    primaryImage: "/photos/events/future.jpg",
    featured: false,
    ...overrides,
  };
}

function dependencies(events: Event[]) {
  return {
    loadEvents: async () => events,
    now: () => new Date("2026-08-10T16:00:00.000Z"),
    siteOrigin: "https://example.org",
  };
}

test("public feed route response has calendar and cache headers and filters content", async () => {
  const response = await createEventsCalendarHandler(
    dependencies([
      event(),
      event({ id: "past", date: { month: "Aug", day: "9", year: 2026 } }),
      event({ id: "draft", status: "draft" }),
    ])
  )();
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "text/calendar; charset=utf-8");
  assert.match(response.headers.get("cache-control") ?? "", /s-maxage=300/);
  assert.match(response.headers.get("content-disposition") ?? "", /\.ics"$/);
  assert.match(body, /SUMMARY:Future Event/);
  assert.doesNotMatch(body, /UID:event-past@/);
  assert.doesNotMatch(body, /UID:event-draft@/);
});

test("single-event route returns only upcoming published events", async () => {
  const handler = createEventCalendarHandler(
    dependencies([
      event(),
      event({ id: "past", date: { month: "Aug", day: "9", year: 2026 } }),
    ])
  );
  assert.equal((await handler("future-event")).status, 200);
  assert.equal((await handler("past")).status, 404);
  assert.equal((await handler("missing")).status, 404);
});
