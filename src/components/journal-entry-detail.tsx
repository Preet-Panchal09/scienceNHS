import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Download } from "lucide-react";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import { JournalSubmissionCta } from "@/components/journal-submission-cta";
import {
  hasAccessibleJournalArticle,
  JournalAccessibleArticle,
} from "@/components/journal-accessible-article";
import type { JournalEntry } from "@/data/types";
import { formatJournalDate, getJournalHref } from "@/lib/journal";

export function JournalEntryDetail({
  entry,
  relatedEntries,
  submissionUrl,
  contactHref,
}: {
  entry: JournalEntry;
  relatedEntries: JournalEntry[];
  submissionUrl: string;
  contactHref: string;
}) {
  const hasHtmlEdition = hasAccessibleJournalArticle(entry.title);
  return (
    <main id="main-content" tabIndex={-1}>
      <article>
        <header className="grain bg-ink text-paper">
          <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl border-b border-paper/10 px-6 py-3">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-paper/55">
              <li><Link href="/" className="hover:text-paper">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/journal" className="hover:text-paper">Journal</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="max-w-56 truncate text-paper/85">{entry.title}</li>
            </ol>
          </nav>

          <div className="mx-auto grid max-w-7xl lg:min-h-[42rem] lg:grid-cols-[0.92fr_1.08fr]">
            <div className="editorial-reveal flex flex-col justify-center px-6 py-14 sm:px-10 lg:py-20">
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <span className="border border-primary/65 bg-primary/10 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.08em] text-paper">
                  {entry.category}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-paper/50">
                  <CalendarDays className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {formatJournalDate(entry)}
                </span>
              </div>
              <p className="eyebrow mb-4 text-primary">Science NHS journal</p>
              <h1 className="display max-w-3xl text-[clamp(2.75rem,5.4vw,5.5rem)] leading-[0.96] text-paper">
                {entry.title}
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-paper/70">{entry.shortSummary}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                {hasHtmlEdition ? <a href="#accessible-journal" className="action-on-dark">Read accessible HTML</a> : null}
                <a href={entry.pdfHref} download className="action-on-dark">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download PDF
                </a>
              </div>
            </div>

            <figure className="relative min-h-[25rem] overflow-hidden border-t border-paper/10 lg:min-h-full lg:border-l lg:border-t-0">
              <ImageWithSkeleton
                src={entry.coverImageHref}
                alt={`Cover of ${entry.title}`}
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 54vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-ink/80 px-6 py-4 text-xs text-paper/75 backdrop-blur-[3px]">
                Journal cover · {formatJournalDate(entry)}
              </figcaption>
            </figure>
          </div>
        </header>

        <section className="bg-paper py-16 lg:py-24" aria-labelledby="journal-summary-heading">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-20">
            <div>
              <p className="eyebrow mb-3 text-primary">About this journal</p>
              <h2 id="journal-summary-heading" className="display text-4xl text-ink sm:text-5xl">
                The story behind the work.
              </h2>
              <p className="mt-8 max-w-[68ch] text-[1.08rem] leading-8 text-ink/78">
                {entry.longSummary}
              </p>
              <div className="mt-10 border-t border-border pt-7">
                <a href={entry.pdfHref} download className="action-primary">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {hasHtmlEdition ? "Download original PDF (3.2 MB)" : "Download the complete journal"}
                </a>
                {hasHtmlEdition ? <p className="mt-3 text-xs leading-5 text-muted-foreground">The original PDF is text-searchable but untagged. Use the HTML edition above for structured headings, lists, and table navigation.</p> : null}
              </div>
            </div>

            <aside className="h-fit border-t-4 border-primary pt-5 lg:sticky lg:top-24">
              <p className="eyebrow mb-3 text-[0.58rem] text-primary">Journal record</p>
              <dl className="divide-y divide-border border-y border-border text-sm">
                <div className="py-4">
                  <dt className="text-xs text-muted-foreground">Published</dt>
                  <dd className="mt-1 font-medium text-ink">{formatJournalDate(entry)}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs text-muted-foreground">Category</dt>
                  <dd className="mt-1 font-medium text-ink">{entry.category}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs text-muted-foreground">Format</dt>
                  <dd className="mt-1 font-medium text-ink">{hasHtmlEdition ? "Accessible HTML and PDF" : "Downloadable PDF"}</dd>
                </div>
              </dl>
              <Link href="/journal" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-ink">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All journal entries
              </Link>
            </aside>
          </div>
        </section>
        <JournalAccessibleArticle title={entry.title} />
      </article>

      {relatedEntries.length ? (
        <section className="border-t border-border bg-surface-soft py-14" aria-labelledby="related-journal">
          <div className="mx-auto max-w-7xl px-6">
            <p className="eyebrow mb-3 text-primary">Keep exploring</p>
            <h2 id="related-journal" className="display text-3xl text-ink">Related journals</h2>
            <div className="mt-7 grid border-t border-ink sm:grid-cols-2">
              {relatedEntries.map((related) => (
                <Link key={related.slug} href={getJournalHref(related)} className="group border-b border-border py-6 sm:odd:border-r sm:odd:pr-7 sm:even:pl-7">
                  <span className="eyebrow text-[0.56rem] text-muted-foreground">{related.category}</span>
                  <span className="mt-2 flex items-center justify-between gap-4 font-serif text-xl text-ink">
                    {related.title}
                    <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <JournalSubmissionCta submissionUrl={submissionUrl} contactHref={contactHref} />
    </main>
  );
}
