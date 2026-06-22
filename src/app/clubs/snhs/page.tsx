import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Users,
  Calendar,
  Trophy,
  Heart,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Progress } from "@/components/ui/progress";

export const metadata: Metadata = {
  title: "Science National Honor Society",
  description:
    "SNHS promotes scientific excellence, leadership, and community outreach through STEM education and service at Center Grove High School.",
};

const leadership = [
  { role: "President", name: "Arjun Patel", grade: "12th" },
  { role: "Vice President", name: "Sophia Chen", grade: "12th" },
  { role: "Secretary", name: "Marcus Johnson", grade: "11th" },
  { role: "Treasurer", name: "Priya Ramaswamy", grade: "11th" },
  { role: "Outreach Coordinator", name: "Ethan Williams", grade: "12th" },
  { role: "Faculty Advisor", name: "Ms. Sarah Henderson", grade: "" },
];

const upcomingEvents = [
  {
    day: "14",
    month: "FEB",
    name: "Elementary Science Lab Night",
    location: "CG Elementary Gymnasium",
    href: "/events/lab-night",
    isNext: true,
  },
  {
    day: "8",
    month: "MAR",
    name: "Spring STEM Fair",
    location: "Center Grove HS Gymnasium",
    href: "#",
  },
  {
    day: "5",
    month: "APR",
    name: "Regional Science Bowl",
    location: "Purdue University",
    href: "#",
  },
];

const galleryItems = [
  {
    label: "Lab Night 2024",
    sublabel: "Elementary outreach",
    aspect: "aspect-[16/9]",
    shade: "oklch(0.35 0.13 145)",
  },
  {
    label: "STEM Fair Prep",
    sublabel: "March 2024",
    aspect: "aspect-[3/4]",
    shade: "oklch(0.28 0.10 145)",
  },
  {
    label: "Science Bowl",
    sublabel: "Regional — 2nd Place",
    aspect: "aspect-square",
    shade: "oklch(0.22 0.07 145)",
  },
  {
    label: "Elementary Outreach",
    sublabel: "White River Elementary",
    aspect: "aspect-[16/9]",
    shade: "oklch(0.42 0.12 145)",
  },
  {
    label: "Award Ceremony",
    sublabel: "Chapter of Excellence 2024",
    aspect: "aspect-[3/4]",
    shade: "oklch(0.50 0.10 145)",
  },
  {
    label: "Induction Night",
    sublabel: "23 new members — Fall 2024",
    aspect: "aspect-square",
    shade: "oklch(0.30 0.09 145)",
  },
];

const achievements = [
  { label: "State Chapter of Excellence Award", year: "2024" },
  { label: "District Science Competition Champions", year: "2023 · 2024" },
  { label: "500+ Community Service Hours", year: "2023–24" },
  { label: "National Recognition — Third Consecutive Year", year: "2024" },
  { label: "STEM Outreach Partner: IPS School District", year: "Ongoing" },
];

const volunteerRoles = [
  {
    role: "Lab Night Station Leader",
    desc: "Guide elementary students through hands-on experiments on the night of the event. Training and materials provided.",
    commitment: "4 hrs / event",
    icon: Heart,
  },
  {
    role: "STEM Peer Tutor",
    desc: "Lead weekly peer tutoring sessions in biology, chemistry, or physics for struggling students.",
    commitment: "2 hrs / week",
    icon: Users,
  },
  {
    role: "Science Bowl Coach",
    desc: "Help prepare junior members for the regional Science Bowl competition with weekly practice sessions.",
    commitment: "Flexible",
    icon: Trophy,
  },
  {
    role: "Event Photographer",
    desc: "Document SNHS outreach events, competitions, and community activities for our digital record.",
    commitment: "Per event",
    icon: Calendar,
  },
];

