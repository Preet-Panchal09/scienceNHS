"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock3, PenLine } from "lucide-react";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import type { BlogSummary } from "@/data/types";
import {
  formatBlogDate,
  formatBlogMonth,
  formatBlogSchoolYear,
  getBlogHref,
  getBlogMonthKey,
  getBlogSchoolYear,
} from "@/lib/blogs";
import { formatDateOnly, getDateOnlyParts } from "@/lib/dates";

function BlogCard({ post, eager = false }: { post: BlogSummary; eager?: boolean }) {
  const date = getDateOnlyParts(post.publishedAt);

  return (
    <Link
      href={getBlogHref(post)}
      className="group grid overflow-hidden border border-border bg-surface transition-[border-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-primary/45 sm:grid-cols-[9rem_1fr] lg:flex lg:flex-col"
    >
      <div className="relative min-h-36 overflow-hidden border-b border-border bg-surface-soft">
        <ImageWithSkeleton
          src={post.coverImage}
          alt={post.coverAlt}
          fill
          quality={85}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "low"}
          sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) 9rem, (max-width: 1280px) calc(33vw - 2.5rem), 24rem"
          className="object-cover group-hover:scale-[1.025]"
        />
      </div>

      <article className="flex flex-1 flex-col px-5 py-5">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <p className="font-serif text-[2.2rem] leading-none text-ink">
              {String(date?.day ?? "").padStart(2, "0")}
            </p>
            <p className="eyebrow mt-0.5 text-[0.6rem] text-muted-foreground">
              {formatDateOnly(post.publishedAt, {
                month: "short",
              })}{" "}
              {date?.year}
            </p>
          </div>
          <span className="shrink-0 border border-primary/20 bg-primary/5 px-2.5 py-1 font-mono text-[0.6rem] font-medium text-primary">
            {post.category}
          </span>
        </div>

        <h3 className="mb-2 font-serif text-[1.12rem] leading-snug text-ink">
          {post.title}
        </h3>
        <p className="mb-4 flex-1 text-xs leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>

        <div className="flex flex-col gap-1.5 border-t border-border pt-4">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <PenLine className="h-3 w-3 shrink-0" aria-hidden="true" />
            {post.author}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock3 className="h-3 w-3 shrink-0" aria-hidden="true" />
            {post.readingTime} min read · {formatBlogDate(post)}
          </span>
        </div>

        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
          Read article
          <ArrowRight
            className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </article>
    </Link>
  );
}

export default function BlogsClient({ posts }: { posts: BlogSummary[] }) {
  const archive = useMemo(() => {
    const grouped = new Map<number, BlogSummary[]>();

    for (const post of posts) {
      const schoolYear = getBlogSchoolYear(post);
      if (schoolYear === null) continue;
      grouped.set(schoolYear, [...(grouped.get(schoolYear) ?? []), post]);
    }

    const schoolYears = [...grouped.keys()].toSorted((a, b) => b - a);
    return { grouped, schoolYears };
  }, [posts]);

  const [activeYear, setActiveYear] = useState(
    () => archive.schoolYears[0] ?? 0
  );
  const selectedYear = archive.schoolYears.includes(activeYear)
    ? activeYear
    : (archive.schoolYears[0] ?? 0);
  const activePosts = archive.grouped.get(selectedYear) ?? [];
  const monthlyPosts = new Map<string, BlogSummary[]>();

  for (const post of activePosts) {
    const key = getBlogMonthKey(post);
    monthlyPosts.set(key, [...(monthlyPosts.get(key) ?? []), post]);
  }

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="editorial-reveal relative overflow-hidden border-b border-border bg-paper py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 hidden h-24 w-[38%] border-l border-t border-primary/30 lg:block"
        />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4 text-primary">From the chapter</p>
            <h1 className="display mb-4 text-[2.5rem] leading-[1.02] text-ink sm:text-[3.4rem] lg:text-[4.5rem]">
              Monthly Blog
            </h1>
            <p className="max-w-lg leading-relaxed text-muted-foreground">
              Chapter updates, member reflections, and closer looks at the science
              behind our service.
            </p>
          </div>
          <p className="hidden border-l border-primary pl-6 text-sm leading-relaxed text-muted-foreground lg:block">
            A growing field journal of what we are learning, building, and sharing
            with the Center Grove community.
          </p>
        </div>
      </section>

      {archive.schoolYears.length ? (
        <>
          <section
            className="border-b border-border bg-surface py-5"
            aria-label="Filter blog posts by school year"
          >
            <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-6">
              {archive.schoolYears.map((schoolYear) => (
                <button
                  key={schoolYear}
                  type="button"
                  onClick={() => setActiveYear(schoolYear)}
                  aria-pressed={selectedYear === schoolYear}
                  className={
                    selectedYear === schoolYear
                      ? "rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground"
                      : "rounded-md border border-border px-4 py-2 text-sm transition-colors hover:bg-muted"
                  }
                >
                  {formatBlogSchoolYear(schoolYear)}
                </button>
              ))}
            </div>
          </section>

          <div className="bg-surface-soft py-16 lg:py-24">
            {[...monthlyPosts.entries()].map(([month, monthPosts], monthIndex) => (
              <section
                key={month}
                className="section-reveal mx-auto mb-16 max-w-7xl px-6 last:mb-0"
                aria-labelledby={`month-${month}`}
              >
                <div className="mb-7 flex items-end justify-between gap-6 border-b border-ink pb-4">
                  <h2
                    id={`month-${month}`}
                    className="display text-[2rem] text-ink sm:text-[2.35rem]"
                  >
                    {formatBlogMonth(monthPosts[0])}
                  </h2>
                  <p className="eyebrow pb-1 text-[0.6rem] text-muted-foreground">
                    {monthPosts.length}{" "}
                    {monthPosts.length === 1 ? "story" : "stories"}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {monthPosts.map((post, postIndex) => (
                    <BlogCard
                      key={post.slug}
                      post={post}
                      eager={monthIndex === 0 && postIndex === 0}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </>
      ) : (
        <p className="mx-auto max-w-7xl px-6 py-20 text-sm text-muted-foreground">
          The first monthly story is being prepared. Check back soon.
        </p>
      )}
    </main>
  );
}
