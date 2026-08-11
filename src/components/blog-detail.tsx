import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock3, PenLine } from "lucide-react";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import type { BlogPost } from "@/data/types";
import {
  formatBlogDate,
  getBlogHref,
  getReadingTime,
} from "@/lib/blogs";

interface BlogDetailProps {
  post: BlogPost;
  posts: BlogPost[];
}

export function BlogDetail({ post, posts }: BlogDetailProps) {
  const postIndex = posts.findIndex((item) => item.slug === post.slug);
  const newerPost = postIndex > 0 ? posts[postIndex - 1] : undefined;
  const olderPost = postIndex >= 0 ? posts[postIndex + 1] : undefined;

  return (
    <main id="main-content" tabIndex={-1}>
      <article>
        <header className="grain bg-ink text-paper">
          <nav
            aria-label="Breadcrumb"
            className="mx-auto max-w-7xl border-b border-white/10 px-6 py-3"
          >
            <ol className="flex flex-wrap items-center gap-2 text-xs text-paper/55">
              <li>
                <Link href="/" className="transition-colors hover:text-paper">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blogs" className="transition-colors hover:text-paper">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="max-w-56 truncate text-paper/85">
                {post.title}
              </li>
            </ol>
          </nav>

          <div className="mx-auto grid max-w-7xl lg:min-h-[39rem] lg:grid-cols-[0.9fr_1.1fr]">
            <div className="editorial-reveal flex flex-col justify-center px-6 py-14 sm:px-10 sm:py-16 lg:py-20">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="border border-primary/65 bg-primary/10 px-3 py-1.5 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-paper">
                  {post.category}
                </span>
                <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-paper/50">
                  {formatBlogDate(post)}
                </span>
              </div>
              <p className="eyebrow mb-4 text-primary">Science NHS journal</p>
              <h1 className="display max-w-3xl text-[clamp(2.65rem,5.5vw,5.25rem)] leading-[0.98] text-paper">
                {post.title}
              </h1>
              <p className="mt-7 max-w-xl text-[1.02rem] leading-7 text-paper/72 sm:text-lg">
                {post.excerpt}
              </p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-l-2 border-primary pl-5 text-sm text-paper/65">
                <span className="flex items-center gap-2">
                  <PenLine className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {post.author}
                </span>
                <span className="flex items-center gap-2">
                  <Clock3 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {getReadingTime(post)} min read
                </span>
              </div>
            </div>

            <figure className="relative min-h-[23rem] overflow-hidden border-t border-white/10 lg:min-h-full lg:border-l lg:border-t-0">
              <ImageWithSkeleton
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,oklch(.13_.012_25/.68)_100%)]"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-6 left-6 right-6 text-xs text-paper/70 sm:left-8 sm:right-8">
                {post.coverAlt}
              </figcaption>
            </figure>
          </div>
        </header>

        <div className="bg-paper py-16 lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-20">
            <div className="min-w-0">
              {post.body.map((block, index) => {
                if (block.type === "heading") {
                  return (
                    <h2
                      key={`${block.type}-${index}`}
                      className="display mb-5 mt-14 text-[2rem] leading-tight text-ink first:mt-0 sm:text-[2.4rem]"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === "paragraph") {
                  return (
                    <p
                      key={`${block.type}-${index}`}
                      className="mb-7 max-w-[68ch] text-[1.05rem] leading-8 text-ink/80"
                    >
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "list") {
                  return (
                    <ul
                      key={`${block.type}-${index}`}
                      className="my-9 max-w-[66ch] border-y border-border py-5"
                    >
                      {block.items.map((item) => (
                        <li
                          key={item}
                          className="grid grid-cols-[1rem_1fr] gap-3 py-2 text-[1.02rem] leading-7 text-ink/80"
                        >
                          <span className="mt-[0.65rem] h-1.5 w-1.5 bg-primary" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === "quote") {
                  return (
                    <blockquote
                      key={`${block.type}-${index}`}
                      className="my-12 border-l-4 border-primary bg-surface-soft px-6 py-7 sm:px-9"
                    >
                      <p className="font-serif text-[1.5rem] leading-snug text-ink sm:text-[1.8rem]">
                        “{block.text}”
                      </p>
                      {block.attribution ? (
                        <cite className="eyebrow mt-4 block text-[0.6rem] not-italic text-muted-foreground">
                          {block.attribution}
                        </cite>
                      ) : null}
                    </blockquote>
                  );
                }

                return (
                  <figure
                    key={`${block.type}-${index}`}
                    className="my-12 border-b border-border pb-4"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface-soft">
                      <ImageWithSkeleton
                        src={block.src}
                        alt={block.alt}
                        fill
                        quality={85}
                        sizes="(max-width: 1024px) calc(100vw - 3rem), 48rem"
                        className="object-cover"
                      />
                    </div>
                    {block.caption ? (
                      <figcaption className="mt-3 font-mono text-[0.68rem] leading-relaxed text-muted-foreground">
                        {block.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                );
              })}
            </div>

            <aside className="h-fit border-t-4 border-primary pt-5 lg:sticky lg:top-24">
              <p className="eyebrow mb-3 text-[0.6rem] text-primary">Article details</p>
              <dl className="divide-y divide-border border-y border-border text-sm">
                <div className="py-4">
                  <dt className="text-xs text-muted-foreground">Published</dt>
                  <dd className="mt-1 font-medium text-ink">{formatBlogDate(post)}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs text-muted-foreground">Written by</dt>
                  <dd className="mt-1 font-medium text-ink">{post.author}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs text-muted-foreground">Reading time</dt>
                  <dd className="mt-1 font-medium text-ink">
                    {getReadingTime(post)}{" "}
                    {getReadingTime(post) === 1 ? "minute" : "minutes"}
                  </dd>
                </div>
              </dl>
              <Link
                href="/blogs"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-ink"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All monthly posts
              </Link>
            </aside>
          </div>
        </div>
      </article>

      {(newerPost || olderPost) && (
        <nav aria-label="More blog posts" className="border-t border-border bg-surface-soft">
          <div className="mx-auto grid max-w-6xl sm:grid-cols-2">
            {newerPost ? (
              <Link
                href={getBlogHref(newerPost)}
                className="group border-b border-border px-6 py-8 transition-colors hover:bg-surface sm:border-b-0 sm:border-r"
              >
                <span className="eyebrow text-[0.6rem] text-muted-foreground">
                  Newer story
                </span>
                <span className="mt-2 flex items-center gap-2 font-serif text-lg text-ink">
                  <ArrowLeft
                    className="h-4 w-4 text-primary transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  {newerPost.title}
                </span>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
            {olderPost ? (
              <Link
                href={getBlogHref(olderPost)}
                className="group px-6 py-8 text-right transition-colors hover:bg-surface"
              >
                <span className="eyebrow text-[0.6rem] text-muted-foreground">
                  Older story
                </span>
                <span className="mt-2 flex items-center justify-end gap-2 font-serif text-lg text-ink">
                  {olderPost.title}
                  <ArrowRight
                    className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ) : null}
          </div>
        </nav>
      )}
    </main>
  );
}
