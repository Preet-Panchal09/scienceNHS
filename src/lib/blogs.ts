import type { BlogPost, BlogSummary } from "@/data/types";
import {
  isLocalImagePath,
  isSafeRouteSegment,
} from "./content-validation.ts";
import { parseDateOnly } from "./dates.ts";

export function getBlogDate(post: Pick<BlogPost, "publishedAt">): Date | null {
  return parseDateOnly(post.publishedAt);
}

function hasValidBody(post: Pick<BlogPost, "body">): boolean {
  return (
    post.body.length > 0 &&
    post.body.every((block) => {
      if (block.type === "list") {
        return (
          block.items.length > 0 &&
          block.items.every((item) => Boolean(item.trim()))
        );
      }
      if (block.type === "image") {
        return (
          isLocalImagePath(block.src) &&
          Boolean(block.alt.trim())
        );
      }
      return Boolean(block.text.trim());
    })
  );
}

export function isPublishedBlog(post: BlogPost): boolean {
  return (
    post.status === "published" &&
    isSafeRouteSegment(post.slug) &&
    isLocalImagePath(post.coverImage) &&
    Boolean(
      post.slug.trim() &&
        post.title.trim() &&
        post.author.trim() &&
        post.excerpt.trim() &&
        post.coverImage.trim() &&
        post.coverAlt.trim()
    ) &&
    hasValidBody(post) &&
    getBlogDate(post) !== null
  );
}

export function getPublishedBlogs(posts: readonly BlogPost[]): BlogPost[] {
  return posts
    .filter(isPublishedBlog)
    .toSorted(
      (a, b) =>
        (getBlogDate(b)?.getTime() ?? 0) - (getBlogDate(a)?.getTime() ?? 0)
    );
}

export function getBlogHref(post: Pick<BlogPost, "slug">): `/blogs/${string}` {
  return `/blogs/${post.slug}`;
}

export function formatBlogDate(post: Pick<BlogPost, "publishedAt">): string {
  const date = getBlogDate(post);
  if (!date) return "";

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function getBlogMonthKey(post: Pick<BlogPost, "publishedAt">): string {
  return post.publishedAt.slice(0, 7);
}

export function getBlogSchoolYear(
  post: Pick<BlogPost, "publishedAt">
): number | null {
  const date = getBlogDate(post);
  if (!date) return null;

  return date.getUTCMonth() >= 7
    ? date.getUTCFullYear()
    : date.getUTCFullYear() - 1;
}

export function formatBlogSchoolYear(startYear: number): string {
  return `${startYear}-${String(startYear + 1).slice(-2)}`;
}

export function formatBlogMonth(post: Pick<BlogPost, "publishedAt">): string {
  const date = getBlogDate(post);
  if (!date) return "";

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function getReadingTime(post: Pick<BlogPost, "body">): number {
  const wordCount = post.body.reduce((total, block) => {
    if (block.type === "list") {
      return total + block.items.join(" ").trim().split(/\s+/).length;
    }

    if (block.type === "image") return total;
    return total + block.text.trim().split(/\s+/).length;
  }, 0);

  return Math.max(1, Math.ceil(wordCount / 220));
}

export function toBlogSummary(post: BlogPost): BlogSummary {
  const {
    slug,
    title,
    category,
    publishedAt,
    author,
    excerpt,
    coverImage,
    coverAlt,
  } = post;

  return {
    slug,
    title,
    category,
    publishedAt,
    author,
    excerpt,
    coverImage,
    coverAlt,
    readingTime: getReadingTime(post),
  };
}
