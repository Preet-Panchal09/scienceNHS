import assert from "node:assert/strict";
import test from "node:test";
import type { Showcase } from "../data/types.ts";
import { getVisibleShowcases } from "./showcases.ts";

function showcase(overrides: Partial<Showcase> = {}): Showcase {
  return {
    id: "real-member",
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
