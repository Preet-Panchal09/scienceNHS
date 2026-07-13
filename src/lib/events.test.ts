import assert from "node:assert/strict";
import test from "node:test";
import type { Event } from "../data/types.ts";
import {
  formatSchoolYear,
  getEventDate,
  getEventHref,
  getNextEvent,
  getPublishedEvents,
  getSchoolYear,
} from "./events.ts";

function event(overrides: Partial<Event> = {}): Event {
  return {
    id: "science-night",
    day: "14",
    month: "Feb",
    year: 2027,
    name: "Science Night",
    type: "Outreach",
    description: "Hands-on science outreach.",
    location: "School Gym",
    address: "123 School Road",
    time: "5:00 PM",
    image: "/photos/events/science-night/main.jpg",
    featured: false,
    ...overrides,
  };
}

test("parses supported month names and rejects impossible dates", () => {
  assert.equal(getEventDate(event())?.getMonth(), 1);
  assert.equal(getEventDate(event({ month: "FEB" }))?.getMonth(), 1);
  assert.equal(getEventDate(event({ day: "30" })), null);
  assert.equal(getEventDate(event({ month: "not-a-month" })), null);
});

test("groups dates into September-based school years", () => {
  assert.equal(getSchoolYear(event({ month: "Sep", year: 2026 })), 2026);
  assert.equal(getSchoolYear(event({ month: "Jan", year: 2027 })), 2026);
  assert.equal(formatSchoolYear(2026), "2026-27");
});

test("publishes only complete, dated, non-draft events", () => {
  const published = event();
  const draft = event({ id: "draft", draft: true });
  const incomplete = event({ id: "incomplete", name: "" });

  assert.deepEqual(getPublishedEvents([draft, incomplete, published]), [published]);
});

test("selects the earliest future event regardless of data order", () => {
  const later = event({ id: "later", day: "20", month: "Mar" });
  const sooner = event({ id: "sooner", day: "10", month: "Mar" });
  const now = new Date(2027, 2, 1);

  assert.equal(getNextEvent([later, sooner], now)?.id, "sooner");
  assert.equal(getEventHref(sooner), "/events/sooner");
});
