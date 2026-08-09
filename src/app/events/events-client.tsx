"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { eventColors } from "@/config/site";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import type { EventSummary } from "@/data/types";
import {
  formatSchoolYear,
  getEventDate,
  getEventHref,
  getSchoolYear,
} from "@/lib/events";

interface EventsClientProps {
  events: EventSummary[];
}

interface EventArchive {
  schoolYears: number[];
  upcoming: Record<number, EventSummary[]>;
  past: Record<number, EventSummary[]>;
}

function buildEventArchive(
  events: EventSummary[],
  todayKey: string
): EventArchive {
  const [year, month, day] = todayKey.split("-").map(Number);
  const today = new Date(year, month - 1, day);

  const grouped: Record<number, EventSummary[]> = {};
  for (const event of events) {
    const schoolYear = getSchoolYear(event);
    if (schoolYear === null) continue;
    (grouped[schoolYear] ??= []).push(event);
  }

  const schoolYears = Object.keys(grouped)
    .map(Number)
    .sort((a, b) => b - a);
  const upcoming: Record<number, EventSummary[]> = {};
  const past: Record<number, EventSummary[]> = {};

  for (const schoolYear of schoolYears) {
    const sorted = grouped[schoolYear].toSorted((a, b) => {
      return (getEventDate(a)?.getTime() ?? 0) - (getEventDate(b)?.getTime() ?? 0);
    });

    upcoming[schoolYear] = sorted.filter(
      (event) => (getEventDate(event)?.getTime() ?? 0) >= today.getTime()
    );
    past[schoolYear] = sorted.filter(
      (event) => (getEventDate(event)?.getTime() ?? 0) < today.getTime()
    );
  }

  return { schoolYears, upcoming, past };
}

function EventCard({ event, eager = false }: { event: EventSummary; eager?: boolean }) {
  const colors = eventColors[event.category];

  return (
    <Link
      href={getEventHref(event)}
      className="group grid overflow-hidden border border-border bg-surface transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/45 sm:grid-cols-[9rem_1fr] lg:flex lg:flex-col"
    >
      <div className="relative min-h-36 overflow-hidden border-b border-border">
        <ImageWithSkeleton
          src={event.primaryImage}
          alt={`${event.title} at ${event.location.name}`}
          fill
          quality={60}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "low"}
          sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) 9rem, (max-width: 1280px) calc(33vw - 2.5rem), 24rem"
          className="object-cover group-hover:scale-[1.025]"
        />
      </div>
      <div className="flex flex-1 flex-col px-5 py-5">
        <div className="mb-5 flex items-start justify-between gap-2">
          <div>
            <p className="font-serif text-[2.2rem] leading-none text-ink">{event.date?.day}</p>
            <p className="eyebrow mt-0.5 text-[0.6rem] text-muted-foreground">
              {event.date?.month} {event.date?.year}
            </p>
          </div>
          <span
            className="shrink-0 border px-2.5 py-1 font-mono text-[0.6rem] font-medium"
            style={{ background: colors.bg, color: colors.text }}
          >
            {event.category}
          </span>
        </div>
        <h3 className="mb-2 font-serif text-[1.05rem] leading-snug text-ink">
          {event.title}
        </h3>
        <p className="mb-4 flex-1 text-xs leading-relaxed text-muted-foreground">
          {event.descriptions.short}
        </p>
        <div className="flex flex-col gap-1.5 border-t border-border pt-4">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
            {event.time.display}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
            {event.location.name}
          </span>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
          View details
          <ArrowRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function EventSection({
  title,
  events,
  eagerFirstImage = false,
}: {
  title: string;
  events: EventSummary[];
  eagerFirstImage?: boolean;
}) {
  if (events.length === 0) return null;

  return (
    <section className="section-reveal mb-14" aria-labelledby={`${title.toLowerCase().replaceAll(" ", "-")}-heading`}>
      <div className="mx-auto max-w-7xl px-6">
        <h2
          id={`${title.toLowerCase().replaceAll(" ", "-")}-heading`}
          className="display mb-6 text-left text-[1.8rem] text-ink"
        >
          {title}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <EventCard key={event.id} event={event} eager={eagerFirstImage && index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function EventsClient({
  events,
  today,
}: EventsClientProps & { today: string }) {
  const archive = useMemo(() => buildEventArchive(events, today), [events, today]);
  const [activeYear, setActiveYear] = useState(() => archive.schoolYears[0] ?? 0);
  const selectedYear = archive.schoolYears.includes(activeYear)
    ? activeYear
    : (archive.schoolYears[0] ?? 0);
  const upcoming = archive.upcoming[selectedYear] ?? [];
  const past = archive.past[selectedYear] ?? [];

  return (
    <main>
      <section className="editorial-reveal border-b border-border bg-paper py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <div>
          <p className="eyebrow mb-4 text-primary">Calendar</p>
          <h1 className="display mb-4 text-[2.5rem] leading-[1.02] text-ink sm:text-[3.4rem] lg:text-[4.5rem]">
            SNHS Events
          </h1>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            Outreach nights, community service, fundraisers, and member meetings -
            a record of how Science NHS serves the school and wider community.
          </p>
          </div>
          <p className="hidden border-l border-primary pl-6 text-sm leading-relaxed text-muted-foreground lg:block">
            A school-year archive of hands-on learning, student leadership, and community service.
          </p>
        </div>
      </section>

      {archive.schoolYears.length > 0 ? (
        <>
          <section className="mb-10 border-b border-border bg-surface py-5" aria-label="Filter events by school year">
            <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-6">
              {archive.schoolYears.map((schoolYear) => (
                <button
                  key={schoolYear}
                  type="button"
                  onClick={() => setActiveYear(schoolYear)}
                  aria-pressed={selectedYear === schoolYear}
                  className={
                    selectedYear === schoolYear
                      ? "rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground"
                      : "rounded-md border border-border px-4 py-2 text-sm transition-colors hover:bg-muted"
                  }
                >
                  {formatSchoolYear(schoolYear)}
                </button>
              ))}
            </div>
          </section>

          <EventSection title="Upcoming Events" events={upcoming} eagerFirstImage />
          <EventSection title="Past Events" events={past} eagerFirstImage={upcoming.length === 0} />

          {upcoming.length === 0 && past.length === 0 && (
            <p className="mx-auto max-w-7xl px-6 py-16 text-sm text-muted-foreground">
              No published events are available for this school year yet.
            </p>
          )}
        </>
      ) : (
        <p className="mx-auto max-w-7xl px-6 py-20 text-sm text-muted-foreground">
          Event details will be added here as plans are confirmed.
        </p>
      )}
    </main>
  );
}
