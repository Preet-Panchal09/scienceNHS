import assert from "node:assert/strict";
import test from "node:test";
import type { JournalEntry } from "../data/types.ts";
import {
  getJournalAssetDirectory,
  getJournalHref,
  getPublishedJournalEntries,
  isPublishedJournalEntry,
  toJournalSummary,
} from "./journal.ts";

const title = "Soil Drainage Comparison";
const assetDirectory = "/journals/Soil%20Drainage%20Comparison";

function entry(overrides: Partial<JournalEntry> = {}): JournalEntry {
  return {
    slug: "which-soil-drains-water-fastest",
    status: "published",
    title,
    publishedAt: "2026-08-01",
    coverImageHref: `${assetDirectory}/main.jpg`,
    shortSummary:
      "A repeatable comparison reveals how quickly three soil samples drain.",
    longSummary:
      "Three soil samples were placed in matching cups. Each sample received the same amount of water. The sandy soil drained fastest during the timed trial. Repeating the procedure would make the comparison more reliable.",
    pdfHref: `${assetDirectory}/info.pdf`,
    category: "Mini Investigations",
    ...overrides,
  };
}

test("publishes only complete journal cards with the required summaries and assets", () => {
  assert.equal(isPublishedJournalEntry(entry()), true);
  assert.equal(isPublishedJournalEntry(entry({ status: "draft" })), false);
  assert.equal(
    isPublishedJournalEntry(entry({ publishedAt: "2026-02-30" })),
    false
  );
  assert.equal(
    isPublishedJournalEntry(
      entry({ shortSummary: "One sentence. A second sentence. A third sentence." })
    ),
    false
  );
  assert.equal(
    isPublishedJournalEntry(
      entry({ longSummary: "Only one sentence is not enough." })
    ),
    false
  );
  assert.equal(
    isPublishedJournalEntry(entry({ coverImageHref: "/photos/main.jpg" })),
    false
  );
  assert.equal(
    isPublishedJournalEntry(entry({ title: "Which Soil Drains Fastest?" })),
    false
  );
  assert.equal(
    isPublishedJournalEntry(entry({ pdfHref: `${assetDirectory}/journal.pdf` })),
    false
  );
});

test("sorts published entries newest first and hides incomplete records", () => {
  const older = entry({ slug: "older", publishedAt: "2026-07-01" });
  const newer = entry({ slug: "newer", publishedAt: "2026-08-01" });
  const incomplete = entry({ slug: "incomplete", longSummary: "Too short." });

  assert.deepEqual(getPublishedJournalEntries([older, incomplete, newer]), [
    newer,
    older,
  ]);
});

test("builds stable journal links and exact-title asset directories", () => {
  assert.equal(
    getJournalHref(entry()),
    "/journal/which-soil-drains-water-fastest"
  );
  assert.equal(getJournalAssetDirectory(title), assetDirectory);
});

test("journal summaries omit only the private publishing status", () => {
  const summary = toJournalSummary(entry());
  assert.equal("status" in summary, false);
  assert.equal(summary.longSummary.includes("sandy soil"), true);
  assert.equal(summary.pdfHref.endsWith("/info.pdf"), true);
});
