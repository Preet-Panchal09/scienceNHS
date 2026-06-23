import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Users, FlaskConical, BookOpen } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Progress } from "@/components/ui/progress";

const stats = [
  { value: "117", label: "Active Members" },
  { value: "12", label: "Events Hosted" },
  { value: "500+", label: "Students Reached" },
  { value: "320", label: "Volunteer Hours" },
];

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
];

export default function HomePage() {
  return (
    <>
      <Nav />

      {/* ── HERO ── */}
      <section className="grain relative overflow-hidden" style={{ background: "oklch(0.22 0.07 145)" }}>
        <div className="photo-hatch absolute inset-0 opacity-25" style={{ background: "oklch(0.35 0.13 145)" }} />
        <div className="absolute inset-0 bg-gradient-to-br from-green-deep via-green-deep/80 to-transparent" />

        {/* Large background monogram */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 font-serif text-[22rem] font-normal leading-none select-none pointer-events-none hidden lg:block"
          style={{ color: "oklch(0.30 0.09 145)", right: "-2rem" }}
          aria-hidden
        >
          S
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-16 lg:pt-28 lg:pb-24">
          <div className="max-w-2xl">
            <p className="eyebrow text-white/40 mb-5">
              Center Grove High School · Chapter #1042 · Est. 2024
            </p>
            <h1 className="display text-[2rem] sm:text-[3.4rem] lg:text-[4rem] text-white mb-6 leading-[1.05]">
              Science National<br />
              Honor Society
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-lg">
              Recognizing excellence in science and providing CGHS students
              with opportunities to lead, serve, and share their passion for
              science with the broader community.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-md bg-white text-ink text-sm font-medium transition-all duration-150 hover:bg-green-pale"
              >
                View Events
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/donate"
                className="inline-flex items-center h-11 px-6 rounded-md border border-white/20 text-white/80 text-sm font-medium transition-all duration-150 hover:border-white/40 hover:text-white hover:bg-white/10"
              >
                Support SNHS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="bg-green-deep py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p
                  className="font-serif text-[2.6rem] text-white leading-none mb-1.5"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {s.value}
                </p>
                <p className="eyebrow text-white/45 text-[0.65rem]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section className="py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-3">Mission</p>
          <h2 className="display text-[2rem] text-ink mb-12 max-w-lg">
            Science as a responsibility — not just a subject.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="relative pl-6 border-l-2 border-green-pale">
                  <div className="flex items-center gap-2 mb-3">
                    <Icon className="h-4 w-4 text-primary" />
                    <h3 className="font-medium text-ink text-sm">{p.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── NEXT EVENT FEATURE ── */}
      <section className="py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-10">Next Event</p>

          <Link href="/events/lab-night" className="group block">
            <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] border border-border rounded-lg overflow-hidden bg-white hover:border-primary/30 hover:shadow-sm transition-all duration-200">
              {/* Date panel */}
              <div
                className="relative flex flex-col justify-between p-6 sm:p-8 lg:p-10 photo-hatch"
                style={{ background: "oklch(0.35 0.13 145)" }}
              >
                <div>
                  <p className="eyebrow text-white/40 text-[0.6rem] mb-6">
                    Outreach Event
                  </p>
                  <div>
                    <p className="font-serif text-[3.5rem] sm:text-[5rem] text-white leading-none mb-1">
                      14
                    </p>
                    <p className="eyebrow text-white/60">February 2025</p>
                  </div>
                </div>
                <div className="mt-8">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/20 border border-gold/30 text-gold text-xs font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    Open for Volunteers
                  </span>
                </div>
              </div>

              {/* Info panel */}
              <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <h2 className="display text-[1.7rem] text-ink mb-4 leading-[1.15]">
                    Elementary School<br />Science Lab Night
                  </h2>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-md">
                    SNHS members transform the elementary school gymnasium into
                    a working science lab — hosting 150+ elementary students
                    through hands-on experiments in polymer science, chemical
                    reactions, density, and engineering.
                  </p>
                  <div className="flex flex-col gap-2 mb-8">
                    {[
                      { icon: Calendar, text: "Friday, February 14 · 5:00–8:00 PM" },
                      { icon: MapPin, text: "Center Grove Elementary Gymnasium" },
                      { icon: Users, text: "150+ Students Expected · 25 Volunteers Needed" },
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

      {/* ── SUPPORT / FUNDRAISING PREVIEW ── */}
      <section className="py-24 border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-20 items-center">
            <div>
              <p className="eyebrow text-muted-foreground mb-4">Support</p>
              <h2 className="display text-[2rem] text-ink mb-5 leading-[1.1]">
                Help fund STEM outreach<br />in our community.
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-lg">
                Every dollar raised supports Lab Night supplies, outreach
                materials, and tutoring resources for students across the
                Center Grove district.
              </p>
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-md bg-primary text-primary-foreground text-sm font-medium transition-all duration-150 hover:bg-green-deep"
              >
                Support SNHS
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Progress card */}
            <div className="bg-white border border-border rounded-lg p-7">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-ink">STEM Outreach Fund</p>
                <p className="eyebrow text-[0.62rem] text-muted-foreground">2024–25</p>
              </div>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="font-serif text-[2.4rem] text-ink leading-none">$850</span>
                <span className="text-sm text-muted-foreground">of $2,000 goal</span>
              </div>
              <Progress value={42.5} className="h-2 mb-3" />
              <p className="text-xs text-muted-foreground mb-6">
                42% funded · $1,150 remaining
              </p>
              <div className="space-y-2.5 pt-4 border-t border-border">
                {[
                  { amount: "$10", desc: "Supplies for 2 Lab Night students" },
                  { amount: "$25", desc: "Full experiment kit for one station" },
                  { amount: "$50", desc: "Outreach supplies for one station" },
                ].map((t) => (
                  <div key={t.amount} className="flex items-center gap-3">
                    <span className="font-mono text-xs font-medium text-primary w-8">
                      {t.amount}
                    </span>
                    <span className="text-xs text-muted-foreground">{t.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