const sponsors = [
  { tier: "Gold", name: "Greenwood Medical Group", desc: "Platinum partner since 2022" },
  { tier: "Silver", name: "INDY STEM Solutions", desc: "Supporting STEM education regionally" },
  { tier: "Silver", name: "Center Grove PTO", desc: "Community partner" },
];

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
      <section className="grain relative overflow-hidden" style={{ background: "oklch(0.22 0.07 145)" }}>
        {/* Photo mock with hatch */}
        <div className="photo-hatch absolute inset-0 opacity-60" style={{ background: "oklch(0.35 0.13 145)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-green-deep/90 via-green-deep/40 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-16 lg:pt-28 lg:pb-24">
          <div className="max-w-2xl">
            <p className="eyebrow text-white/50 mb-5">
              Center Grove High School · Student Organization
            </p>
            <h1 className="display text-[2.6rem] sm:text-[3.2rem] lg:text-[3.6rem] text-white mb-5 leading-[1.06]">
              Science National<br />Honor Society
            </h1>
            <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-xl">
              Promoting scientific excellence, responsible leadership, and
              meaningful community outreach through STEM education and service.
            </p>
            <div className="flex flex-wrap gap-5">
              {[
                { n: "85", l: "Members" },
                { n: "12", l: "Events Hosted" },
                { n: "500+", l: "Students Reached" },
                { n: "320", l: "Volunteer Hours" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-serif text-[2rem] text-white leading-none mb-1">
                    {s.n}
                  </p>
                  <p className="eyebrow text-white/40 text-[0.6rem]">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className="py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
            <div>
              <p className="eyebrow text-muted-foreground mb-6">Mission</p>
              <div className="space-y-4">
                {[
                  { label: "Founded", value: "2018" },
                  { label: "Chapter", value: "#1042" },
                  { label: "Meetings", value: "Tuesdays, 3:30 PM" },
                  { label: "Room", value: "Science Wing, 214" },
                  { label: "Faculty Advisor", value: "Ms. Henderson" },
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
                "Every experiment we run, every student we tutor, every
                elementary school we visit — is part of a larger mission to make
                science accessible to all."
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
                {/* Avatar initials placeholder */}
                <div
                  className="h-10 w-10 rounded-full flex items-center justify-center text-sm font-medium text-primary-foreground mb-4"
                  style={{ background: "oklch(0.35 0.13 145)" }}
                >
                  {l.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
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

          {/* Asymmetric photo grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className={`relative overflow-hidden rounded-lg photo-hatch ${item.aspect}`}
                style={{ background: item.shade }}
              >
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

      {/* ── ACHIEVEMENTS ── */}
      <section className="py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 items-start">
            <div>
              <p className="eyebrow text-muted-foreground mb-3">Recognition</p>
              <h2 className="display text-[1.9rem] text-ink">
                Achievements
              </h2>
            </div>
            <ul className="space-y-0">
              {achievements.map((a, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between py-4 border-b border-border last:border-0 gap-4"
                >
                  <div className="flex items-center gap-3">
                    <Trophy className="h-4 w-4 text-gold shrink-0" />
                    <span className="text-sm font-medium text-ink">
                      {a.label}
                    </span>
                  </div>
                  <span className="eyebrow text-[0.62rem] text-muted-foreground shrink-0">
                    {a.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── VOLUNTEER OPPORTUNITIES ── */}
      <section className="py-20 bg-muted">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-3">Volunteer</p>
          <h2 className="display text-[1.9rem] text-ink mb-3">
            Get Involved with SNHS
          </h2>
          <p className="text-muted-foreground text-sm mb-10 max-w-lg">
            SNHS volunteers are the engine behind every event. All skill levels
            welcome — we provide training and materials.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {volunteerRoles.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.role}
                  className="bg-white border border-border rounded-lg p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-green-ghost border border-green-pale">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <span className="eyebrow text-[0.6rem] text-muted-foreground">
                      {v.commitment}
                    </span>
                  </div>
                  <h3 className="font-medium text-ink text-sm mb-2">
                    {v.role}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <Link
            href="/events/lab-night"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-medium transition-all duration-150 hover:bg-green-deep"
          >
            Sign Up for Lab Night
            <ArrowRight className="h-4 w-4" />
          </Link>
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
                  <span className="font-serif text-[2rem] text-ink">$850</span>
                  <span className="text-sm text-muted-foreground">
                    of $2,000 goal
                  </span>
                </div>
                <Progress value={42.5} className="h-2 mb-3" />
                <p className="text-xs text-muted-foreground">
                  42% funded · 3 months remaining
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
                  href="mailto:shenderson@centergrove.k12.in.us"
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
                            : "oklch(0.88 0.012 145)",
                        color:
                          s.tier === "Gold"
                            ? "oklch(0.50 0.12 82)"
                            : "oklch(0.35 0.13 145)",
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
                  href="mailto:shenderson@centergrove.k12.in.us"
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
              href="/events/lab-night"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-medium transition-all hover:bg-green-deep"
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
