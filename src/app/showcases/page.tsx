import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { ExternalLink, Quote, UserRoundPlus } from "lucide-react";
import { Footer } from "@/components/footer";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import { Nav } from "@/components/nav";
import type { Showcase } from "@/data/types";
import { loadClubInfo, loadShowcases } from "@/lib/content";
import { getVisibleShowcases } from "@/lib/showcases";
import { showcaseNominationUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Student & Alumni Spotlights",
  alternates: { canonical: "/showcases" },
  description:
    "Meet Center Grove Science NHS students and alumni, and learn how science, service, and chapter experiences have shaped their paths.",
};

function ShowcaseCard({
  showcase,
  eager = false,
}: {
  showcase: Showcase;
  eager?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-border bg-surface transition-[border-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-1 hover:border-primary/45">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-soft">
        <ImageWithSkeleton
          src={showcase.photo}
          alt={`Portrait of ${showcase.name}`}
          fill
          quality={85}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "low"}
          sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1280px) calc(50vw - 2.5rem), 38rem"
          className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.02]"
          style={{ objectPosition: showcase.photoPosition ?? "center" }}
        />
        <span className="absolute left-0 top-0 border-b border-r border-border bg-paper px-4 py-2 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-primary">
          {showcase.group}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="mb-7 grid gap-2 border-b border-border pb-5 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <h2 className="display text-[1.75rem] text-ink sm:text-[2rem]">
              {showcase.name}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{showcase.currentPath}</p>
          </div>
          <p className="eyebrow text-[0.62rem] text-primary">{showcase.classYear}</p>
        </div>

        <blockquote className="relative mb-7 flex-1 pl-7 font-serif text-[1.2rem] leading-[1.45] text-ink sm:text-[1.35rem]">
          <span
            aria-hidden="true"
            className="absolute left-0 top-[-0.18rem] text-[2.5rem] leading-none text-primary"
          >
            “
          </span>
          {showcase.quote}
        </blockquote>

        <div className="grid gap-4 border-t border-border pt-5 sm:grid-cols-[8.5rem_1fr]">
          <div>
            <p className="eyebrow mb-1 text-[0.58rem] text-muted-foreground">Focus</p>
            <p className="text-sm font-medium text-ink">{showcase.focus}</p>
          </div>
          <div>
            <p className="eyebrow mb-1 text-[0.58rem] text-muted-foreground">Their story</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {showcase.contribution}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

