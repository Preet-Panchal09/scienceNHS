import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { Footer } from "@/components/footer";
import { HomePageLoading } from "@/components/home-page-loading";
import { HomeGallerySection } from "@/components/home-gallery-section";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import { Nav } from "@/components/nav";
import {
  loadClubInfo,
  loadEvents,
  loadHomeGallery,
  loadMissionPillars,
} from "@/lib/content";
import { getEventHref, getNextEvent } from "@/lib/events";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export const instant = false;

export default function HomePage() {
  return (
    <Suspense fallback={<HomePageLoading />}>
      <HomePageContent />
    </Suspense>
  );
}

async function HomePageContent() {
  await connection();

  const [clubInfo, events, missionPillars, homeGallery] = await Promise.all([
    loadClubInfo(),
    loadEvents(),
    loadMissionPillars(),
    loadHomeGallery(),
  ]);
  const nextEvent = getNextEvent(events);

  return (
    <>
      <Nav clubInfo={clubInfo} />
      <main id="main-content" tabIndex={-1}>
        <section className="overflow-hidden border-b border-border bg-paper">
          <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl grid-cols-1 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="editorial-reveal flex flex-col justify-between px-6 py-12 sm:py-16 lg:pr-16 lg:py-20">
              <p className="eyebrow max-w-lg text-muted-foreground">
                {clubInfo.school} / Chapter {clubInfo.chapter} / Greenwood, Indiana
              </p>

              <div className="max-w-2xl py-16 lg:py-20">
                <p className="mb-5 font-mono text-xs text-primary">Curiosity. Service. Community.</p>
                <h1 className="display text-[clamp(3.3rem,7vw,6.7rem)] leading-[0.91] text-ink">
                  Science Belongs In The <span className="text-primary">Community.</span>
                </h1>
                <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Center Grove students turn what they learn into science nights, lab
                  experiences, and hands-on outreach for younger learners across our community.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Link href="/events" className="action-primary">
                    Explore our events
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href="/about" className="action-secondary">
                    Meet the chapter
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 border-t border-ink/20 pt-4 text-sm text-muted-foreground sm:grid-cols-3">
                <p className="py-2 sm:pr-4">Student-led at Center Grove</p>
                <p className="border-border py-2 sm:border-l sm:px-4">Founded {clubInfo.founded}</p>
                <p className="border-border py-2 sm:border-l sm:pl-4">Outreach beyond the classroom</p>
              </div>
            </div>

            <div className="image-frame relative min-h-[52svh] overflow-hidden border-x-0 border-b-0 lg:min-h-full lg:border-y-0 lg:border-r-0">
              <ImageWithSkeleton
                src="/photos/events/Fall_Fest_Table-25-26/IMG_2256.JPG"
                alt="Science NHS members working together at a Center Grove event"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent px-6 pb-6 pt-24 text-white">
                <p className="max-w-xs font-serif text-lg leading-snug">Hands-on science, shared beyond the classroom.</p>
                <p className="eyebrow text-[0.58rem] text-white/75">Center Grove / In the field</p>
              </div>
              <div className="absolute left-0 top-10 h-20 w-1 bg-primary" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="section-reveal border-b border-border bg-surface-soft py-20 lg:py-28" aria-labelledby="mission-heading">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow mb-5 text-primary">Why we exist</p>
              <h2 id="mission-heading" className="display max-w-lg text-[clamp(2.35rem,5vw,4.35rem)] text-ink">
                Science is more powerful when it is shared.
              </h2>
            </div>
            <div className="border-t border-foreground">
              {missionPillars.map((pillar) => (
                <article key={pillar.title} className="grid grid-cols-1 gap-2 border-b border-border py-7 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
                  <h3 className="text-sm font-semibold leading-snug text-ink">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:col-start-2">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <HomeGallerySection gallery={homeGallery.slice(0, 4)} />

        {nextEvent && (
          <section className="section-reveal bg-paper py-20 lg:py-28" aria-labelledby="next-event-heading">
            <div className="mx-auto max-w-7xl px-6">
              <div className="mb-8 flex items-end justify-between gap-6 border-b border-foreground pb-4">
                <div>
                  <p className="eyebrow mb-2 text-primary">On the calendar</p>
                  <h2 id="next-event-heading" className="display text-3xl text-ink sm:text-4xl">Next event</h2>
                </div>
                <Link href="/events" className="hidden text-sm font-medium text-ink hover:text-primary sm:inline-flex sm:items-center sm:gap-2">
                  Full calendar <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <Link href={getEventHref(nextEvent)} className="group grid overflow-hidden border border-border bg-surface lg:grid-cols-[1.15fr_0.85fr]">
                <div className="relative min-h-[22rem] overflow-hidden">
                  <ImageWithSkeleton
                    src={nextEvent.primaryImage}
                    alt={`${nextEvent.title} at ${nextEvent.location.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute left-0 top-0 bg-primary px-4 py-3 font-mono text-xs text-white">
                    {nextEvent.category} / {nextEvent.date?.year}
                  </div>
                </div>
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                  <div>
                    <p className="display text-[4.5rem] leading-none text-primary">{nextEvent.date?.day}</p>
                    <p className="eyebrow mt-1 text-muted-foreground">{nextEvent.date?.month} {nextEvent.date?.year}</p>
                    <h3 className="display mt-10 text-3xl leading-tight text-ink">{nextEvent.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{nextEvent.descriptions.short}</p>
                    <div className="mt-7 space-y-2 border-t border-border pt-5 text-xs text-muted-foreground">
                      <p className="flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" aria-hidden="true" />{nextEvent.time.display}</p>
                      <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" aria-hidden="true" />{nextEvent.location.name}</p>
                    </div>
                  </div>
                  <span className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    View event details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
