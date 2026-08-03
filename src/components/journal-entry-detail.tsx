import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import { JournalSubmissionCta } from "@/components/journal-submission-cta";
import type { JournalEntry } from "@/data/journal";
import {
  formatJournalDate,
  getJournalGradeBand,
  getJournalHref,
  getJournalReadingTime,
} from "@/lib/journal";

function Evidence({ entry }: { entry: JournalEntry }) {
  return (
    <div className="space-y-8">
      {entry.evidence.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <p key={`${block.type}-${index}`} className="max-w-[68ch] text-[1.02rem] leading-8 text-ink/80">
              {block.text}
            </p>
          );
        }

        if (block.type === "image") {
          return (
            <figure key={`${block.type}-${index}`} className="border-b border-border pb-4">
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-soft">
                <ImageWithSkeleton
                  src={block.src}
                  alt={block.alt}
                  fill
                  quality={75}
                  sizes="(max-width: 1024px) calc(100vw - 3rem), 48rem"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-5 text-muted-foreground">
                {block.caption}
                {block.source ? ` Source: ${block.source}` : ""}
              </figcaption>
            </figure>
          );
        }

        return (
          <figure key={`${block.type}-${index}`} className="overflow-hidden border border-border bg-surface">
            <div className="border-b border-border px-5 py-4">
              <figcaption className="font-serif text-lg text-ink">{block.caption}</figcaption>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{block.summary}</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <thead className="bg-surface-soft">
                  <tr>
                    {block.columns.map((column) => (
                      <th key={column} scope="col" className="border-b border-r border-border px-4 py-3 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink last:border-r-0">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr key={`${row.join("-")}-${rowIndex}`} className="border-b border-border last:border-b-0">
                      {row.map((cell, cellIndex) => (
                        <td key={`${cell}-${cellIndex}`} className="border-r border-border px-4 py-3 text-ink/80 last:border-r-0">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {block.source ? (
              <p className="border-t border-border px-5 py-3 text-xs text-muted-foreground">Source: {block.source}</p>
            ) : null}
          </figure>
        );
      })}
    </div>
  );
}

export function JournalEntryDetail({
  entry,
  relatedEntries,
  submissionUrl,
}: {
  entry: JournalEntry;
  relatedEntries: JournalEntry[];
  submissionUrl: string;
}) {
  return (
    <main>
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

          <div className="mx-auto grid max-w-7xl lg:min-h-[42rem] lg:grid-cols-[0.95fr_1.05fr]">
            <div className="editorial-reveal flex flex-col justify-center px-6 py-14 sm:px-10 lg:py-20">
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <span className="border border-primary/65 bg-primary/10 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-paper">
                  {entry.category}
                </span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-paper/50">
                  Grade {entry.author.grade}
                </span>
              </div>
              <p className="eyebrow mb-4 text-primary">Community field note</p>
              <h1 className="display max-w-3xl text-[clamp(2.75rem,5.4vw,5.5rem)] leading-[0.96] text-paper">
                {entry.title}
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-paper/70">{entry.excerpt}</p>
              <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-paper/15 pt-6 text-sm sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-paper/40">Scientist</dt>
                  <dd className="mt-1 text-paper/85">{entry.author.name}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-paper/40">Published</dt>
                  <dd className="mt-1 text-paper/85">{formatJournalDate(entry)}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-paper/40">Reading time</dt>
                  <dd className="mt-1 flex items-center gap-1.5 text-paper/85">
                    <Clock3 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {getJournalReadingTime(entry)} min
                  </dd>
                </div>
              </dl>
            </div>

            <figure className="relative min-h-[25rem] overflow-hidden border-t border-paper/10 lg:min-h-full lg:border-l lg:border-t-0">
              <ImageWithSkeleton
                src={entry.coverImage}
                alt={entry.coverAlt}
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 53vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-ink/80 px-6 py-4 text-xs text-paper/75 backdrop-blur-[3px]">
                {entry.coverAlt}
              </div>
            </figure>
          </div>
        </header>

        <div className="bg-paper py-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-20">
            <div className="min-w-0">
              <section aria-labelledby="journal-question" className="border-l-4 border-primary bg-surface px-6 py-7 sm:px-9">
                <p className="eyebrow mb-3 text-primary">The question</p>
                <h2 id="journal-question" className="font-serif text-[1.65rem] leading-snug text-ink sm:text-[2rem]">
                  {entry.question}
                </h2>
              </section>

              <section id="materials" className="mt-16 scroll-mt-24" aria-labelledby="materials-heading">
                <p className="eyebrow mb-3 text-primary">Before you begin</p>
                <h2 id="materials-heading" className="display text-4xl text-ink">What you’ll need</h2>
                <ul className="mt-7 grid border-y border-border sm:grid-cols-2">
                  {entry.materials.map((material, index) => (
                    <li key={material} className="grid grid-cols-[2rem_1fr] gap-2 border-b border-border py-3 text-sm text-ink last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0">
                      <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                      {material}
                    </li>
                  ))}
                </ul>
              </section>

              {entry.safetyNotes.length ? (
                <aside className="mt-9 border border-primary/30 bg-primary/5 px-5 py-5" aria-labelledby="safety-heading">
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    <h3 id="safety-heading" className="font-semibold">Safety and supervision</h3>
                  </div>
                  <ul className="mt-3 space-y-2 pl-7 text-sm leading-6 text-ink/75">
                    {entry.safetyNotes.map((note) => <li key={note}>{note}</li>)}
                  </ul>
                </aside>
              ) : null}

              <section id="method" className="mt-16 scroll-mt-24" aria-labelledby="method-heading">
                <p className="eyebrow mb-3 text-primary">Repeat the work</p>
                <h2 id="method-heading" className="display text-4xl text-ink">Method</h2>
                <ol className="mt-8 border-t border-ink">
                  {entry.procedure.map((step, index) => (
                    <li key={`${step.title}-${index}`} className="grid gap-3 border-b border-border py-6 sm:grid-cols-[3rem_0.45fr_1fr] sm:gap-5">
                      <span className="font-mono text-sm text-primary">{String(index + 1).padStart(2, "0")}</span>
                      <h3 className="font-serif text-xl text-ink">{step.title}</h3>
                      <p className="text-sm leading-6 text-muted-foreground">{step.description}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section id="evidence" className="mt-16 scroll-mt-24" aria-labelledby="evidence-heading">
                <p className="eyebrow mb-3 text-primary">What was observed</p>
                <h2 id="evidence-heading" className="display mb-8 text-4xl text-ink">Evidence</h2>
                <Evidence entry={entry} />
              </section>

              <section id="finding" className="mt-16 scroll-mt-24" aria-labelledby="finding-heading">
                <p className="eyebrow mb-3 text-primary">What the evidence shows</p>
                <h2 id="finding-heading" className="display text-4xl text-ink">The finding</h2>
                <ul className="mt-7 border-y border-border py-3">
                  {entry.results.map((result) => (
                    <li key={result} className="grid grid-cols-[1rem_1fr] gap-3 py-3 text-[1.02rem] leading-7 text-ink/80">
                      <span className="mt-[0.68rem] h-1.5 w-1.5 bg-primary" aria-hidden="true" />
                      {result}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="mt-16 grid gap-8 sm:grid-cols-2">
                <section aria-labelledby="limitations-heading" className="border-t-4 border-ink pt-5">
                  <h2 id="limitations-heading" className="font-serif text-2xl text-ink">Limitations</h2>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
                    {entry.limitations.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </section>
                <section aria-labelledby="improvements-heading" className="border-t-4 border-primary pt-5">
                  <h2 id="improvements-heading" className="font-serif text-2xl text-ink">Try next</h2>
                  {entry.improvements.length ? (
                    <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
                      {entry.improvements.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm leading-6 text-muted-foreground">Repeat the work and compare your observations.</p>
                  )}
                </section>
              </div>

              <section className="grain mt-16 overflow-hidden bg-ink px-6 py-9 text-paper sm:px-9" aria-labelledby="recreate-heading">
                <RotateCcw className="h-6 w-6 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <p className="eyebrow mb-3 mt-6 text-primary">Recreate or verify this</p>
                <h2 id="recreate-heading" className="display text-3xl text-paper">Keep these conditions consistent.</h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-paper/70">{entry.recreationNotes}</p>
              </section>

              {entry.sources.length ? (
                <section className="mt-16" aria-labelledby="sources-heading">
                  <p className="eyebrow mb-3 text-primary">Trace the evidence</p>
                  <h2 id="sources-heading" className="display text-3xl text-ink">Sources</h2>
                  <ol className="mt-6 divide-y divide-border border-y border-border">
                    {entry.sources.map((source, index) => (
                      <li key={`${source.label}-${index}`} className="grid grid-cols-[2rem_1fr] gap-3 py-4 text-sm text-muted-foreground">
                        <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                        {source.url ? (
                          <a href={source.url} target="_blank" rel="noreferrer" className="break-words text-ink underline decoration-border underline-offset-4 hover:decoration-primary">
                            {source.label}
                          </a>
                        ) : source.label}
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}
            </div>

            <aside className="h-fit border-t-4 border-primary pt-5 lg:sticky lg:top-24">
              <p className="eyebrow mb-3 text-[0.58rem] text-primary">Field note</p>
              <dl className="divide-y divide-border border-y border-border text-sm">
                <div className="py-4"><dt className="text-xs text-muted-foreground">Scientist</dt><dd className="mt-1 font-medium text-ink">{entry.author.name}</dd></div>
                <div className="py-4"><dt className="text-xs text-muted-foreground">Grade band</dt><dd className="mt-1 font-medium text-ink">{getJournalGradeBand(entry)}</dd></div>
                {entry.author.school ? <div className="py-4"><dt className="text-xs text-muted-foreground">School</dt><dd className="mt-1 font-medium text-ink">{entry.author.school}</dd></div> : null}
                {entry.editor ? <div className="py-4"><dt className="text-xs text-muted-foreground">Edited by</dt><dd className="mt-1 font-medium text-ink">{entry.editor}</dd></div> : null}
              </dl>
              <nav aria-label="On this page" className="mt-7">
                <p className="eyebrow mb-3 text-[0.58rem] text-muted-foreground">On this page</p>
                <ul className="space-y-2 text-sm">
                  {[['Materials', '#materials'], ['Method', '#method'], ['Evidence', '#evidence'], ['Finding', '#finding']].map(([label, href]) => (
                    <li key={href}><a href={href} className="animated-underline text-muted-foreground hover:text-primary">{label}</a></li>
                  ))}
                </ul>
              </nav>
              <Link href="/journal" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-ink">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All Journal entries
              </Link>
            </aside>
          </div>
        </div>
      </article>

      {relatedEntries.length ? (
        <section className="border-t border-border bg-surface-soft py-14" aria-labelledby="related-journal">
          <div className="mx-auto max-w-7xl px-6">
            <p className="eyebrow mb-3 text-primary">Keep exploring</p>
            <h2 id="related-journal" className="display text-3xl text-ink">Related field notes</h2>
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

      <JournalSubmissionCta submissionUrl={submissionUrl} />
    </main>
  );
}
