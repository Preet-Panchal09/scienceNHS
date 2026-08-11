import assert from "node:assert/strict";
import test from "node:test";
import type { Showcase } from "../data/types.ts";
import {
  getRecentShowcases,
  getShowcaseDate,
  getVisibleShowcases,
} from "./showcases.ts";

function showcase(overrides: Partial<Showcase> = {}): Showcase {
  return {
    id: "real-member",
    status: "published",
    publishedAt: "2026-08-01",
    name: "Riley Chen",
    group: "Student",
    classYear: "Class of 2027",
    focus: "Environmental science",
    currentPath: "Science NHS member",
    quote: "Science gives us better questions to ask.",
    contribution: "Leads chapter service projects.",
    photo: "/photos/showcases/riley-chen.jpg",
    ...overrides,
  };
}

test("placeholder profiles are not shown as spotlights", () => {
  const placeholder = showcase({
    id: "aisha-patel",
    photo: "/photos/showcases/aisha-patel.svg",
  });

  assert.deepEqual(getVisibleShowcases([placeholder]), []);
});

test("an added spotlight replaces the empty state", () => {
  const realSpotlight = showcase();

  assert.deepEqual(getVisibleShowcases([realSpotlight]), [realSpotlight]);
});

test("draft spotlights remain hidden even if they contain complete content", () => {
  const draft = showcase({ status: "draft" });

  assert.deepEqual(getVisibleShowcases([draft]), []);
  assert.deepEqual(getRecentShowcases([draft]), []);
});

test("spotlight publication dates must be real calendar dates", () => {
  assert.equal(getShowcaseDate(showcase())?.toISOString(), "2026-08-01T12:00:00.000Z");
  assert.equal(getShowcaseDate(showcase({ publishedAt: "2026-02-30" })), null);
});

test("recent spotlights are selected newest first and placeholders are excluded", () => {
  const newest = showcase({ id: "newest", publishedAt: "2026-08-03" });
  const second = showcase({ id: "second", publishedAt: "2026-08-02" });
  const older = showcase({ id: "older", publishedAt: "2026-07-15" });
  const placeholder = showcase({
    id: "aisha-patel",
    publishedAt: "2026-08-04",
    photo: "/photos/showcases/aisha-patel.svg",
  });

  assert.deepEqual(
    getRecentShowcases([older, placeholder, newest, second]).map((item) => item.id),
    ["newest", "second"]
  );
});
