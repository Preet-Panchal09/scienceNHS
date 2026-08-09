import assert from "node:assert/strict";
import test from "node:test";
import type { BlogPost } from "../data/types.ts";
import {
  getBlogDate,
  getPublishedBlogs,
  toBlogSummary,
} from "./blogs.ts";

function post(overrides: Partial<BlogPost> = {}): BlogPost {
  return {
    slug: "chapter-notes",
    title: "Chapter Notes",
    status: "published",
    category: "Chapter News",
    publishedAt: "2026-08-01",
    author: "Science NHS",
    excerpt: "A month of science and service.",
    coverImage: "/photos/about-gallery/main.jpg",
    coverAlt: "Students sharing a science activity",
    body: [{ type: "paragraph", text: "A complete story for the chapter." }],
    ...overrides,
  };
}

test("rejects impossible publication dates and unsafe public paths", () => {
  assert.equal(getBlogDate(post({ publishedAt: "2026-02-30" })), null);
  assert.deepEqual(getPublishedBlogs([post({ slug: "../admin" })]), []);
  assert.deepEqual(
    getPublishedBlogs([post({ coverImage: "https://tracker.example/image.jpg" })]),
    []
  );
});

test("blog summaries omit article bodies from client payloads", () => {
  const summary = toBlogSummary(post());
  assert.equal(summary.slug, "chapter-notes");
  assert.equal(summary.readingTime, 1);
  assert.equal("body" in summary, false);
});
