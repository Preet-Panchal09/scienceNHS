import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import Carousel from "@/components/ui/carousel-card";
import {
  loadAboutGallery,
  loadClubInfo,
  loadLeadership,
  loadStats,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Science National Honor Society at Center Grove High School — recognizing excellence in science and providing students with opportunities to lead, serve, and inspire.",
};

export default async function AboutPage() {
  const [clubInfo, stats, leadership, aboutGallery] = await Promise.all([
    loadClubInfo(),
    loadStats(),
    loadLeadership(),
    loadAboutGallery(),
  ]);
  // Map aboutGallery to CardData format expected by the carousel
  const cardData = aboutGallery.map((item, index) => ({
    imgUrl: item.image,
    content: item.label,
    alt: `Center Grove Science NHS chapter activity, gallery photo ${index + 1}`,
    subtitle: item.sublabel,
    caption: item.caption,
    aspect: item.aspect,
  }));

  return (
    <>
      <Nav clubInfo={clubInfo} />
      <main>

      {/* ── HEADER ── */}
      <section className="editorial-reveal relative overflow-hidden border-b border-border py-32 lg:py-48">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-[url('/photos/events/Earth_Day_Cleaning-25-26/main.jpg')] bg-cover bg-top bg-no-repeat"
        />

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
                  { label: "Members", value: `${stats[0].value} Active` },
                  { label: "Meetings", value: `${clubInfo.meetingDay}, ${clubInfo.meetingTime}` },
                  { label: "Room", value: clubInfo.room },
                  { label: "Sponsor", value: clubInfo.sponsor },
                  { label: "National Body", value: clubInfo.nationalBody },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between py-3 border-b border-border last:border-0"
                  >
                    <span className="eyebrow text-[0.65rem] text-muted-foreground">{row.label}</span>
                    <span className="text-sm font-medium text-ink">{row.value}</span>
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
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-[minmax(13rem,0.7fr)_minmax(0,1.8fr)] md:gap-16 lg:gap-24">
          <figure className="max-w-sm md:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden border border-border bg-surface-soft">
              <ImageWithSkeleton
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'%3E%3Crect width='800' height='1000' fill='%23f4ebe5'/%3E%3Ccircle cx='400' cy='338' r='148' fill='%23913832'/%3E%3Cpath d='M138 908c22-233 119-354 262-354s240 121 262 354' fill='%2325201f'/%3E%3Cpath d='M180 908c30-173 98-259 220-259s190 86 220 259' fill='%23913832'/%3E%3C/svg%3E"
                alt="Placeholder portrait for the Center Grove Science NHS chapter founder"
                fill
                className="object-cover"
                sizes="(max-width: 768px) calc(100vw - 3rem), 25vw"
              />
            </div>
            <figcaption className="border-t-2 border-primary pt-4">
              <p className="display text-[1.35rem] text-ink">{clubInfo.founder}</p>
              <p className="eyebrow mt-1 text-[0.65rem] text-muted-foreground">Chapter Founder</p>
            </figcaption>
          </figure>

          <div className="flex flex-col justify-center border-t border-ink pt-6 md:mt-10">
            <p className="eyebrow mb-8 text-muted-foreground">Why She Started the Chapter</p>
            <blockquote className="display max-w-3xl text-[1.75rem] leading-[1.18] text-ink sm:text-[2.25rem] lg:text-[3rem]">
              <span aria-hidden="true" className="mr-1 text-primary">&ldquo;</span>
              I started this chapter because [add the personal moment, need, or belief that inspired its beginning].
              <span aria-hidden="true" className="ml-1 text-primary">&rdquo;</span>
            </blockquote>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
              A space for students to turn curiosity into service, leadership, and a stronger science community at Center Grove.
            </p>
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
                    quality={60}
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
          <Carousel data={cardData} showCarousel={true} cardsPerView={3} />
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
