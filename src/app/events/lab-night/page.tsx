import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronRight,
  Calendar,
  Clock,
  MapPin,
  Users,
  FlaskConical,
  Zap,
  Layers,
  Rocket,
  Cog,
  GraduationCap,
  Heart,
  Building2,
} from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { VolunteerForm } from "@/components/volunteer-form";

export const metadata: Metadata = {
  title: "Elementary Science Lab Night",
  description:
    "Center Grove SNHS hosts elementary students for hands-on science experiments on February 14, 2025. Sign up to volunteer.",
};

const activities = [
  {
    icon: FlaskConical,
    name: "Slime Lab",
    concept: "Polymer Science",
    grades: "K–5",
    description:
      "Students combine glue, borax, and water to create non-Newtonian fluids, exploring how polymer chains form and behave.",
    color: "oklch(0.35 0.13 145)",
    lightColor: "oklch(0.94 0.010 145)",
    textColor: "oklch(0.26 0.018 145)",
  },
  {
    icon: Zap,
    name: "Elephant Toothpaste",
    concept: "Chemical Reactions",
    grades: "3–5",
    description:
      "A dramatic decomposition of hydrogen peroxide catalyzed by yeast — one of the night's most popular and visually exciting stations.",
    color: "oklch(0.72 0.15 82)",
    lightColor: "oklch(0.95 0.05 82)",
    textColor: "oklch(0.45 0.10 82)",
  },
  {
    icon: Layers,
    name: "Density Towers",
    concept: "Liquid Density",
    grades: "K–3",
    description:
      "Students layer seven liquids of different densities — honey, corn syrup, dish soap, water, vegetable oil, rubbing alcohol, and lamp oil — into a rainbow tower.",
    color: "oklch(0.50 0.14 145)",
    lightColor: "oklch(0.92 0.012 145)",
    textColor: "oklch(0.30 0.10 145)",
  },
  {
    icon: Rocket,
    name: "Balloon Rockets",
    concept: "Newton's Laws",
    grades: "2–5",
    description:
      "Learning Newton's Third Law firsthand: students thread a balloon onto a string and watch thrust propel it across the gymnasium.",
    color: "oklch(0.28 0.10 145)",
    lightColor: "oklch(0.94 0.010 145)",
    textColor: "oklch(0.26 0.018 145)",
  },
  {
    icon: Cog,
    name: "Build a Catapult",
    concept: "Engineering Principles",
    grades: "3–5",
    description:
      "An engineering challenge: students design, build, and test a mini popsicle-stick catapult, then iterate based on launch distance.",
    color: "oklch(0.22 0.07 145)",
    lightColor: "oklch(0.94 0.010 145)",
    textColor: "oklch(0.26 0.018 145)",
  },
];

const goals = [
  {
    icon: GraduationCap,
    title: "Spark Early STEM Interest",
    desc: "Expose elementary students to the excitement of science before preconceptions form. Research shows that interest in STEM solidifies before middle school.",
  },
  {
    icon: Building2,
    title: "Build Community Bridges",
    desc: "Connect Center Grove High School with the elementary schools that feed into it — building relationships that follow students through graduation.",
  },
  {
    icon: Heart,
    title: "Develop Student Leaders",
    desc: "Give SNHS members real teaching experience, public speaking skills, and the satisfaction of mentoring younger students.",
  },
];

const impact = [
  { value: "150+", label: "Students Expected", sub: "From 3 partner schools" },
  { value: "25", label: "SNHS Volunteers", sub: "Trained station leaders" },
  { value: "5", label: "Experiments", sub: "Hands-on stations" },
  { value: "3", label: "Partner Schools", sub: "Within the district" },
];

const timeline = [
  { time: "5:00 PM", label: "Doors Open — Registration & Welcome" },
  { time: "5:15 PM", label: "Opening Remarks by SNHS President" },
  { time: "5:30 PM", label: "Station Rotations Begin (4 rotations)" },
  { time: "7:00 PM", label: "Free Exploration & Bonus Demos" },
  { time: "7:45 PM", label: "Closing Ceremony — Certificates & Prizes" },
  { time: "8:00 PM", label: "Event Concludes" },
];

