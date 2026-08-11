"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Download,
  FlaskConical,
  LineChart,
  MessageSquareQuote,
  Search,
  X,
} from "lucide-react";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import { JournalSubmissionCta } from "@/components/journal-submission-cta";
import { journalCategories } from "@/data/journal";
import type { JournalCategory, JournalSummary } from "@/data/types";
import { formatJournalDate } from "@/lib/journal";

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

function JournalCard({
  entry,
  eager = false,
  onOpen,
}: {
  entry: JournalSummary;
  eager?: boolean;
  onOpen: (entry: JournalSummary) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(entry)}
      aria-haspopup="dialog"
      className="group grid w-full cursor-pointer overflow-hidden border border-border bg-surface text-left transition-[border-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-primary/45 sm:grid-cols-[9rem_1fr] lg:flex lg:flex-col"
    >
      <div className="relative min-h-40 overflow-hidden border-b border-border bg-surface-soft sm:border-b-0 sm:border-r lg:aspect-[4/3] lg:min-h-0 lg:border-b lg:border-r-0">
        <ImageWithSkeleton
          src={entry.coverImageHref}
          alt={`Cover of ${entry.title}`}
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
              {formatJournalDate(entry, { day: "numeric" })}
            </p>
            <p className="eyebrow mt-0.5 text-[0.6rem] text-muted-foreground">
              {formatJournalDate(entry, { month: "short", year: "numeric" })}
            </p>
          </div>
          <span className="max-w-[10rem] border border-primary/25 bg-primary/5 px-2.5 py-1 text-right font-mono text-[0.58rem] font-medium leading-4 text-primary">
            {entry.category}
          </span>
        </div>

        <h3 className="font-serif text-[1.08rem] leading-snug text-ink">{entry.title}</h3>
        <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
          {entry.shortSummary}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-border pt-4 text-xs font-semibold text-primary">
          Read journal
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </article>
    </button>
  );
}

function JournalLightbox({
  entry,
  onDismiss,
}: {
  entry: JournalSummary;
  onDismiss: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onDismiss}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close();
      }}
      aria-labelledby={`journal-lightbox-title-${entry.slug}`}
      className="journal-lightbox m-auto max-h-[94dvh] w-[min(72rem,calc(100%_-_1.5rem))] max-w-none overflow-hidden bg-transparent p-0 text-ink backdrop:bg-ink/80 backdrop:backdrop-blur-[2px]"
    >
      <article className="relative grid max-h-[94dvh] overflow-y-auto border border-paper/20 bg-paper lg:grid-cols-[0.92fr_1.08fr]">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center border border-paper/25 bg-ink/90 text-paper transition-colors hover:bg-primary"
          aria-label={`Close ${entry.title}`}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <figure className="relative min-h-64 overflow-hidden bg-surface-soft lg:min-h-[38rem]">
          <ImageWithSkeleton
            src={entry.coverImageHref}
            alt={`Cover of ${entry.title}`}
            fill
            quality={85}
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="object-cover"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/60 to-transparent"
            aria-hidden="true"
          />
          <figcaption className="absolute bottom-5 left-5 right-5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-paper/85">
            Journal cover · {formatJournalDate(entry)}
          </figcaption>
        </figure>

        <div className="flex flex-col px-6 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-14">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="border border-primary/25 bg-primary/5 px-2.5 py-1 font-mono text-[0.6rem] font-medium text-primary">
              {entry.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {formatJournalDate(entry)}
            </span>
          </div>

          <p className="eyebrow mt-8 text-primary">Science NHS journal</p>
          <h2
            id={`journal-lightbox-title-${entry.slug}`}
            className="display mt-3 text-[clamp(2.15rem,4vw,4rem)] leading-[1.01] text-ink"
          >
            {entry.title}
          </h2>
          <p className="mt-7 max-w-[65ch] text-[1.02rem] leading-8 text-ink/78">
            {entry.longSummary}
          </p>

          <div className="mt-10 border-t border-border pt-6 lg:mt-auto">
            <p className="max-w-md text-xs leading-5 text-muted-foreground">
              Open the journal page for its accessible web edition when available,
              or keep a copy of the original PDF.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href={`/journal/${entry.slug}`} className="action-primary" onClick={() => dialogRef.current?.close()}>
                Read journal page
              </Link>
              <a href={entry.pdfHref} download className="action-secondary">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </article>
    </dialog>
  );
}

