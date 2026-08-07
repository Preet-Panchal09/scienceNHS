"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock3,
  FlaskConical,
  LineChart,
  MessageSquareQuote,
  Search,
} from "lucide-react";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import { JournalSubmissionCta } from "@/components/journal-submission-cta";
import { journalCategories } from "@/data/journal";
import type { JournalCategory, JournalEntry } from "@/data/types";
import {
  formatJournalDate,
  getJournalGradeBand,
  getJournalHref,
  getJournalReadingTime,
} from "@/lib/journal";

type GradeFilter = "All grades" | "Grades 3–5" | "Grades 6–8";

const categoryDetails: Record<
  JournalCategory,
  { description: string; prompt: string; icon: typeof FlaskConical }
> = {
  "Mini Investigations": {
    description: "Ask a testable question, collect data, and explain what changed.",
    prompt: "Which material keeps ice cold the longest?",
    icon: FlaskConical,
  },
  "Science Explained": {
    description: "Make an interesting idea understandable and show how to verify it.",
    prompt: "What keeps us from seeing many stars in Greenwood?",
    icon: BookOpen,
  },
  "Visual Sciences": {
    description: "Use a graph, drawing, or infographic to reveal a scientific pattern.",
    prompt: "Map how the length of daylight changes across one month.",
    icon: LineChart,
  },
  "Opinions & Reflections": {
    description: "Build a thoughtful position from evidence and consider another view.",
    prompt: "Is artificial intelligence good for science?",
    icon: MessageSquareQuote,
  },
};

function JournalCard({ entry, eager = false }: { entry: JournalEntry; eager?: boolean }) {
  return (
    <Link
      href={getJournalHref(entry)}
      className="group grid overflow-hidden border border-border bg-surface transition-[border-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-primary/55 sm:grid-cols-[10rem_1fr] lg:flex lg:flex-col"
    >
      <div className="relative min-h-44 overflow-hidden border-b border-border bg-surface-soft sm:border-b-0 sm:border-r lg:aspect-[4/3] lg:min-h-0 lg:border-b lg:border-r-0">
        <ImageWithSkeleton
          src={entry.coverImage}
          alt={entry.coverAlt}
          fill
          quality={60}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "low"}
          sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) 10rem, 33vw"
          className="object-cover group-hover:scale-[1.025]"
        />
        <span className="absolute left-3 top-3 border border-paper/30 bg-ink/90 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-paper">
          Grade {entry.author.grade}
        </span>
      </div>
      <article className="flex flex-1 flex-col p-5">
        <p className="eyebrow mb-4 text-[0.58rem] text-primary">{entry.category}</p>
        <h3 className="font-serif text-xl leading-snug text-ink">{entry.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
          {entry.excerpt}
        </p>
        <div className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">
          <p className="font-medium text-ink">By {entry.author.name}</p>
          <p className="mt-1 flex items-center gap-1.5">
            <Clock3 className="h-3 w-3" aria-hidden="true" />
            {getJournalReadingTime(entry)} min · {formatJournalDate(entry)}
          </p>
        </div>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          Recreate this work
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </article>
    </Link>
  );
}