export default function LabNightPage() {
  return (
    <>
      <Nav />

      {/* ── BREADCRUMB ── */}
      <div className="border-b border-border bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-3 flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
          <Link href="/" className="hover:text-foreground transition-colors">
            ClubConnect
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link
            href="/clubs/snhs"
            className="hover:text-foreground transition-colors"
          >
            Science NHS
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">Lab Night</span>
        </div>
      </div>

      {/* ── EVENT HERO ── */}
      <section className="grain relative overflow-hidden bg-green-deep">
        {/* Background pattern */}
        <div className="photo-hatch absolute inset-0 opacity-30" style={{ background: "oklch(0.35 0.13 145)" }} />
        <div className="absolute inset-0 bg-gradient-to-br from-green-deep via-green-deep/90 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-14 lg:pt-24 lg:pb-20">
          <div className="max-w-3xl">
            {/* Status badge */}
            <div className="flex items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/20 border border-gold/30 text-gold text-xs font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Open for Volunteers
              </span>
            </div>

            <p className="eyebrow text-white/40 mb-4">
              Annual Outreach Event · Science National Honor Society
            </p>
            <h1 className="display text-[2.4rem] sm:text-[3rem] lg:text-[3.4rem] text-white mb-6 leading-[1.06]">
              Elementary School<br />
              Science Lab Night
            </h1>

            {/* Event meta */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 mb-8">
              {[
                { icon: Calendar, text: "Friday, February 14, 2025" },
                { icon: Clock, text: "5:00 PM – 8:00 PM" },
                {
                  icon: MapPin,
                  text: "Center Grove Elementary Gymnasium",
                },
                { icon: Users, text: "Open to K–5 Students" },
              ].map((item) => (
                <span
                  key={item.text}
                  className="flex items-center gap-2 text-white/70 text-sm"
                >
                  <item.icon className="h-4 w-4 text-white/40 shrink-0" />
                  {item.text}
                </span>
              ))}
            </div>

            <Link
              href="#volunteer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-md bg-white text-ink text-sm font-medium transition-all duration-150 hover:bg-green-pale"
            >
              Sign Up to Volunteer
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section className="py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 items-start">
            <div>
              <p className="eyebrow text-muted-foreground mb-5">Overview</p>
              <p className="display text-[1.8rem] text-ink leading-[1.2] mb-6">
                Elementary School Science Lab Night is where curiosity meets hands-on discovery.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Each February, SNHS members transform the elementary school
                gymnasium into a working science laboratory. Elementary students
                from across the Center Grove district rotate through five
                experiment stations led by trained high school volunteers.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The goal isn&apos;t just cool experiments — it&apos;s building
                relationships between students and the science that will shape
                their world. Many of our SNHS volunteers say Lab Night is the
                single most meaningful event of their high school career.
              </p>
            </div>

            {/* Timeline */}
            <div>
              <p className="eyebrow text-muted-foreground mb-5">
                Event Schedule
              </p>
              <div className="space-y-0">
                {timeline.map((t, i) => (
                  <div
                    key={i}
                    className="flex gap-4 pb-5 last:pb-0 relative"
                  >
                    {/* Vertical line */}
                    {i < timeline.length - 1 && (
                      <div className="absolute left-[3.25rem] top-5 bottom-0 w-px bg-border" />
                    )}
                    <p
                      className="font-mono text-xs text-muted-foreground w-12 shrink-0 pt-0.5"
                    >
                      {t.time.split(" ")[0]}
                      <span className="block text-[0.55rem] text-muted-foreground/60">
                        {t.time.split(" ")[1]}
                      </span>
                    </p>
                    <div className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0 relative z-10" />
                    <p className="text-sm text-ink leading-relaxed">{t.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ACTIVITIES ── */}
      <section className="py-20 bg-muted">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-3">Experiments</p>
          <h2 className="display text-[1.9rem] text-ink mb-10">
            5 Hands-On Stations
          </h2>

          {/* Bento-style grid — varied sizes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activities.map((act, i) => {
              const Icon = act.icon;
              const isWide = i === 0; // First card spans 2 columns on lg
              return (
                <div
                  key={act.name}
                  className={`bg-white border border-border rounded-lg p-6 ${
                    isWide ? "lg:col-span-2" : ""
                  }`}
                >
                  {/* Icon */}
                  <div
                    className="inline-flex items-center justify-center h-10 w-10 rounded-lg mb-5"
                    style={{ background: act.lightColor }}
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: act.textColor }}
                    />
                  </div>

                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-serif text-[1.1rem] text-ink leading-snug">
                      {act.name}
                    </h3>
                    <span
                      className="eyebrow text-[0.58rem] px-2 py-0.5 rounded shrink-0 mt-0.5"
                      style={{
                        background: act.lightColor,
                        color: act.textColor,
                      }}
                    >
                      Grades {act.grades}
                    </span>
                  </div>

                  <p className="eyebrow text-[0.62rem] text-muted-foreground mb-3">
                    {act.concept}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {act.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── EDUCATIONAL GOALS ── */}
      <section className="py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-3">Purpose</p>
          <h2 className="display text-[1.9rem] text-ink mb-10">
            Educational Goals
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {goals.map((g) => {
              const Icon = g.icon;
              return (
                <div key={g.title} className="relative pl-6 border-l-2 border-green-pale">
                  <div className="flex items-center gap-2 mb-3">
                    <Icon className="h-4 w-4 text-primary" />
                    <h3 className="font-medium text-ink text-sm">{g.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {g.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY IMPACT ── */}
      <section className="py-20" style={{ background: "oklch(0.22 0.07 145)" }}>
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-white/40 mb-3">Impact</p>
          <h2 className="display text-[1.9rem] text-white mb-12">
            By the Numbers
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impact.map((item) => (
              <div key={item.label}>
                <p
                  className="font-serif text-[2.8rem] text-white leading-none mb-1.5"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {item.value}
                </p>
                <p className="text-white/90 text-sm font-medium mb-0.5">
                  {item.label}
                </p>
                <p className="eyebrow text-white/40 text-[0.6rem]">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VOLUNTEER SIGNUP ── */}
      <section id="volunteer" className="py-20 bg-muted">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20 items-start">
            {/* Left: info */}
            <div>
              <p className="eyebrow text-muted-foreground mb-3">
                Sign Up
              </p>
              <h2 className="display text-[1.9rem] text-ink mb-5">
                Volunteer for<br />Lab Night
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                SNHS needs 25 trained station leaders for Lab Night. All
                current CGHS students are eligible — no science background
                required. We provide all materials, training, and a
                pre-event walkthrough on February 12th.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: "Training Provided",
                    desc: "Pre-event training session on Feb 12th, 3:30–5:00 PM.",
                  },
                  {
                    title: "All Materials Supplied",
                    desc: "SNHS provides every supply for your assigned station.",
                  },
                  {
                    title: "Service Hours",
                    desc: "Counts toward community service requirements.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-4 p-4 bg-white rounded-lg border border-border"
                  >
                    <div className="h-5 w-5 rounded-full bg-green-ghost border border-green-pale flex items-center justify-center shrink-0 mt-0.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink mb-0.5">
                        {item.title}
                      </p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: form */}
            <div className="bg-white border border-border rounded-lg p-5 sm:p-7 lg:p-8">
              <p className="font-medium text-ink mb-1">Register Your Interest</p>
              <p className="text-xs text-muted-foreground mb-6">
                An SNHS officer will confirm your spot and station assignment
                by February 10th.
              </p>
              <VolunteerForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── BACK NAV ── */}
      <section className="py-12 border-t border-border bg-paper">
        <div className="mx-auto max-w-7xl px-6 flex flex-wrap gap-3">
          <Link
            href="/clubs/snhs"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-md border border-border text-sm text-foreground transition-all hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to SNHS
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-md text-sm text-muted-foreground transition-all hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            ClubConnect Home
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