export default function JournalClient({
  entries,
  submissionUrl,
  contactHref,
}: {
  entries: JournalSummary[];
  submissionUrl: string;
  contactHref: string;
}) {
  const [category, setCategory] = useState<"All" | JournalCategory>("All");
  const [query, setQuery] = useState("");
  const [activeEntry, setActiveEntry] = useState<JournalSummary | null>(null);

  const filteredEntries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesCategory = category === "All" || entry.category === category;
      const searchable = `${entry.title} ${entry.shortSummary} ${entry.longSummary}`.toLowerCase();
      return matchesCategory && searchable.includes(normalizedQuery);
    });
  }, [category, entries, query]);

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="grain relative overflow-hidden border-b border-border bg-paper">
        <div className="mx-auto grid min-h-[36rem] max-w-7xl lg:grid-cols-[1.15fr_0.85fr]">
          <div className="editorial-reveal flex flex-col justify-center px-6 py-16 sm:px-10 lg:py-24">
            <p className="eyebrow mb-5 text-primary">Science NHS Journal</p>
            <h1 className="display max-w-4xl text-[clamp(3.2rem,7vw,6.8rem)] leading-[0.9] text-ink">
              Explore.<br />Discover.<br />Explain.
            </h1>
            <p className="mt-8 max-w-xl text-[1.05rem] leading-8 text-muted-foreground">
              Student-led investigations, clear explanations, visual science,
              and thoughtful reflections—collected in one community journal.
            </p>
            <a href="#journal-entries" className="action-primary mt-8 w-fit">
              Explore the Journal
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="relative border-t border-border bg-ink px-6 py-12 text-paper sm:px-10 lg:border-l lg:border-t-0 lg:py-20">
            <div aria-hidden="true" className="absolute inset-y-0 left-[2.75rem] w-px bg-primary/45" />
            <div className="relative ml-8 border-y border-paper/15 py-8">
              <p className="eyebrow mb-8 text-primary">From idea to issue</p>
              {[
                ["01", "Notice", "Begin with a question, pattern, or point of view worth examining."],
                ["02", "Investigate", "Use evidence, observation, and clear scientific reasoning."],
                ["03", "Publish", "Share the finished work as a downloadable journal."],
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

      <section className="border-b border-border bg-surface-soft py-16 lg:py-24" aria-labelledby="ways-to-contribute">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
            <div>
              <p className="eyebrow mb-4 text-primary">Four ways in</p>
              <h2 id="ways-to-contribute" className="display text-4xl text-ink sm:text-5xl">
                Science starts with noticing.
              </h2>
              <p className="mt-5 max-w-md leading-7 text-muted-foreground">
                A strong journal can test a small question, unpack a difficult
                idea, make a pattern visible, or defend a position with evidence.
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
            <p className="eyebrow mb-3 text-primary">Published work</p>
            <h2 id="journal-heading" className="display text-4xl text-ink sm:text-5xl">
              The Journal
            </h2>
          </div>

          <div className="mb-8 grid gap-6 border-b border-border pb-8 lg:grid-cols-[minmax(16rem,1fr)_1.5fr] lg:items-end">
            <label className="block max-w-md">
              <span className="eyebrow mb-2 block text-[0.58rem] text-muted-foreground">Search journals</span>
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

            <div className="flex flex-wrap gap-x-5 gap-y-2 lg:justify-end" aria-label="Filter by journal category">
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
          </div>

          {filteredEntries.length ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredEntries.map((entry, index) => (
                <JournalCard
                  key={entry.slug}
                  entry={entry}
                  eager={index === 0}
                  onOpen={setActiveEntry}
                />
              ))}
            </div>
          ) : (
            <div className="grid border border-border bg-surface lg:grid-cols-[0.75fr_1.25fr]">
              <div className="bg-ink p-8 text-paper lg:p-10">
                <p className="eyebrow text-primary">Nothing on this shelf</p>
                <h3 className="display mt-5 text-4xl leading-tight text-paper">
                  Try a wider search.
                </h3>
              </div>
              <div className="flex flex-col items-start justify-center border-t border-border p-8 lg:border-l lg:border-t-0 lg:p-10">
                <p className="max-w-lg text-sm leading-6 text-muted-foreground">
                  No published journal matches the current search and category.
                  Clear the filters to see the full collection.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                  className="action-secondary mt-5"
                >
                  Clear filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <JournalSubmissionCta submissionUrl={submissionUrl} contactHref={contactHref} />

      {activeEntry ? (
        <JournalLightbox entry={activeEntry} onDismiss={() => setActiveEntry(null)} />
      ) : null}
    </main>
  );
}
