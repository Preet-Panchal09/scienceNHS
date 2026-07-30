import type { BlogPost } from "@/data/blogs";

export function getBlogDate(post: Pick<BlogPost, "publishedAt">): Date | null {
  const date = new Date(`${post.publishedAt}T12:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function isPublishedBlog(post: BlogPost): boolean {
  return (
    post.status === "published" &&
    Boolean(
      post.slug.trim() &&
        post.title.trim() &&
        post.author.trim() &&
        post.excerpt.trim() &&
        post.coverImage.trim() &&
        post.coverAlt.trim() &&
        post.body.length
    ) &&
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

  return date.getMonth() >= 7 ? date.getFullYear() : date.getFullYear() - 1;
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
