import assert from "node:assert/strict";
import test from "node:test";
import type { JournalEntry } from "../data/types.ts";
import {
  getJournalGradeBand,
  getJournalHref,
  getPublishedJournalEntries,
  isPublishedJournalEntry,
  toJournalSummary,
} from "./journal.ts";

function entry(overrides: Partial<JournalEntry> = {}): JournalEntry {
  return {
    slug: "backyard-soil-drainage",
    title: "Which Soil Drains Water Fastest?",
    status: "published",
    category: "Mini Investigations",
    publishedAt: "2026-08-01",
    author: { name: "Community Scientist", grade: 6 },
    excerpt: "A repeatable comparison of three soil samples.",
    question: "Which soil sample lets the most water pass through in one minute?",
    coverImage: "/photos/about-gallery/main.jpg",
    coverAlt: "Three labeled cups containing soil samples",
    materials: ["Three cups", "Three soil samples", "Water"],
    safetyNotes: ["Ask an adult before collecting soil near roads."],
    procedure: [
      {
        title: "Prepare the cups",
        description: "Add the same amount of soil to each cup.",
      },
      {
        title: "Add water",
        description: "Pour the same amount of water into every cup.",
      },
    ],
    evidence: [
      { type: "paragraph", text: "The sandy sample drained the most water." },
    ],
    results: ["The sandy sample drained 42 milliliters in one minute."],
    limitations: ["Only one sample of each soil type was tested."],
    improvements: ["Repeat each test three times."],
    recreationNotes:
      "Keep the cup size, soil amount, water amount, and timing the same.",
    sources: [],
    featured: false,
    ...overrides,
  };
}

test("publishes only complete, reproducible entries for grades 3 through 8", () => {
  assert.equal(isPublishedJournalEntry(entry()), true);
  assert.equal(isPublishedJournalEntry(entry({ status: "draft" })), false);
  assert.equal(
    isPublishedJournalEntry(entry({ author: { name: "A", grade: 2 } })),
    false
  );
  assert.equal(isPublishedJournalEntry(entry({ procedure: [] })), false);
  assert.equal(isPublishedJournalEntry(entry({ limitations: [] })), false);
  assert.equal(isPublishedJournalEntry(entry({ publishedAt: "2026-02-30" })), false);
  assert.equal(
    isPublishedJournalEntry(
      entry({ sources: [{ label: "Unsafe", url: "javascript:alert(1)" }] })
    ),
    false
  );
});

test("sorts published entries newest first and hides incomplete records", () => {
  const older = entry({ slug: "older", publishedAt: "2026-07-01" });
  const newer = entry({ slug: "newer", publishedAt: "2026-08-01" });
  const incomplete = entry({ slug: "incomplete", evidence: [] });

  assert.deepEqual(getPublishedJournalEntries([older, incomplete, newer]), [
    newer,
    older,
  ]);
});

test("builds stable Journal links and grade bands", () => {
  assert.equal(getJournalHref(entry()), "/journal/backyard-soil-drainage");
  assert.equal(
    getJournalGradeBand(entry({ author: { name: "A", grade: 5 } })),
    "Grades 3–5"
  );
  assert.equal(getJournalGradeBand(entry()), "Grades 6–8");
});

test("Journal summaries omit evidence and procedure from client payloads", () => {
  const summary = toJournalSummary(entry());
  assert.equal(summary.readingTime >= 1, true);
  assert.equal("evidence" in summary, false);
  assert.equal("procedure" in summary, false);
});
