"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Calendar, MapPin, Users, FlaskConical, BookOpen } from "lucide-react"
import Image from "next/image"
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid"
import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { clubInfo, upcomingEvents } from "@/data/club-info"
import { homeGallery } from "@/data/home-gallery"
import BentoLightbox from "@/components/bento-gallery-client"

const pillars = [
  {
    icon: FlaskConical,
    title: "Scientific Outreach",
    desc: "Members run outreach events at local elementary and middle schools — science fairs, lab nights, and hands-on activities that foster a love for science in younger students.",
  },
  {
    icon: BookOpen,
    title: "Peer Tutoring",
    desc: "Students both receive help and tutor others in biology, chemistry, and physics — deepening engagement and interest in science courses across CGHS.",
  },
  {
    icon: Users,
    title: "Leadership & Scholarships",
    desc: "SNHS develops leadership through organizing events and community service initiatives, and provides access to scholarship opportunities for dedicated members.",
  },
]

export default function HomePage() {
  const [activeBentoIndex, setActiveBentoIndex] = useState<number | null>(null)
  const nextEvent = upcomingEvents.find(e => e.isNext)

  // Bento grid layout: 9x9 fixed grid with specific image placements
  // Only use first 4 images from gallery
  const bentoImages = homeGallery.slice(0, 4).map((slide, index) => ({
    ...slide,
    gridColumnStart: index === 0 ? 1 : index === 1 ? 6 : index === 2 ? 1 : 6,
    gridColumnSpan:  index === 0 ? 5 : index === 1 ? 4 : index === 2 ? 5 : 4,
    gridRowStart:    index === 0 ? 1 : index === 1 ? 1 : index === 2 ? 5 : 6,
    gridRowSpan:     index === 0 ? 4 : index === 1 ? 5 : index === 2 ? 5 : 4,
  }))

  const activeBentoImage =
    activeBentoIndex !== null ? bentoImages[activeBentoIndex] : null

  return (
    <>
      <Nav />

      {/* ── HERO ── */}
      <section className="bg-white pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-muted-foreground mb-5">
              {clubInfo.school} · Chapter {clubInfo.chapter} · Est. {clubInfo.founded}
            </p>
            <h1 className="display text-[2.4rem] sm:text-[3.4rem] lg:text-[4rem] text-ink mb-6 leading-[1.05]">
              Welcome to{" "}
              <span className="text-primary">{clubInfo.shortName}</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4 max-w-lg">
              We are {clubInfo.school}&apos;s {clubInfo.name} —
              a community of students passionate about science and committed to
              sharing that passion with others.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10 max-w-lg">
              Whether you&apos;re a prospective member, a parent, or just curious
              about what we do — you&apos;re in the right place.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-white text-sm font-semibold transition-all duration-150 hover:bg-red-700"
              >
                View Events
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/donate"
                className="inline-flex items-center h-11 px-6 rounded-full border-2 border-foreground text-foreground text-sm font-semibold transition-all duration-150 hover:bg-foreground hover:text-white"
              >
                Support {clubInfo.shortName}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PHOTO BENTO GRID (9x9 Fixed Grid) ── */}
      <section className="bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
          <BentoGrid className="gap-2 lg:gap-3 aspect-[9/7] min-h-[500px]">
            {bentoImages.map((slide, index) => (
              <BentoCard
                key={slide.image}
                name={slide.label}
                background={
                  <Image
                    src={slide.image}
                    alt={slide.label}
                    fill
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    priority={slide.label === homeGallery[0].label}
                  />
                }
                description={slide.sublabel}
                overlayPosition="bottom"
                gridColumnStart={slide.gridColumnStart}
                gridColumnSpan={slide.gridColumnSpan}
                gridRowStart={slide.gridRowStart}
                gridRowSpan={slide.gridRowSpan}
                onImageClick={() => setActiveBentoIndex(index)}
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section className="py-24 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-primary mb-3">Our Mission</p>
          <h2 className="display text-[2rem] text-ink mb-12 max-w-lg">
            Science as a responsibility — not just a subject.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((p) => {
              const Icon = p.icon
              return (
                <div key={p.title} className="relative pl-6 border-l-2 border-secondary">
                  <div className="flex items-center gap-2 mb-3">
                    <Icon className="h-4 w-4 text-primary" />
                    <h3 className="font-medium text-ink text-sm">{p.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── NEXT EVENT FEATURE ── */}
      {nextEvent && (
        <section className="py-24 bg-muted">
          <div className="mx-auto max-w-7xl px-6">
            <p className="eyebrow text-primary mb-10">Next Event</p>

            <Link href={nextEvent.href} className="group block">
              <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] border border-border rounded-2xl overflow-hidden bg-white hover:border-primary/30 hover:shadow-md transition-all duration-200">
                {/* Date panel */}
                <div
                  className="relative flex flex-col justify-between p-6 sm:p-8 lg:p-10"
                  style={{ background: "#c8102e" }}
                >
                  <div>
                    <p className="eyebrow text-white/40 text-[0.6rem] mb-6">
                      Outreach Event
                    </p>
                    <div>
                      <p className="font-serif text-[3.5rem] sm:text-[5rem] text-white leading-none mb-1">
                        {nextEvent.day}
                      </p>
                      <p className="eyebrow text-white/60">{nextEvent.month} {nextEvent.year}</p>
                    </div>
                  </div>
                </div>

                {/* Info panel */}
                <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <h2 className="display text-[1.7rem] text-ink mb-4 leading-[1.15]">
                      {nextEvent.name}
                    </h2>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-md">
                      {nextEvent.description}
                    </p>
                    <div className="flex flex-col gap-2 mb-8">
                      {[
                        { icon: Calendar, text: `${nextEvent.day} ${nextEvent.month}, ${nextEvent.year} · ${nextEvent.time}` },
                        { icon: MapPin, text: nextEvent.location },
                      ].map((item) => (
                        <p
                          key={item.text}
                          className="flex items-center gap-2 text-xs text-muted-foreground"
                        >
                          <item.icon className="h-3.5 w-3.5 shrink-0 text-primary/60" />
                          {item.text}
                        </p>
                      ))}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm text-primary font-medium">
                    View full event details
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-150" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}
      <Footer />
            <BentoLightbox image={activeBentoImage} onClose={() => setActiveBentoIndex(null)} />
    </>
  )
}