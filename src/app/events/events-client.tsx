'use client';

import Link from "next/link";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { rawEvents, clubInfo } from "@/data/club-info";
import { useState } from "react";

const typeColors: Record<string, { bg: string; text: string }> = clubInfo.eventColors;

// Helper function to format year as school year (e.g., 2025 -> "2024-25")
const formatSchoolYear = (year: number): string => {
  const prevYear = year - 1;
  const shortYear = String(year).slice(-2); // Get last 2 digits
  return `${prevYear}-${shortYear}`;
};

export default function EventsClient() {
  // Get all valid years from events (ignore placeholder year 0)
  const years = [...new Set(rawEvents
    .map(e => e.year)
    .filter(year => year > 0)
  )].sort((a, b) => b - a); // Descending order (newest first)

  // Group events by year
  const eventsByYear: Record<number, typeof rawEvents> = {};
  rawEvents.forEach(event => {
    if (!event.year || event.year === 0) return;
    if (!eventsByYear[event.year]) eventsByYear[event.year] = [];
    eventsByYear[event.year].push(event);
  });

  // Sort events within each year by date
  const sortedEventsByYear: Record<number, typeof rawEvents> = {};
  years.forEach(year => {
    sortedEventsByYear[year] = [...eventsByYear[year]||[]].sort((a, b) => {
      const dateA = new Date(`${a.month} ${a.day}, ${a.year}`);
      const dateB = new Date(`${b.month} ${b.day}, ${b.year}`);
      return dateA.getTime() - dateB.getTime();
    });
  });

  // Today's date (set to start of day for comparison)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayTime = today.getTime();

  // Split events into upcoming and past for each year
  const upcomingEventsByYear: Record<number, typeof rawEvents> = {};
  const pastEventsByYear: Record<number, typeof rawEvents> = {};

  years.forEach(year => {
    const events = sortedEventsByYear[year] || [];
    const upcoming = events.filter(event => {
      if (!event.month || !event.day || !event.year) return false;
      const eventDate = new Date(`${event.month} ${event.day}, ${event.year}`);
      return !isNaN(eventDate.getTime()) && eventDate.getTime() >= todayTime;
    });
    const past = events.filter(event => {
      if (!event.month || !event.day || !event.year) return false;
      const eventDate = new Date(`${event.month} ${event.day}, ${event.year}`);
      return !isNaN(eventDate.getTime()) && eventDate.getTime() < todayTime;
    });
    if (upcoming.length) upcomingEventsByYear[year] = upcoming;
    if (past.length) pastEventsByYear[year] = past;
  });

  // Set initial active year to the most recent year with events, or current year if none
  const [activeYear, setActiveYear] = useState<number>(() => {
    if (years.length > 0) return years[0];
    return new Date().getFullYear();
  });

  const upcomingEventsToDisplay = upcomingEventsByYear[activeYear] || [];
  const pastEventsToDisplay = pastEventsByYear[activeYear] || [];

  return (
    <>
      {/* ── HEADER ── */}
      <section className="border-b border-border bg-paper py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-4">Calendar</p>
          <h1 className="display text-[2rem] sm:text-[2.6rem] lg:text-[3.2rem] text-ink mb-4 leading-[1.08]">
            SNHS Events
          </h1>
          <p className="text-muted-foreground max-w-lg leading-relaxed">
            Outreach nights, community service, fundraisers, and monthly
            meetings — here&apos;s what Science NHS does throughout the {clubInfo.copyrightYear}
            school year.
          </p>
        </div>
      </section>

      {/* ── TABS ── */}
      <section className="mb-6">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap gap-2">
            {years.map(year => (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={`px-4 py-2 rounded-md transition-colors ${
                  activeYear === year
                    ? "bg-primary text-primary-foreground"
                    : "border border-border hover:bg-muted"
                }`}
              >
                {formatSchoolYear(year)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING EVENTS ── */}
      {upcomingEventsToDisplay.length > 0 && (
        <>
          <section className="mb-12">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="display text-[1.8rem] text-ink mb-6 text-left">
                Upcoming Events
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {upcomingEventsToDisplay.map((event) => (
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
                          className={`text-[0.6rem] font-medium px-2.5 py-1 rounded-full shrink-0 ${
                            event.href === "#" ? "opacity-50" : ""
                          }`}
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
                        ].map((item, index) => (
                          <span
                            key={index}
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
        </>
      )}

      {/* ── PAST EVENTS ── */}
      {pastEventsToDisplay.length > 0 && (
        <>
          <section className="mb-12">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="display text-[1.8rem] text-ink mb-6 text-left">
                Past Events
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {pastEventsToDisplay.map((event) => (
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
                          className={`text-[0.6rem] font-medium px-2.5 py-1 rounded-full shrink-0 ${
                            event.href === "#" ? "opacity-50" : ""
                          }`}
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
                        ].map((item, index) => (
                          <span
                            key={index}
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
        </>
      )}
    </>
  );
}