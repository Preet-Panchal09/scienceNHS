import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Legal & Site Policies",
  description:
    "Read the terms of use, privacy notice, and accessibility statement for the Center Grove Science NHS website.",
  alternates: {
    canonical: "/legal",
  },
};

const policies = [
  {
    number: "01",
    href: "/legal/terms",
    title: "Terms of Use",
    description:
      "The rules for using this chapter website, including event, science-safety, intellectual-property, and liability boundaries.",
  },
  {
    number: "02",
    href: "/legal/privacy",
    title: "Privacy Notice",
    description:
      "What the site collects, how anonymous analytics work, how email is handled, and protections for children and event photos.",
  },
  {
    number: "03",
    href: "/legal/accessibility",
    title: "Accessibility Statement",
    description:
      "Our accessibility goals, known limitations, and the fastest way to report a barrier or request content in another format.",
  },
] as const;

export default function LegalPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="editorial-reveal border-b border-border bg-paper py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-5 text-primary">Legal & site policies</p>
            <h1 className="display text-[clamp(3rem,6vw,5.5rem)] text-ink">
              Clear rules.
              <br />
              Plain language.
            </h1>
          </div>
          <div className="self-end border-t border-ink pt-6">
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              These policies explain how the Center Grove Science NHS chapter
              website works and where its responsibilities end. They supplement,
              but do not replace, official school or district policies.
            </p>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              Policies reduce uncertainty; they cannot prevent every dispute or
              substitute for review by Center Grove administrators or an Indiana
              attorney.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-14 lg:py-20" aria-labelledby="policy-list-heading">
        <div className="mx-auto max-w-7xl px-6">
          <h2 id="policy-list-heading" className="sr-only">
            Site policies
          </h2>
          <div className="border-t border-ink">
            {policies.map((policy) => (
              <Link
                key={policy.href}
                href={policy.href}
                className="group grid grid-cols-[2.5rem_1fr_auto] gap-4 border-b border-border py-7 transition-colors hover:bg-surface-soft sm:grid-cols-[4rem_0.7fr_1.3fr_auto] sm:items-center sm:px-3"
              >
                <span className="font-mono text-xs text-primary">{policy.number}</span>
                <h3 className="display text-xl text-ink sm:text-2xl">{policy.title}</h3>
                <p className="col-span-2 col-start-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:col-span-1 sm:col-start-auto">
                  {policy.description}
                </p>
                <ArrowUpRight
                  className="h-5 w-5 text-muted-foreground transition-[color,transform] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
