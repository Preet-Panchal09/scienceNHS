import Link from "next/link";
import type { ReactNode } from "react";

type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

type LegalDocumentProps = {
  title: string;
  intro: string;
  summary: ReactNode;
  lastUpdated: string;
  sections: LegalSection[];
};

export function LegalDocument({
  title,
  intro,
  summary,
  lastUpdated,
  sections,
}: LegalDocumentProps) {
  return (
    <main id="main-content" tabIndex={-1}>
      <header className="editorial-reveal border-b border-border bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20 lg:py-24">
          <div>
            <Link
              href="/legal"
              className="eyebrow animated-underline mb-5 text-primary"
            >
              Site policies
            </Link>
            <h1 className="display max-w-4xl text-[clamp(2.8rem,6vw,5.4rem)] text-ink">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {intro}
            </p>
            <p className="eyebrow mt-8 text-[0.64rem] text-muted-foreground">
              Effective and last updated {lastUpdated}
            </p>
          </div>

          <aside className="self-end border-l-2 border-primary bg-surface-soft p-6 lg:-mb-12">
            <p className="eyebrow mb-3 text-primary">In plain language</p>
            <div className="text-sm leading-6 text-ink">{summary}</div>
          </aside>
        </div>
      </header>

      <div className="bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-14 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-20 lg:py-20">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow mb-4 text-muted-foreground">On this page</p>
            <nav aria-label={`${title} sections`}>
              <ol className="space-y-2 border-l border-border">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex gap-3 border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-ink"
                    >
                      <span className="font-mono text-[0.68rem] text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article className="max-w-3xl">
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 border-t border-border py-9 first:border-t-0 first:pt-0"
              >
                <div className="mb-5 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="display text-[clamp(1.45rem,3vw,2rem)] text-ink">
                    {section.title}
                  </h2>
                </div>
                <div className="space-y-4 text-[0.96rem] leading-7 text-muted-foreground [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:decoration-primary/35 [&_a]:underline-offset-4 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-ink">
                  {section.content}
                </div>
              </section>
            ))}
          </article>
        </div>
      </div>
    </main>
  );
}
