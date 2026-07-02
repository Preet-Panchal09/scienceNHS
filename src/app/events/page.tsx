import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Users, Clock } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { rawEvents } from "@/data/club-info";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Science NHS events at Center Grove — outreach nights, community service, and monthly meetings throughout the year.",
};

const typeColors: Record<string, { bg: string; text: string }> = {
  Outreach:   { bg: "#fdf5f5", text: "#c8102e" },
  Internal:   { bg: "#f9f9f9", text: "#555555" },
  Community:  { bg: "#f0f4ff", text: "#3b5bdb" },
  Fundraiser: { bg: "oklch(0.95 0.06 82)", text: "oklch(0.45 0.12 82)" },
};

export default function EventsPage() {
  const sortedEvents = [...rawEvents].sort((a, b) => {
    const dateA = new Date(`${a.month} ${a.day}, ${a.year}`);
    const dateB = new Date(`${b.month} ${b.day}, ${b.year}`);
    return dateA.getTime() - dateB.getTime();
  });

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
            Outreach nights, community service, fundraisers, and monthly
            meetings — here&apos;s what Science NHS does throughout the 2024–25
            school year.
          </p>
        </div>
      </section>

      {/* ── EVENTS ── */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sortedEvents.map((event) => (
              <Link
                key={event.id}
                href={event.href}
                className={`group flex flex-col border border-border rounded-lg overflow-hidden bg-white hover:border-primary/30 hover:shadow-sm transition-all duration-200 ${
                  event.href === "#" ? "pointer-events-none" : ""
                }`}
              >
                {/* Date / type header */}
                <div
                  className="px-5 py-5 border-b border-border"
                  style={
                    event.featured
                      ? { background: "#fdf5f5" }
                      : { background: "#ffffff" }
                  }
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <p className="font-serif text-[2.2rem] text-ink leading-none">
                        {event.day}
                      </p>
                      <p className="eyebrow text-[0.6rem] text-muted-foreground mt-0.5">
                        {event.month}{event.year ? ` ${event.year}` : ""}
                      </p>
                    </div>
                    <span
                      className="text-[0.6rem] font-medium px-2.5 py-1 rounded-full shrink-0"
                      style={{
                        background: typeColors[event.type]?.bg ?? "#fdf5f5",
                        color: typeColors[event.type]?.text ?? "#c8102e",
                      }}
                    >
                      {event.type}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 px-5 py-5">
                  <h2 className="font-serif text-[1.05rem] text-ink mb-2 leading-snug">
                    {event.name}
                  </h2>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">
                    {event.description}
                  </p>
                  <div className="flex flex-col gap-1.5 pt-4 border-t border-border">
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
                        <item.icon className="h-3 w-3 shrink-0" />
                        {item.text}
                      </span>
                    ))}
                  </div>
                  {event.href !== "#" && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-primary font-medium mt-4">
                      View details
                      <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform duration-150" />
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