function SpotlightsComingSoonCard() {
  return (
    <div className="grain relative overflow-hidden border border-border bg-surface">
      <div className="relative z-20 grid min-h-[24rem] lg:grid-cols-[0.72fr_1.28fr]">
        <div className="relative flex min-h-52 items-end overflow-hidden border-b border-border bg-ink p-7 text-paper lg:min-h-full lg:border-b-0 lg:border-r lg:p-10">
          <Quote
            aria-hidden="true"
            strokeWidth={1}
            className="absolute -right-8 -top-10 h-52 w-52 text-primary/55 lg:-right-12 lg:h-64 lg:w-64"
          />
          <div className="relative">
            <p className="eyebrow mb-3 text-primary">First edition</p>
            <p className="max-w-xs font-serif text-xl leading-snug text-paper/80">
              New voices from across our Science NHS community are on the way.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
          <div>
            <div className="mb-8 flex items-center gap-3" aria-label="Status: in preparation">
              <span className="h-2 w-2 bg-primary" aria-hidden="true" />
              <p className="eyebrow text-[0.62rem] text-muted-foreground">
                In preparation
              </p>
            </div>
            <h3 className="display max-w-xl text-[clamp(2rem,5vw,4rem)] text-ink">
              Spotlights coming soon
            </h3>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              We&apos;re gathering the first student and alumni stories now. Check
              back soon to meet the people whose curiosity and service shape our
              chapter.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-4 border-t border-border pt-5">
            <span className="font-mono text-xs text-primary">01</span>
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
            <span className="eyebrow text-[0.58rem] text-muted-foreground">
              People of Science NHS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function ShowcasesPage() {
  await connection();

  const [clubInfo, allShowcases] = await Promise.all([
    loadClubInfo(),
    loadShowcases(),
  ]);
  const showcases = getVisibleShowcases(allShowcases);
  const hasShowcases = showcases.length > 0;
  const contactHref = `mailto:${clubInfo.sponsors[0]?.email ?? clubInfo.email}`;
  return (
    <>
      <Nav clubInfo={clubInfo} />
      <main id="main-content" tabIndex={-1}>
        <section className="editorial-reveal relative overflow-hidden border-b border-border bg-paper py-16 lg:py-24">
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0 hidden h-24 w-[38%] border-l border-t border-primary/30 lg:block"
          />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_0.6fr] lg:items-end">
            <div>
              <p className="eyebrow mb-4 text-primary">People of Science NHS</p>
              <h1 className="display max-w-3xl text-[2.5rem] leading-[1.02] text-ink sm:text-[3.4rem] lg:text-[4.5rem]">
                Student &amp; Alumni Spotlights
              </h1>
            </div>
            <p className="max-w-md border-l border-primary pl-6 text-sm leading-relaxed text-muted-foreground">
              Stories from members past and present—what they explored, how they
              served, and where their curiosity is taking them next.
            </p>
          </div>
        </section>

        <section
          className="section-reveal bg-surface-soft py-16 lg:py-24"
          aria-labelledby="showcase-grid-heading"
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-9 flex flex-col gap-3 border-b border-ink pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow mb-2 text-primary">Featured voices</p>
                <h2 id="showcase-grid-heading" className="display text-[2rem] text-ink">
                  Paths shaped by curiosity
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                {hasShowcases
                  ? "Meet the members and alumni turning scientific curiosity into meaningful work."
                  : "Our first student and alumni stories are currently being collected."}
              </p>
            </div>

            {hasShowcases ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                {showcases.map((showcase, index) => (
                  <ShowcaseCard
                    key={showcase.id}
                    showcase={showcase}
                    eager={index < 2}
                  />
                ))}
              </div>
            ) : (
              <SpotlightsComingSoonCard />
            )}

            <aside
              className="grain relative mt-12 overflow-hidden border-y border-primary/30 bg-ink px-6 py-10 text-paper sm:px-10 lg:mt-16 lg:px-14 lg:py-12"
              aria-labelledby="showcase-nomination-heading"
            >
              <div className="relative z-20 grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="eyebrow mb-3 text-primary">Share their story</p>
                  <h2
                    id="showcase-nomination-heading"
                    className="display max-w-2xl text-[clamp(1.8rem,4vw,3.5rem)] leading-[1.04] text-paper"
                  >
                    Know someone we should spotlight?
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-paper/70 sm:text-base">
                    Nominate a Science NHS student or alum whose curiosity,
                    service, and next steps deserve to be shared with our community.
                  </p>
                  <p className="mt-4 max-w-2xl text-xs leading-5 text-paper/60">
                    This opens Google Forms, where Google processes the information
                    you submit. Read our{" "}
                    <Link href="/legal/privacy" className="underline underline-offset-2">Privacy Notice</Link>{" "}
                    and{" "}
                    <Link href="/legal/terms#submissions" className="underline underline-offset-2">submission terms</Link>.
                    If you cannot use the form, <a href={contactHref} className="underline underline-offset-2">email a faculty sponsor</a>.
                  </p>
                </div>

                <a
                  href={showcaseNominationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="action-primary w-fit shrink-0"
                  aria-label="Nominate someone for a Science NHS spotlight using Google Forms (opens in a new tab)"
                >
                  <UserRoundPlus className="h-4 w-4" aria-hidden="true" />
                  Nominate someone
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
