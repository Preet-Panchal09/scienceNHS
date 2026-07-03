import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Users,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Progress } from "@/components/ui/progress";
import {
  clubInfo,
  stats,
  leadership,
  upcomingEvents,
  sponsors,
  aboutGallery,
  fundraising,
} from "@/data/club-info";

export const metadata: Metadata = {
  title: "Science National Honor Society",
  description:
    "SNHS promotes scientific excellence, leadership, and community outreach through STEM education and service at Center Grove High School.",
};

export default function SNHSPage() {
  return (
    <>
      <Nav />

      {/* ── BREADCRUMB ── */}
      <div className="border-b border-border bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-3 flex items-center gap-2 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            ClubConnect
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">
            Science National Honor Society
          </span>
        </div>
      </div>

      {/* ── HERO ── */}
      <section className="bg-white pt-16 pb-16 lg:pt-24 lg:pb-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-muted-foreground mb-5">
              Center Grove High School · Student Organization
            </p>
            <h1 className="display text-[2.6rem] sm:text-[3.2rem] lg:text-[3.6rem] text-ink mb-5 leading-[1.06]">
              Science National<br />
              <span className="text-primary">Honor Society</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-xl">
              Promoting scientific excellence, responsible leadership, and
              meaningful community outreach through STEM education and service.
            </p>
            <div className="flex flex-wrap gap-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-[2rem] text-primary leading-none mb-1">
                    {s.value}
                  </p>
                  <p className="eyebrow text-muted-foreground text-[0.6rem]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Red divider */}
      <div className="h-1 bg-primary" />

      {/* ── MISSION ── */}
      <section className="py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
            <div>
              <p className="eyebrow text-muted-foreground mb-6">Mission</p>
              <div className="space-y-4">
                {[
                  { label: "Founded",        value: clubInfo.founded },
                  { label: "Chapter",        value: clubInfo.chapter },
                  { label: "Meetings",       value: `${clubInfo.meetingDay}, ${clubInfo.meetingTime}` },
                  { label: "Room",           value: clubInfo.room },
                  { label: "Faculty Advisor", value: clubInfo.sponsor },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between py-2.5 border-b border-border last:border-0"
                  >
                    <span className="eyebrow text-[0.65rem] text-muted-foreground">
                      {row.label}
                    </span>
                    <span className="text-sm font-medium text-ink">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <blockquote className="display text-[1.7rem] lg:text-[2rem] text-ink leading-[1.2] mb-8">
                &quot;Every experiment we run, every student we tutor, every
                elementary school we visit — is part of a larger mission to make
                science accessible to all.&quot;
              </blockquote>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The Science National Honor Society at Center Grove High School
                connects high-achieving science students with real-world
                opportunities to serve, lead, and inspire. Members participate
                in STEM outreach events at local elementary schools, coach
                science competition teams, and run peer tutoring programs for
                students who need support.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We believe scientific literacy is a community responsibility.
                Our chapter doesn&apos;t just recognize excellence — it puts
                that excellence to work.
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
            2024–25 Leadership
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {leadership.map((l) => (
              <div
                key={l.name}
                className="bg-white border border-border rounded-lg p-5"
              >
                <div
                  className="relative h-10 w-10 rounded-full overflow-hidden flex items-center justify-center text-sm font-medium text-primary-foreground mb-4 shrink-0"
                  style={{ background: "#c8102e" }}
                >
                  {l.image ? (
                    <Image src={l.image} alt={l.name} fill className="object-cover object-top" />
                  ) : (
                    l.name.split(" ").map((n) => n[0]).join("").slice(0, 2)
                  )}
                </div>
                <p className="font-medium text-ink text-sm mb-0.5">{l.name}</p>
                <p className="eyebrow text-[0.62rem] text-muted-foreground mb-1">
                  {l.role}
                </p>
                {l.grade && (
                  <p className="text-xs text-muted-foreground">{l.grade} Year</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING EVENTS ── */}
      <section className="py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="eyebrow text-muted-foreground mb-3">Calendar</p>
              <h2 className="display text-[1.9rem] text-ink">
                Upcoming Events
              </h2>
            </div>
          </div>

          <div className="space-y-3">
            {upcomingEvents.map((e) => (
              <Link
                key={e.name}
                href={e.href}
                className="group flex items-center gap-6 p-5 bg-white border border-border rounded-lg hover:border-primary/30 hover:shadow-sm transition-all duration-200"
              >
                {/* Date */}
                <div className="text-center w-14 shrink-0">
                  <p className="font-serif text-[1.9rem] text-ink leading-none">
                    {e.day}
                  </p>
                  <p className="eyebrow text-[0.6rem] text-muted-foreground">
                    {e.month}
                  </p>
                </div>
                <div className="h-10 w-px bg-border shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-ink text-sm mb-1">{e.name}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Users className="h-3 w-3" /> {e.location}
                  </p>
                </div>
                {e.isNext && (
                  <span className="shrink-0 text-[0.65rem] font-medium px-2.5 py-1 rounded-full bg-green-ghost text-green-dark border border-green-pale">
                    Next Event
                  </span>
                )}
                <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-150" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTO GALLERY ── */}
      <section className="py-20 bg-muted">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-3">Gallery</p>
          <h2 className="display text-[1.9rem] text-ink mb-10">
            Club in Action
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {aboutGallery.map((item, i) => (
              <div
                key={i}
                className={`relative overflow-hidden rounded-lg ${item.image ? "" : "photo-hatch"} ${item.aspect}`}
                style={{ background: item.shade }}
              >
                {item.image && (
                  <Image src={item.image} alt={item.label} fill className="object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-4">
                  <p className="text-white text-xs font-medium leading-snug">
                    {item.label}
                  </p>
                  <p className="eyebrow text-white/50 text-[0.55rem] mt-0.5">
                    {item.sublabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FUNDRAISING / SUPPORT ── */}
      <section className="py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 items-start">
            {/* Progress + info */}
            <div>
              <p className="eyebrow text-muted-foreground mb-3">Support</p>
              <h2 className="display text-[1.9rem] text-ink mb-5">
                Fundraising This Year
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-lg">
                SNHS fundraising supports STEM outreach supplies, competition
                entry fees, and educational programming. All fundraising is
                conducted through approved Center Grove school channels.
              </p>

              {/* Progress */}
              <div className="bg-white border border-border rounded-lg p-6 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-ink">
                    STEM Outreach Fund
                  </p>
                  <p className="eyebrow text-[0.65rem] text-muted-foreground">
                    2024–25
                  </p>
                </div>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="font-serif text-[2rem] text-ink">${fundraising.raised.toLocaleString()}</span>
                  <span className="text-sm text-muted-foreground">
                    of ${fundraising.goal.toLocaleString()} goal
                  </span>
                </div>
                <Progress value={(fundraising.raised / fundraising.goal) * 100} className="h-2 mb-3" />
                <p className="text-xs text-muted-foreground">
                  {Math.round((fundraising.raised / fundraising.goal) * 100)}% funded · {fundraising.note}
                </p>
              </div>

              <div className="bg-green-ghost border border-green-pale rounded-lg p-5">
                <p className="text-sm font-medium text-ink mb-2">
                  How to Support SNHS
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  SNHS fundraising is conducted exclusively through approved
                  Center Grove Community Schools channels. To support this
                  chapter, please contact the school office or faculty advisor
                  directly for current fundraising opportunities.
                </p>
                <a
                  href={`mailto:${clubInfo.email}`}
                  className="inline-flex items-center gap-1.5 text-xs text-primary font-medium hover:underline"
                >
                  Contact Ms. Henderson
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Sponsors */}
            <div>
              <p className="eyebrow text-muted-foreground mb-6">Sponsors</p>
              <div className="space-y-3">
                {sponsors.map((s) => (
                  <div
                    key={s.name}
                    className="flex items-center gap-4 p-4 bg-white border border-border rounded-lg"
                  >
                    <div
                      className="h-9 w-9 rounded-md shrink-0 flex items-center justify-center text-[0.6rem] font-bold"
                      style={{
                        background:
                          s.tier === "Gold"
                            ? "oklch(0.90 0.08 82)"
                            : "#e8e8e8",
                        color:
                          s.tier === "Gold"
                            ? "oklch(0.50 0.12 82)"
                            : "#c8102e",
                      }}
                    >
                      {s.tier[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink">{s.name}</p>
                      <p className="text-xs text-muted-foreground">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 border border-dashed border-border rounded-lg text-center">
                <p className="text-xs text-muted-foreground mb-2">
                  Interested in sponsoring SNHS?
                </p>
                <a
                  href={`mailto:${clubInfo.email}`}
                  className="text-xs text-primary font-medium hover:underline"
                >
                  Contact the faculty advisor
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 bg-paper">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="display text-[1.6rem] text-ink mb-2">
              Ready to get involved?
            </h2>
            <p className="text-sm text-muted-foreground">
              Join us at Lab Night on February 14th, or reach out to an SNHS
              officer.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/events/elementary-science-lab-night"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold transition-all hover:bg-red-700"
            >
              View Lab Night
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-md border border-border text-sm font-medium text-foreground transition-all hover:bg-muted"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to ClubConnect
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
