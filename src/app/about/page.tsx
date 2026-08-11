import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import { Suspense } from "react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import Carousel from "@/components/ui/carousel-card";
import { getGalleryImageAlt } from "@/lib/gallery";
import {
  loadAboutGallery,
  loadClubInfo,
  loadLeadership,
  loadStats,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "Learn about Science National Honor Society at Center Grove High School — recognizing excellence in science and providing students with opportunities to lead, serve, and inspire.",
};

function AboutGalleryLoading() {
  return (
    <div
      className="min-h-[33rem] border-t border-ink bg-surface-soft sm:min-h-[38rem]"
      role="status"
      aria-label="Loading club photo gallery"
    >
      <span className="sr-only">Loading club photo gallery</span>
    </div>
  );
}

async function AboutGalleryCarousel() {
  let aboutGallery;

  try {
    aboutGallery = await loadAboutGallery();
  } catch (error) {
    unstable_rethrow(error);
    console.error("[about/gallery] Failed to load gallery", error);
    return (
      <p className="border-t border-ink py-8 text-sm text-muted-foreground" role="status">
        Club photos are temporarily unavailable. The rest of the chapter page is still available.
      </p>
    );
  }

  const cardData = aboutGallery.map((item) => ({
    imgUrl: item.image,
    content: item.label,
    alt: getGalleryImageAlt(item),
    subtitle: item.sublabel,
    caption: item.caption,
    aspect: item.aspect,
  }));

  return <Carousel data={cardData} showCarousel />;
}

