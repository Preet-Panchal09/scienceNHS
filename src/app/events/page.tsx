import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Users, Clock } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Science NHS events at Center Grove — outreach nights, community service, and monthly meetings throughout the year.",
};

const events = [
  {
    id: "induction",
    day: "19",
    month: "Sep",
    year: "2024",
    name: "Science NHS Induction Night",
    type: "Internal",
    location: "Center Grove High School",
    time: "6:00 – 8:00 PM",
    volunteers: null,
    description:
      "New members are formally inducted into the Science National Honor Society. Families are welcome to attend as we welcome the incoming class and celebrate their commitment to science and service.",
    href: "#",
    featured: false,
  },
  {
    id: "toy-hygiene-drive",
    day: "6",
    month: "Dec",
    year: "2024",
    name: "Toy & Hygiene Drive",
    type: "Community",
    location: "Center Grove High School",
    time: "All Day",
    volunteers: null,
    description:
      "SNHS collects toys and hygiene products for families in need across the greater Greenwood area. Drop-off bins are placed throughout the school during the collection period.",
    href: "#",
    featured: false,
  },
  {
    id: "pancake-make",
    day: "25",
    month: "Jan",
    year: "2025",
    name: "Pancake Make",
    type: "Fundraiser",
    location: "Center Grove High School",
    time: "7:30 – 10:00 AM",
    volunteers: null,
    description:
      "SNHS members host a pancake breakfast open to students and families. Proceeds support outreach materials and Lab Night supplies for the rest of the year.",
    href: "#",
    featured: false,
  },
  {
    id: "middle-school-night",
    day: "7",
    month: "Feb",
    year: "2025",
    name: "Middle School Night",
    type: "Outreach",
    location: "Center Grove Middle School",
    time: "5:00 – 7:30 PM",
    volunteers: "Volunteers needed",
    description:
      "SNHS members bring hands-on science demonstrations to Center Grove middle schoolers — bridging the gap between elementary curiosity and high school rigor.",
    href: "#",
    featured: false,
  },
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
    id: "egg-drop",
    day: "14",
    month: "Mar",
    year: "2025",
    name: "Egg Drop",
    type: "Outreach",
    location: "Center Grove High School",
    time: "1:00 – 3:00 PM",
    volunteers: null,
    description:
      "Members design and build contraptions to protect a raw egg from a multi-story drop. An engineering challenge open to all CGHS students with prizes for the best designs.",
    href: "#",
    featured: false,
  },
  {
    id: "earth-day",
    day: "22",
    month: "Apr",
    year: "2025",
    name: "Earth Day Clean-Up",
    type: "Community",
    location: "Greenwood Parks & Trails",
    time: "9:00 AM – 12:00 PM",
    volunteers: "All welcome",
    description:
      "SNHS members spend Earth Day cleaning up local parks and trail systems. Gloves, bags, and supplies provided — just bring your commitment to the environment.",
    href: "#",
    featured: false,
  },
  {
    id: "guest-speaker",
    day: "18",
    month: "Mar",
    year: "2025",
    name: "Guest Speaker Panel",
    type: "Internal",
    location: "Room 214, Science Wing",
    time: "3:30 – 5:00 PM",
    volunteers: null,
    description:
      "Professionals from local science, medicine, and research fields speak to SNHS members about their careers and paths into STEM. An open Q&A follows each speaker.",
    href: "#",
    featured: false,
  },
  {
    id: "morning-meeting",
    day: "—",
    month: "Monthly",
    year: "",
    name: "Morning Meeting",
    type: "Internal",
    location: "Room 214, Science Wing",
    time: "7:30 AM · First Tuesday of each month",
    volunteers: null,
    description:
      "All SNHS members gather monthly to receive updates, vote on initiatives, plan upcoming events, and hear from the officer team. Attendance is required for active members.",
    href: "#",
    featured: false,
  },
];

const typeColors: Record<string, { bg: string; text: string }> = {
  Outreach:  { bg: "oklch(0.94 0.010 145)", text: "oklch(0.35 0.13 145)" },
  Internal:  { bg: "oklch(0.95 0.008 145)", text: "oklch(0.50 0.020 145)" },
  Community: { bg: "oklch(0.92 0.006 200)", text: "oklch(0.40 0.08 200)" },
  Fundraiser:{ bg: "oklch(0.95 0.06 82)",   text: "oklch(0.45 0.12 82)"  },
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
            {events.map((event) => (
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
                      ? { background: "oklch(0.94 0.010 145)" }
                      : { background: "oklch(0.98 0.004 145)" }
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
                        background: typeColors[event.type]?.bg ?? "oklch(0.94 0.010 145)",
                        color: typeColors[event.type]?.text ?? "oklch(0.35 0.13 145)",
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
