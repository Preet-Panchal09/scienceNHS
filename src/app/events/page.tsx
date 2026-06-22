import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Users, Clock } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming Science NHS events — outreach nights, science competitions, and community programming at Center Grove.",
};

const upcoming = [
  {
    id: "lab-night",
    day: "14",
    month: "Feb",
    year: "2025",
    name: "Elementary School Science Lab Night",
    type: "Outreach",
    location: "Center Grove Elementary Gymnasium",
    time: "5:00 – 8:00 PM",
    volunteers: "25 spots open",
    description:
      "SNHS members host 150+ elementary students through five hands-on science stations — from polymer slime to rocket propulsion. The biggest outreach event of our year.",
    href: "/events/lab-night",
    featured: true,
  },
  {
    id: "stem-fair",
    day: "8",
    month: "Mar",
    year: "2025",
    name: "Spring STEM Fair",
    type: "Competition",
    location: "Center Grove HS Gymnasium",
    time: "9:00 AM – 3:00 PM",
    volunteers: null,
    description:
      "SNHS members present original research and science projects to a panel of judges from local universities and industry partners.",
    href: "#",
  },
  {
    id: "science-bowl",
    day: "5",
    month: "Apr",
    year: "2025",
    name: "Regional Science Bowl",
    type: "Competition",
    location: "Purdue University · West Lafayette",
    time: "8:00 AM – 5:00 PM",
    volunteers: null,
    description:
      "The SNHS competition team faces off against Indiana's top school science programs in this fast-paced quiz competition covering all STEM disciplines.",
    href: "#",
  },
];

const past = [
  {
    name: "Fall Member Induction Night",
    date: "Sep 12, 2024",
    type: "Internal",
    note: "23 new members inducted",
  },
  {
    name: "White River Elementary Outreach",
    date: "Oct 22, 2024",
    type: "Outreach",
    note: "80 students · 3 experiments",
  },
  {
    name: "State STEM Competition",
    date: "Nov 9, 2024",
    type: "Competition",
    note: "2nd place — Chemistry division",
  },
  {
    name: "District Science Fair Judging",
    date: "Dec 5, 2024",
    type: "Community",
    note: "8 SNHS judges participated",
  },
];

const typeColors: Record<string, { bg: string; text: string }> = {
  Outreach: { bg: "oklch(0.94 0.010 145)", text: "oklch(0.35 0.13 145)" },
  Competition: { bg: "oklch(0.90 0.08 82)", text: "oklch(0.45 0.12 82)" },
  Internal: { bg: "oklch(0.95 0.008 145)", text: "oklch(0.50 0.020 145)" },
  Community: { bg: "oklch(0.92 0.006 200)", text: "oklch(0.40 0.08 200)" },
};

export default function EventsPage() {
  return (
    <>
      <Nav />

      {/* ── HEADER ── */}
      <section className="border-b border-border bg-paper py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-4">Calendar</p>
          <h1 className="display text-[2rem] sm:text-[2.6rem] lg:text-[3.2rem] text-ink mb-4 leading-[1.08]">
            SNHS Events
          </h1>
          <p className="text-muted-foreground max-w-lg leading-relaxed">
            From elementary school outreach nights to regional science
            competitions — here&apos;s what Science NHS has coming up in
            2024–25.
          </p>
        </div>
      </section>

      {/* ── UPCOMING EVENTS ── */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-8">Upcoming</p>

          <div className="space-y-5">
            {upcoming.map((event) => (
              <Link
                key={event.id}
                href={event.href}
                className={`group block border border-border rounded-lg overflow-hidden bg-white hover:border-primary/30 hover:shadow-sm transition-all duration-200 ${
                  event.href === "#" ? "pointer-events-none opacity-60" : ""
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-[180px_1fr_auto] items-stretch">
                  {/* Date block */}
                  <div
                    className="flex flex-row lg:flex-col items-center lg:items-start justify-start gap-3 lg:gap-0 px-6 py-5 lg:py-7 border-b lg:border-b-0 lg:border-r border-border"
                    style={
                      event.featured
                        ? { background: "oklch(0.94 0.010 145)" }
                        : {}
                    }
                  >
                    <div>
                      <p className="font-serif text-[2rem] sm:text-[2.8rem] text-ink leading-none">
                        {event.day}
                      </p>
                      <p className="eyebrow text-[0.62rem] text-muted-foreground">
                        {event.month} {event.year}
                      </p>
                    </div>
                    <span
                      className="text-[0.62rem] font-medium px-2.5 py-1 rounded-full lg:mt-4"
                      style={{
                        background:
                          typeColors[event.type]?.bg ?? "oklch(0.94 0.010 145)",
                        color:
                          typeColors[event.type]?.text ??
                          "oklch(0.35 0.13 145)",
                      }}
                    >
                      {event.type}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="px-6 py-6 lg:py-7">
                    <h2 className="font-serif text-[1.2rem] text-ink mb-3 leading-snug">
                      {event.name}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 max-w-2xl">
                      {event.description}
                    </p>
                    <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                      {[
                        { icon: Clock, text: event.time },
                        { icon: MapPin, text: event.location },
                        ...(event.volunteers
                          ? [{ icon: Users, text: event.volunteers }]
                          : []),
                      ].map((item) => (
                        <span
                          key={item.text}
                          className="flex items-center gap-1.5 text-xs text-muted-foreground"
                        >
                          <item.icon className="h-3.5 w-3.5 shrink-0" />
                          {item.text}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Arrow */}
                  {event.href !== "#" && (
                    <div className="hidden lg:flex items-center justify-center w-14 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform duration-150" />
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PAST EVENTS ── */}
      <section className="py-16 bg-muted border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-8">Past Events · 2024</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {past.map((e) => (
              <div
                key={e.name}
                className="flex items-start justify-between gap-4 p-5 bg-white border border-border rounded-lg"
              >
                <div>
                  <p className="text-sm font-medium text-ink mb-0.5">{e.name}</p>
                  <p className="text-xs text-muted-foreground">{e.note}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs text-muted-foreground mb-1">{e.date}</p>
                  <span
                    className="text-[0.58rem] font-medium px-2 py-0.5 rounded"
                    style={{
                      background:
                        typeColors[e.type]?.bg ?? "oklch(0.94 0.010 145)",
                      color:
                        typeColors[e.type]?.text ?? "oklch(0.35 0.13 145)",
                    }}
                  >
                    {e.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VOLUNTEER CTA ── */}
      <section className="py-16 border-t border-border bg-paper">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="display text-[1.6rem] text-ink mb-2">
              Volunteer for Lab Night
            </h2>
            <p className="text-sm text-muted-foreground">
              February 14th · 25 volunteer spots available · All training provided.
            </p>
          </div>
          <Link
            href="/events/lab-night#volunteer"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-medium transition-all hover:bg-green-deep shrink-0"
          >
            Register Interest
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