export default function JournalClient({
  entries,
  submissionUrl,
}: {
  entries: JournalEntry[];
  submissionUrl: string;
}) {
  const [category, setCategory] = useState<"All" | JournalCategory>("All");
  const [gradeBand, setGradeBand] = useState<GradeFilter>("All grades");
  const [query, setQuery] = useState("");

  const featuredEntry = entries.find((entry) => entry.featured) ?? entries[0];
  const filteredEntries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesCategory = category === "All" || entry.category === category;
      const matchesGrade =
        gradeBand === "All grades" || getJournalGradeBand(entry) === gradeBand;
      const searchable = `${entry.title} ${entry.question} ${entry.excerpt} ${entry.author.name}`.toLowerCase();
      return matchesCategory && matchesGrade && searchable.includes(normalizedQuery);
    });
  }, [category, entries, gradeBand, query]);

  return (
    <main>
      <section className="grain relative overflow-hidden border-b border-border bg-paper">
        <div className="mx-auto grid min-h-[36rem] max-w-7xl lg:grid-cols-[1.15fr_0.85fr]">
          <div className="editorial-reveal flex flex-col justify-center px-6 py-16 sm:px-10 lg:py-24">
            <p className="eyebrow mb-5 text-primary">Science NHS Journal · Grades 3–8</p>
            <h1 className="display max-w-4xl text-[clamp(3.2rem,7vw,6.8rem)] leading-[0.9] text-ink">
              Explore.<br />Discover.<br />Explain.
            </h1>
            <p className="mt-8 max-w-xl text-[1.05rem] leading-8 text-muted-foreground">
              A community field journal for investigations, explanations, and
              scientific ideas that another curious student can try for themselves.
            </p>
            <a href="#journal-entries" className="action-primary mt-8 w-fit">
              Explore the Journal
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="relative border-t border-border bg-ink px-6 py-12 text-paper sm:px-10 lg:border-l lg:border-t-0 lg:py-20">
            <div aria-hidden="true" className="absolute inset-y-0 left-[2.75rem] w-px bg-primary/45" />
            <div className="relative ml-8 border-y border-paper/15 py-8">
              <p className="eyebrow mb-8 text-primary">A repeatable record</p>
              {[
                ["01", "Question", "Start with something you can investigate or verify."],
                ["02", "Evidence", "Show the observations, data, or sources behind the finding."],
                ["03", "Recreate", "Leave clear steps so another student can try it too."],
              ].map(([number, label, description]) => (
                <div
                  key={number}
                  className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-paper/15 py-6 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <span className="font-mono text-xs text-primary">{number}</span>
                  <div>
                    <p className="font-serif text-xl text-paper">{label}</p>
                    <p className="mt-1 text-sm leading-6 text-paper/55">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {featuredEntry ? (
        <section className="border-b border-border bg-surface py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-7 flex items-end justify-between border-b border-ink pb-4">
              <div>
                <p className="eyebrow mb-2 text-primary">Featured field note</p>
                <h2 className="display text-3xl text-ink sm:text-4xl">Start here</h2>
              </div>
              <span className="hidden font-mono text-xs text-muted-foreground sm:block">
                Community science · Entry 001
              </span>
            </div>
            <Link
              href={getJournalHref(featuredEntry)}
              className="group grid border border-border bg-paper lg:grid-cols-[1.15fr_0.85fr]"
            >
              <div className="relative min-h-[22rem] overflow-hidden bg-surface-soft lg:min-h-[31rem]">
                <ImageWithSkeleton
                  src={featuredEntry.coverImage}
                  alt={featuredEntry.coverAlt}
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover group-hover:scale-[1.015]"
                />
              </div>
              <article className="flex flex-col justify-center border-t border-border p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
                <p className="eyebrow text-primary">{featuredEntry.category}</p>
                <h3 className="display mt-5 text-[clamp(2.25rem,4vw,4rem)] leading-[1.02] text-ink">
                  {featuredEntry.title}
                </h3>
                <p className="mt-5 text-base leading-7 text-muted-foreground">
                  {featuredEntry.excerpt}
                </p>
                <p className="mt-8 border-l-2 border-primary pl-4 text-sm text-ink">
                  By {featuredEntry.author.name} · Grade {featuredEntry.author.grade}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Follow the investigation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </article>
            </Link>
          </div>
        </section>
      ) : null}

      <section className="border-b border-border bg-surface-soft py-16 lg:py-24" aria-labelledby="ways-to-contribute">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
            <div>
              <p className="eyebrow mb-4 text-primary">Four ways in</p>
              <h2 id="ways-to-contribute" className="display text-4xl text-ink sm:text-5xl">
                Science starts with noticing.
              </h2>
              <p className="mt-5 max-w-md leading-7 text-muted-foreground">
                You do not need a laboratory or a brand-new discovery. You need
                a clear question, honest evidence, and enough detail for someone
                else to follow your thinking.
              </p>
            </div>
            <div className="border-t border-ink">
              {journalCategories.map((item, index) => {
                const details = categoryDetails[item];
                const Icon = details.icon;
                return (
                  <article
                    key={item}
                    className="grid gap-4 border-b border-border py-6 sm:grid-cols-[2.5rem_0.7fr_1.3fr] sm:items-start"
                  >
                    <Icon className="mt-1 h-5 w-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[0.62rem] text-muted-foreground">0{index + 1}</p>
                      <h3 className="mt-1 font-serif text-xl text-ink">{item}</h3>
                    </div>
                    <div>
                      <p className="text-sm leading-6 text-muted-foreground">{details.description}</p>
                      <p className="mt-2 text-sm font-medium text-ink">Try: “{details.prompt}”</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="journal-entries" className="bg-paper py-16 lg:py-24" aria-labelledby="journal-heading">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-9 border-b border-ink pb-5">
            <p className="eyebrow mb-3 text-primary">Community entries</p>
            <h2 id="journal-heading" className="display text-4xl text-ink sm:text-5xl">
              The Journal
            </h2>
          </div>

          <div className="mb-10 grid gap-5 border-b border-border pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <label className="block max-w-md">
              <span className="eyebrow mb-2 block text-[0.58rem] text-muted-foreground">Search a question or topic</span>
              <span className="flex h-11 items-center gap-3 border border-border bg-surface px-3 focus-within:border-primary">
                <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Water, stars, soil, AI…"
                  className="h-full min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted-foreground/70"
                />
              </span>
            </label>
            <div className="flex flex-wrap gap-2" aria-label="Filter by grade band">
              {(["All grades", "Grades 3–5", "Grades 6–8"] as const).map((band) => (
                <button
                  key={band}
                  type="button"
                  onClick={() => setGradeBand(band)}
                  aria-pressed={gradeBand === band}
                  className={
                    gradeBand === band
                      ? "border border-primary bg-primary px-3.5 py-2 text-xs font-semibold text-white"
                      : "border border-border bg-surface px-3.5 py-2 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  }
                >
                  {band}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8 flex flex-wrap gap-x-5 gap-y-2" aria-label="Filter by Journal category">
            {(["All", ...journalCategories] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={
                  category === item
                    ? "animated-underline py-1 text-sm font-semibold text-primary after:scale-x-100"
                    : "animated-underline py-1 text-sm text-muted-foreground hover:text-ink"
                }
              >
                {item}
              </button>
            ))}
          </div>

          {filteredEntries.length ? (
            <div className="grid gap-5 lg:grid-cols-3">
              {filteredEntries.map((entry, index) => (
                <JournalCard key={entry.slug} entry={entry} eager={!featuredEntry && index === 0} />
              ))}
            </div>
          ) : (
            <div className="grid border border-border bg-surface lg:grid-cols-[0.75fr_1.25fr]">
              <div className="border-b border-border bg-ink p-8 text-paper lg:border-b-0 lg:border-r lg:p-10">
                <p className="eyebrow text-primary">The first page is open</p>
                <h3 className="display mt-5 text-4xl leading-tight text-paper">A finding can start small.</h3>
                <p className="mt-5 text-sm leading-6 text-paper/65">
                  The first community entries are being reviewed. In the meantime,
                  choose a question, keep careful notes, and make your method repeatable.
                </p>
              </div>
              <div className="p-8 lg:p-10">
                <p className="eyebrow mb-5 text-muted-foreground">Questions worth testing</p>
                <ol className="divide-y divide-border border-y border-border">
                  {[
                    "Does the color of a surface change how quickly ice melts?",
                    "How much does outdoor light reduce the number of stars we can see?",
                    "Which kind of reusable bag lasts through the most trips?",
                    "How does leaf color change from week to week in the fall?",
                  ].map((prompt, index) => (
                    <li key={prompt} className="grid grid-cols-[2rem_1fr] gap-3 py-4 text-sm leading-6 text-ink">
                      <span className="font-mono text-xs text-primary">0{index + 1}</span>
                      {prompt}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </section>

      <JournalSubmissionCta submissionUrl={submissionUrl} />
    </main>
  );
}
