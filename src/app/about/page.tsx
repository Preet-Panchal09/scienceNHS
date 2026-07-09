import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import Carousel from "@/components/ui/carousel-card";
import {
  clubInfo,
  stats,
  leadership,
} from "@/data/club-info";
import { aboutGallery } from "@/data/about-gallery";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Science National Honor Society at Center Grove High School — recognizing excellence in science and providing students with opportunities to lead, serve, and inspire.",
};

export default function AboutPage() {
  // Map aboutGallery to CardData format expected by the carousel
  const cardData = aboutGallery.map(item => ({
    imgUrl: item.image,
    content: `${item.label} - ${item.sublabel}`,
    caption: item.caption
  }));

  return (
    <>
      <Nav />

      {/* ── HEADER ── */}
      <section className="bg-white pt-16 pb-16 lg:pt-24 lg:pb-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-4">About</p>
          <h1 className="display text-[2rem] sm:text-[2.6rem] lg:text-[3.2rem] text-ink mb-4 leading-[1.08] max-w-xl">
            Science National<br />
            <span className="text-primary">Honor Society</span>
          </h1>
          <p className="text-muted-foreground max-w-lg leading-relaxed">
            Chapter {clubInfo.chapter} · Founded {clubInfo.founded} · {clubInfo.school} · {clubInfo.city}
          </p>
        </div>
      </section>
      <div className="h-1 bg-primary" />

      {/* ── MISSION ── */}
      <section className="py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
            {/* Quick facts */}
            <div>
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

      {/* ── LEADERSHIP ── */}
      <section className="py-20 bg-muted">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-3">Team</p>
          <h2 className="display text-[1.9rem] text-ink mb-10">
            {clubInfo.leadershipYear} Leadership
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {leadership.map((l) => (
              <div key={l.name} className="bg-white border border-border rounded-lg p-5">
                              <div className="relative w-full aspect-square rounded-lg overflow-hidden mb-4 flex items-center justify-center" style={{ background: "#c8102e" }}>
                                {l.image ? (
                                  <Image src={l.image} alt={l.name} fill className="object-cover object-top" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                                ) : (
                    l.name.split(" ").map((n) => n[0]).join("").slice(0, 2)
                  )}
                </div>
                <p className="font-medium text-ink text-sm mb-0.5">{l.name}</p>
                <p className="eyebrow text-[0.62rem] text-muted-foreground mb-1">{l.role}</p>
                {l.grade && (
                  <p className="text-xs text-muted-foreground">{l.grade} Year</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTO GALLERY ── */}
      <section className="py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-3">Gallery</p>
          <h2 className="display text-[1.9rem] text-ink mb-10">Club in Action</h2>
          <Carousel data={cardData} showCarousel={true} cardsPerView={3} />
        </div>
      </section>

      <Footer />
    </>
  );
}