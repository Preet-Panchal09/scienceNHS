import assert from "node:assert/strict";
import test from "node:test";
import type { Event } from "../data/types.ts";
import {
  formatSchoolYear,
  getEventDate,
  getEventDateKey,
  getEventHref,
  getNextEvent,
  getPublishedEvents,
  getSchoolYear,
  isUpcomingEvent,
} from "./events.ts";

function event(overrides: Partial<Event> = {}): Event {
  return {
    id: "science-night",
    title: "Science Night",
    status: "published",
    category: "Outreach",
    date: { month: "Feb", day: "14", year: 2027 },
    time: { display: "5:00 PM" },
    location: {
      name: "School Gym",
      address: "123 School Road",
    },
    descriptions: {
      short: "Hands-on science outreach.",
    },
    primaryImage: "/photos/events/science-night/main.jpg",
    featured: false,
    ...overrides,
  };
}

test("parses supported month names and rejects impossible dates", () => {
  assert.equal(getEventDate(event())?.toISOString(), "2027-02-14T12:00:00.000Z");
  assert.equal(getEventDateKey(event()), "2027-02-14");
  assert.equal(getEventDate(event({ date: { month: "FEB", day: "14", year: 2027 } }))?.getUTCMonth(), 1);
  assert.equal(getEventDate(event({ date: { month: "Feb", day: "30", year: 2027 } })), null);
  assert.equal(
    getEventDate(event({ date: { month: "not-a-month", day: "14", year: 2027 } })),
    null
  );
});

test("groups dates into August-based school years", () => {
  assert.equal(getSchoolYear(event({ date: { month: "Jul", day: "31", year: 2026 } })), 2025);
  assert.equal(getSchoolYear(event({ date: { month: "Aug", day: "1", year: 2026 } })), 2026);
  assert.equal(getSchoolYear(event({ date: { month: "Aug", day: "31", year: 2026 } })), 2026);
  assert.equal(getSchoolYear(event({ date: { month: "Sep", day: "14", year: 2026 } })), 2026);
  assert.equal(getSchoolYear(event({ date: { month: "Jan", day: "14", year: 2027 } })), 2026);
  assert.equal(formatSchoolYear(2026), "2026-27");
});

test("treats events today and later as upcoming", () => {
  assert.equal(isUpcomingEvent(event(), "2027-02-13"), true);
  assert.equal(isUpcomingEvent(event(), "2027-02-14"), true);
  assert.equal(isUpcomingEvent(event(), "2027-02-15"), false);
  assert.equal(isUpcomingEvent(event({ date: null }), "2027-02-14"), false);
});

test("publishes only complete, dated, non-draft events", () => {
  const published = event();
  const draft = event({ id: "draft", status: "draft" });
  const incomplete = event({ id: "incomplete", title: "" });

  assert.deepEqual(getPublishedEvents([draft, incomplete, published]), [published]);
  assert.deepEqual(getPublishedEvents([event({ id: "../private" })]), []);
  assert.deepEqual(
    getPublishedEvents([event({ primaryImage: "https://tracker.example/event.jpg" })]),
    []
  );
});

test("selects the earliest future event regardless of data order", () => {
  const later = event({ id: "later", date: { month: "Mar", day: "20", year: 2027 } });
  const sooner = event({ id: "sooner", date: { month: "Mar", day: "10", year: 2027 } });
  const now = new Date(2027, 2, 1);

  assert.equal(getNextEvent([later, sooner], now)?.id, "sooner");
  assert.equal(getEventHref(sooner), "/events/sooner");
});

test("next-event selection changes at Indianapolis midnight, not UTC midnight", () => {
  const augustFirst = event({
    id: "august-first",
    date: { month: "Aug", day: "1", year: 2026 },
  });

  assert.equal(
    getNextEvent([augustFirst], new Date("2026-08-02T03:59:59Z")).id,
    "august-first"
  );
  assert.equal(
    getNextEvent([augustFirst], new Date("2026-08-02T04:00:00Z")).id,
    "coming-soon"
  );
});

test("links the coming-soon placeholder to the events page", () => {
  assert.equal(getEventHref({ id: "coming-soon" }), "/events");
});
