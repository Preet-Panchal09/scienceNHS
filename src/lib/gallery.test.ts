import assert from "node:assert/strict";
import test from "node:test";
import { getGalleryImageAlt } from "./gallery.ts";

test("prefers an editorial gallery caption for image alt text", () => {
  assert.equal(
    getGalleryImageAlt({
      label: "Elementary science night",
      sublabel: "Community outreach",
      caption: "Members guide elementary students through a color-mixing activity.",
    }),
    "Elementary science night: Members guide elementary students through a color-mixing activity."
  );
});

test("uses an explicit image description when the editor supplies one", () => {
  assert.equal(
    getGalleryImageAlt({
      alt: "Two members demonstrate a color-mixing experiment to three students.",
      label: "Elementary science night",
      sublabel: "Community outreach",
      caption: "Members hosted activity stations throughout the evening.",
    }),
    "Two members demonstrate a color-mixing experiment to three students."
  );
});

test("falls back to label and sublabel without repeating duplicate text", () => {
  assert.equal(
    getGalleryImageAlt({
      label: "Speaker panel",
      sublabel: "Science in the real world",
    }),
    "Speaker panel: Science in the real world"
  );
  assert.equal(
    getGalleryImageAlt({ label: "Earth Day", sublabel: " earth day " }),
    "Earth Day"
  );
});