export default async function AboutPage() {
  const [clubInfo, stats, leadership] = await Promise.all([
    loadClubInfo(),
    loadStats(),
    loadLeadership(),
  ]);

  return (
    <>
      <Nav clubInfo={clubInfo} />
      <main id="main-content" tabIndex={-1}>

      {/* ── HEADER ── */}
      <section className="editorial-reveal relative overflow-hidden border-b border-border py-32 lg:py-48">
        {/* Background image */}
        <div className="absolute inset-0">
          <ImageWithSkeleton
            src="/photos/events/Earth_Day_Cleaning-25-26/main.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-top"
          />
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/45" />

        {/* Content */}
        <div className="relative mx-auto max-w-7xl px-6">
          <p className="eyebrow mb-4 text-white">About</p>

          <h1 className="display mb-5 max-w-2xl text-[2.5rem] leading-[1.02] text-white sm:text-[3.4rem] lg:text-[4.5rem]">
            Science National
            <br />
            <span className="text-primary">Honor Society</span>
          </h1>

          <p className="max-w-lg leading-relaxed text-white/90">
            Chapter {clubInfo.chapter} · Founded {clubInfo.founded} · {clubInfo.school} · {clubInfo.city}
          </p>
        </div>
      </section>
      {/* ── MISSION ── */}
      <section className="section-reveal border-b border-border bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
            {/* Quick facts */}
            <div className="border-t border-ink pt-1">
              <p className="eyebrow text-muted-foreground mb-6">Quick Facts</p>
              <div className="space-y-0">
                {[
                  { label: "Founded", value: clubInfo.founded },
                  { label: "Chapter", value: clubInfo.chapter },
                  {
                    label: "Members",
                    value: stats[0]?.value ? `${stats[0].value} Active` : "Updating",
                  },
                  { label: "Meetings", value: `${clubInfo.meetingDay}, ${clubInfo.meetingTime}` },
                  { label: "Room", value: clubInfo.room },
                  {
                    label: "Sponsors",
                    value: clubInfo.sponsors.map((sponsor) => sponsor.name).join(" & "),
                  },
                  { label: "National Body", value: clubInfo.nationalBody },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-start justify-between gap-4 border-b border-border py-3 last:border-0"
                  >
                    <span className="eyebrow shrink-0 text-[0.65rem] text-muted-foreground">{row.label}</span>
                    <span className="text-right text-sm font-medium text-ink">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mission text */}
                        <div>
                          <blockquote className="display text-[1.2rem] sm:text-[1.5rem] lg:text-[2rem] text-ink leading-[1.2] mb-8">
                                                                                  A platform for students who are passionate about science to lead, serve, and share that passion with everyone around them.
                                                                                </blockquote>
                          <p className="text-muted-foreground leading-relaxed mb-5">
                            The Science National Honor Society recognizes and encourages excellence in science among high school students. At Center Grove, that means giving students who love science a real place to channel it — through outreach events, peer tutoring, guest speaker panels, community service, and after-school activities.
                          </p>
                          <p className="text-muted-foreground leading-relaxed">
                            SNHS at CGHS doesn&apos;t just celebrate academic achievement. It develops the leadership and collaboration skills members need to organize meaningful events and contribute to scientific education in our community.
                          </p>
                        </div>
          </div>
        </div>
      </section>

      {/* ── CHAPTER FOUNDER ── */}
      <section className="section-reveal border-b border-border bg-green-ghost py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-[minmax(15rem,0.8fr)_minmax(0,1.45fr)] md:gap-16 lg:gap-24">
          <figure className="max-w-sm md:max-w-none">
            <div className="relative aspect-[2/3] overflow-hidden border border-border bg-surface-soft shadow-[var(--shadow-md)]">
              <ImageWithSkeleton
                src="/photos/officers/founder/andra.PNG"
                alt="Andra Veleta, founder of the Center Grove Science National Honor Society chapter"
                fill
                quality={85}
                className="object-cover object-[50%_42%]"
                sizes="(max-width: 768px) min(100vw - 3rem, 24rem), (max-width: 1280px) 32vw, 23rem"
              />
            </div>
            <figcaption className="border-t-2 border-primary bg-surface/70 px-1 pt-4">
              <p className="display text-[1.35rem] text-ink">{clubInfo.founder}</p>
              <p className="eyebrow mt-1 text-[0.65rem] text-muted-foreground">Chapter Founder</p>
            </figcaption>
          </figure>

          <div className="border-t border-ink pt-6">
            <p className="eyebrow mb-10 text-muted-foreground">Why She Started the Chapter</p>
            <div className="relative max-w-3xl pl-7 sm:pl-10">
              <span aria-hidden="true" className="display absolute -left-1 -top-5 text-[4.5rem] leading-none text-primary sm:text-[5.5rem]">
                &ldquo;
              </span>
              <blockquote className="display text-[1.55rem] leading-[1.28] text-ink sm:text-[1.9rem] lg:text-[2.2rem]">
                I established our Science National Honor Society chapter when I found out my little sister didn&apos;t have a science class. Science was really impactful for me as a kid, so it didn&apos;t sit right with me that other kids in our district might not have the opportunity to learn about it. I wanted to bring more exposure to science education into our community, which gave me the idea for the Science National Honor Society.
              </blockquote>
              <footer className="mt-8 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-10 bg-primary" />
                <cite className="eyebrow text-[0.68rem] not-italic text-muted-foreground">
                  Andra Veleta, Founder
                </cite>
              </footer>
            </div>
          </div>
        </div>
      </section>

      <section className="section-reveal bg-surface-soft py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-3">Team</p>
          <h2 className="display text-[1.9rem] text-ink mb-10">
            {clubInfo.leadershipYear} Leadership
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((l) => (
              <article key={l.name} className="border border-border bg-surface p-4 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40">
                <div className="relative mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-sm bg-surface-soft">
                  <ImageWithSkeleton
                    src={l.image}
                    alt={`${l.name}, ${l.role} for Center Grove Science NHS`}
                    fill
                    quality={85}
                    className="object-cover object-top"
                    sizes="(max-width: 640px) calc(100vw - 5rem), (max-width: 1024px) calc(50vw - 4rem), (max-width: 1280px) calc(33vw - 3.5rem), 23rem"
                  />
                </div>
                <p className="font-medium text-ink text-sm mb-0.5">{l.name}</p>
                <p className="eyebrow text-[0.62rem] text-muted-foreground mb-1">{l.role}</p>
                {l.grade && (
                  <p className="text-xs text-muted-foreground">{l.grade} Year</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTO GALLERY ── */}
      <section className="section-reveal border-b border-border bg-paper py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-3">Gallery</p>
          <h2 className="display text-[1.9rem] text-ink mb-10">Club in Action</h2>
          <Suspense fallback={<AboutGalleryLoading />}>
            <AboutGalleryCarousel />
          </Suspense>
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
