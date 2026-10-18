import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CalendarCheck2,
  CalendarDays,
  Check,
  Clock3,
  Cog,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Images,
  Layers,
  Lightbulb,
  MapPin,
  Rocket,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import { EventCalendarActions } from "@/components/event-calendar-actions";
import { PhotoCarousel } from "@/components/photo-carousel";
import type { Event, EventImpact } from "@/data/types";
import {
  formatEventDate,
  formatSchoolYear,
  getEventDate,
  getEventHref,
  getSchoolYear,
  isUpcomingEvent,
} from "@/lib/events";

const activityIcons: Record<string, LucideIcon> = {
  FlaskConical,
  Zap,
  Layers,
  Rocket,
  Cog,
  GraduationCap,
  Users,
  Wrench,
};

interface EventDetailProps {
  event: Event;
  events: Event[];
  today: string;
}

interface DetailRow {
  label: string;
  value: string;
  note?: string;
  icon: LucideIcon;
}

function getEventTime(event: Event): string {
  if (event.time.start && event.time.end) return `${event.time.start}–${event.time.end}`;
  return event.time.start ?? event.time.display;
}

function MetricPanel({
  metrics,
  upcoming,
}: {
  metrics: EventImpact[];
  upcoming: boolean;
}) {
  return (
    <aside className="grain bg-ink px-7 py-9 text-paper sm:px-10 sm:py-11" aria-labelledby="impact-heading">
      <p className="eyebrow mb-3 text-primary">
        {upcoming ? "Event at a glance" : "Measured impact"}
      </p>
      <h2 id="impact-heading" className="display max-w-sm text-[2rem] text-paper sm:text-[2.35rem]">
        {upcoming ? "The plan, in numbers." : "The work, in numbers."}
      </h2>
      <dl className="mt-10 divide-y divide-white/15 border-y border-white/15">
        {metrics.map((metric) => (
          <div key={`${metric.value}-${metric.label}`} className="grid grid-cols-[6.5rem_1fr] gap-5 py-6 sm:grid-cols-[8rem_1fr]">
            <dd className="font-serif text-[2.15rem] leading-none text-paper tabular-nums sm:text-[2.65rem]">
              {metric.value}
            </dd>
            <div>
              <dt className="text-sm font-semibold text-paper">{metric.label}</dt>
              {metric.sub && <dd className="mt-1 text-xs leading-relaxed text-paper/60">{metric.sub}</dd>}
            </div>
          </div>
        ))}
      </dl>
    </aside>
  );
}

function RelatedEventCard({ event }: { event: Event }) {
  return (
    <Link
      href={getEventHref(event)}
      className="group grid min-h-44 overflow-hidden border border-border bg-surface transition-[border-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-primary/50 sm:grid-cols-[9.5rem_1fr] lg:grid-cols-1"
    >
      <div className="relative min-h-44 overflow-hidden bg-surface-soft lg:min-h-52">
        <ImageWithSkeleton
          src={event.primaryImage}
          alt={`${event.title} at ${event.location.name}`}
          fill
          quality={85}
          sizes="(max-width: 640px) 9.5rem, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-[1.025]"
        />
      </div>
      <div className="flex flex-col p-5">
        <p className="eyebrow mb-3 text-[0.62rem] text-primary">
          {event.date?.month} {event.date?.day}, {event.date?.year}
        </p>
        <h3 className="font-serif text-[1.1rem] leading-snug text-ink">{event.title}</h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {event.descriptions.summary ?? event.descriptions.short}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-semibold text-primary">
          Open event
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function UpcomingPlanningSection({ event }: { event: Event }) {
  const checkpoints = [
    {
      number: "01",
      label: "Save the date",
      description: `${formatEventDate(event)} at ${getEventTime(event)}. Use the calendar links above so it does not get lost in the week.`,
    },
    {
      number: "02",
      label: "Know where to go",
      description: event.location.address
        ? `${event.location.name}, ${event.location.address}.`
        : `${event.location.name}. Any room or arrival notes will be posted here when confirmed.`,
    },
    {
      number: "03",
      label: "Check back before the event",
      description:
        "This page is the current source for schedule, location, and activity updates from Center Grove Science NHS.",
    },
  ];

  return (
    <section
      className="border-y border-border bg-surface-soft py-20 lg:py-24"
      aria-labelledby="before-you-go-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div>
          <p className="eyebrow mb-3 text-primary">Before the event</p>
          <h2
            id="before-you-go-heading"
            className="display max-w-md text-[2.3rem] text-ink sm:text-[2.8rem]"
          >
            Three things to do before you arrive.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground">
            No recap photos yet, because this event is still ahead. Everything useful for planning is collected here instead.
          </p>
        </div>
        <ol className="border-t border-ink/15">
          {checkpoints.map((checkpoint) => (
            <li
              key={checkpoint.number}
              className="grid gap-3 border-b border-ink/15 py-6 sm:grid-cols-[3rem_10rem_1fr] sm:gap-5"
            >
              <span className="font-mono text-xs text-primary tabular-nums">
                {checkpoint.number}
              </span>
              <h3 className="font-serif text-lg leading-snug text-ink">
                {checkpoint.label}
              </h3>
              <p className="text-sm leading-6 text-muted-foreground">
                {checkpoint.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function EventDetail({ event, events, today }: EventDetailProps) {
  const upcoming = isUpcomingEvent(event, today);
  const statusLabel = event.statusBadge?.label ?? "Upcoming event";
  const schoolYearStart = getSchoolYear(event);
  const schoolYear =
    schoolYearStart === null ? String(event.date?.year ?? "") : formatSchoolYear(schoolYearStart);
  const metrics = event.impact ?? event.statistics ?? [];
  const publishedByDate = events.toSorted(
    (a, b) => (getEventDate(a)?.getTime() ?? 0) - (getEventDate(b)?.getTime() ?? 0)
  );
  const eventIndex = publishedByDate.findIndex((item) => item.id === event.id);
  const previousEvent = eventIndex > 0 ? publishedByDate[eventIndex - 1] : undefined;
  const nextEvent = eventIndex >= 0 ? publishedByDate[eventIndex + 1] : undefined;

  const requestedRelated = (event.relatedEventIds ?? [])
    .map((id) => events.find((item) => item.id === id))
    .filter((item): item is Event => Boolean(item && item.id !== event.id));
  const relatedEvents = [
    ...requestedRelated,
    ...events.filter(
      (item) => item.id !== event.id && item.category === event.category && !requestedRelated.some((related) => related.id === item.id)
    ),
    ...events.filter(
      (item) => item.id !== event.id && !requestedRelated.some((related) => related.id === item.id)
    ),
  ]
    .filter((item, index, collection) => collection.findIndex((candidate) => candidate.id === item.id) === index)
    .slice(0, 3);

  const detailRows: DetailRow[] = [
    { label: "Date", value: formatEventDate(event), icon: CalendarDays },
    { label: "Time", value: getEventTime(event), note: event.time.duration, icon: Clock3 },
    {
      label: "Location",
      value: event.location.name,
      note: event.location.address,
      icon: MapPin,
    },
    ...(event.organizers?.length
      ? [{ label: "Organized by", value: event.organizers.join(", "), icon: HeartHandshake }]
      : []),
    ...(event.participants?.length
      ? [{ label: "Participants", value: event.participants.join(" · "), icon: GraduationCap }]
      : []),
    ...(event.capacity
      ? [{ label: "Capacity", value: `${event.capacity} participants`, icon: Users }]
      : []),
  ];

  const quickFacts: Array<{ label: string; value: string; icon: LucideIcon }> = [
    ...(upcoming
      ? [{ label: "Status", value: statusLabel, icon: CalendarCheck2 }]
      : []),
    { label: "School year", value: schoolYear, icon: CalendarDays },
    { label: "Category", value: event.category, icon: Award },
    ...(event.time.duration ? [{ label: "Duration", value: event.time.duration, icon: Clock3 }] : []),
    ...(!upcoming && event.gallery?.length
      ? [{ label: "Photo record", value: `${event.gallery.length} images`, icon: Images }]
      : []),
  ];

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="grain bg-ink text-paper">
        <div className="mx-auto max-w-[90rem]">
          <nav aria-label="Breadcrumb" className="border-b border-white/10 px-6 py-3 lg:px-10">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-paper/55">
              <li>
                <Link href="/" className="transition-colors hover:text-paper">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/events" className="transition-colors hover:text-paper">Events</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="max-w-56 truncate text-paper/85">{event.title}</li>
            </ol>
          </nav>

          <div className="grid lg:min-h-[42rem] lg:grid-cols-[0.84fr_1.16fr]">
            <div className="editorial-reveal flex flex-col justify-center px-6 py-14 sm:px-10 sm:py-16 lg:py-20 xl:px-16">
              <div className="mb-7 flex flex-wrap items-center gap-3">
                {upcoming ? (
                  <span className="inline-flex items-center gap-2 border border-primary/65 bg-primary/10 px-3 py-1.5 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-paper">
                    <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
                    {statusLabel}
                  </span>
                ) : null}
                <span className="border border-primary/65 bg-primary/10 px-3 py-1.5 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-paper">
                  {schoolYear} school year
                </span>
                <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-paper/50">{event.category}</span>
              </div>
              <p className="eyebrow mb-4 text-primary">Center Grove Science NHS</p>
              <h1 className="display max-w-3xl text-[clamp(2.8rem,6vw,5.65rem)] leading-[0.96] text-paper">
                {event.title}
              </h1>
              <p className="mt-7 max-w-xl text-[1.02rem] leading-7 text-paper/72 sm:text-lg">
                {event.descriptions.summary ?? event.descriptions.short}
              </p>
              <div className="mt-9 flex items-center gap-5 border-l-2 border-primary pl-5">
                <div className="min-w-14 text-center">
                  <p className="font-serif text-[2.7rem] leading-none text-paper tabular-nums">{event.date?.day}</p>
                  <p className="eyebrow mt-1 text-[0.62rem] text-primary">{event.date?.month}</p>
                </div>
                <div className="text-sm leading-6 text-paper/70">
                  <p className="font-semibold text-paper">{event.date?.year}</p>
                  <p>{getEventTime(event)}</p>
                  <p>{event.location.name}</p>
                </div>
              </div>
              <EventCalendarActions event={event} today={today} />
            </div>

            <figure className="relative min-h-[23rem] overflow-hidden border-t border-white/10 lg:min-h-full lg:border-l lg:border-t-0">
              <ImageWithSkeleton
                src={event.primaryImage}
                alt={`${event.title} at ${event.location.name}`}
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,oklch(.13_.012_25/.72)_100%)]" aria-hidden="true" />
              <figcaption className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-6 text-xs text-paper/75 sm:bottom-7 sm:left-8 sm:right-8">
                <span className="max-w-sm">
                  {event.galleryCaption ??
                    (upcoming
                      ? "A preview for this upcoming Center Grove Science NHS event."
                      : "A field record from this Science NHS event.")}
                </span>
                {event.gallery?.length ? (
                  <span className="shrink-0 font-mono tabular-nums">
                    {upcoming ? "Event preview" : `01 / ${String(event.gallery.length).padStart(2, "0")}`}
                  </span>
                ) : null}
              </figcaption>
            </figure>
          </div>

          <dl className="grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {quickFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div key={fact.label} className="grid grid-cols-[1.25rem_1fr] gap-3 border-b border-white/10 px-6 py-5 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:border-r lg:px-8 lg:last:border-r-0">
                  <Icon className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="eyebrow text-[0.58rem] text-paper/45">{fact.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-paper">{fact.value}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <section className="bg-paper py-20 lg:py-28" aria-labelledby="overview-heading">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] lg:gap-20">
          <div>
            <p className="eyebrow mb-4 text-primary">
              {upcoming ? "Plan your visit" : "The story"}
            </p>
            <h2 id="overview-heading" className="display max-w-3xl text-[2.35rem] text-ink sm:text-[3.2rem]">
              {upcoming
                ? `What to know before ${event.title}.`
                : "More than an event — a chance to put science into practice."}
            </h2>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-ink/78">{event.descriptions.short}</p>

            {(event.descriptions.purpose || event.descriptions.details) && (
              <div className="mt-12 grid gap-9 border-t border-ink/15 pt-9 md:grid-cols-2">
                {event.descriptions.purpose && (
                  <article>
                    <p className="eyebrow mb-3 text-muted-foreground">
                      {upcoming ? "Why we're hosting it" : "Why we did it"}
                    </p>
                    <p className="leading-7 text-ink/78">{event.descriptions.purpose}</p>
                  </article>
                )}
                {event.descriptions.details && (
                  <article>
                    <p className="eyebrow mb-3 text-muted-foreground">
                      {upcoming ? "What to expect" : "What participants did"}
                    </p>
                    <p className="leading-7 text-ink/78">{event.descriptions.details}</p>
                  </article>
                )}
              </div>
            )}
          </div>

          <aside className="h-fit border-t-4 border-primary bg-surface-soft px-6 py-7 sm:px-8" aria-label="Event details">
            <p className="eyebrow mb-2 text-primary">At a glance</p>
            <h2 className="font-serif text-2xl text-ink">Event details</h2>
            <dl className="mt-7 divide-y divide-border">
              {detailRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.label} className="grid grid-cols-[1.25rem_1fr] gap-3 py-4 first:pt-0 last:pb-0">
                    <Icon className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
                    <div>
                      <dt className="eyebrow text-[0.58rem] text-muted-foreground">{row.label}</dt>
                      <dd className="mt-1 text-sm font-semibold leading-5 text-ink">{row.value}</dd>
                      {row.note && <dd className="mt-1 text-xs leading-5 text-muted-foreground">{row.note}</dd>}
                    </div>
                  </div>
                );
              })}
            </dl>
          </aside>
        </div>
      </section>

      {event.activities?.length ? (
        <section className="border-y border-border bg-surface-soft py-20 lg:py-24" aria-labelledby="activities-heading">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end">
              <div>
                <p className="eyebrow mb-3 text-primary">
                  {upcoming ? "On the plan" : "In the room"}
                </p>
                <h2 id="activities-heading" className="display text-[2.3rem] text-ink sm:text-[2.8rem]">
                  {upcoming ? "What you can expect." : "What the work looked like."}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-muted-foreground md:justify-self-end">
                {upcoming
                  ? "Each planned activity connects a hands-on task to the scientific thinking behind it."
                  : "Each activity connected a visible, hands-on task to the scientific thinking behind it."}
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {event.activities.map((activity, index) => {
                const Icon = activityIcons[activity.icon] ?? FlaskConical;
                const isLead = index === 0 && event.activities!.length > 2;
                return (
                  <article
                    key={activity.name}
                    className={`group border-t-2 border-ink/20 bg-surface p-6 transition-[border-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-primary ${isLead ? "lg:col-span-2 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:gap-10" : ""}`}
                  >
                    <div>
                      <div className="mb-7 flex items-center justify-between gap-4">
                        <span className="font-mono text-xs text-muted-foreground tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                        <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                      </div>
                      {activity.concept ? (
                        <p className="eyebrow mb-2 text-[0.6rem] text-primary">{activity.concept}</p>
                      ) : null}
                      <h3 className="font-serif text-xl leading-snug text-ink">{activity.name}</h3>
                    </div>
                    <p className={`mt-4 text-sm leading-6 text-muted-foreground ${isLead ? "lg:mt-9" : ""}`}>{activity.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {(event.highlights?.length || metrics.length) ? (
        <section className="bg-paper py-20 lg:py-28" aria-labelledby="highlights-heading">
          <div className="mx-auto grid max-w-7xl items-start gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            {event.highlights?.length ? (
              <div>
                <p className="eyebrow mb-3 text-primary">
                  {upcoming ? "On the agenda" : "Highlights"}
                </p>
                <h2 id="highlights-heading" className="display text-[2.3rem] text-ink sm:text-[2.8rem]">
                  {upcoming ? "What to look forward to." : "What stood out."}
                </h2>
                <ol className="mt-10 border-t border-ink/15">
                  {event.highlights.map((highlight, index) => (
                    <li key={highlight} className="grid grid-cols-[2.25rem_1fr] gap-4 border-b border-ink/15 py-5">
                      <span className="font-mono text-xs text-primary tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                      <span className="leading-7 text-ink/80">{highlight}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : <div />}
            {metrics.length ? <MetricPanel metrics={metrics} upcoming={upcoming} /> : null}
          </div>
        </section>
      ) : null}

      {(event.lessonsLearned?.length || event.learningObjectives?.length || event.skills?.length) ? (
        <section className="bg-paper py-20 lg:py-28" aria-labelledby="learning-heading">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow mb-3 text-primary">
                {upcoming ? "What you'll explore" : "What we learned"}
              </p>
              <h2 id="learning-heading" className="display text-[2.3rem] text-ink sm:text-[2.8rem]">
                {upcoming ? "Come ready to ask, test, and discover." : "Every event leaves a better playbook."}
              </h2>
              {event.skills?.length ? (
                <div className="mt-8 flex flex-wrap gap-x-4 gap-y-3" aria-label="Skills developed">
                  {event.skills.map((skill) => (
                    <span key={skill} className="border-b border-primary pb-1 text-sm font-semibold text-ink">{skill}</span>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {event.lessonsLearned?.length ? (
                <article>
                  <div className="mb-5 flex items-center gap-3">
                    <Lightbulb className="h-5 w-5 text-primary" aria-hidden="true" />
                    <h3 className="font-serif text-xl text-ink">
                      {upcoming ? "Planning notes" : "Lessons to carry forward"}
                    </h3>
                  </div>
                  <ul className="space-y-4">
                    {event.lessonsLearned.map((lesson) => (
                      <li key={lesson} className="grid grid-cols-[1rem_1fr] gap-3 text-sm leading-6 text-muted-foreground">
                        <Check className="mt-1 h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        {lesson}
                      </li>
                    ))}
                  </ul>
                </article>
              ) : null}
              {event.learningObjectives?.length ? (
                <article className="border-l border-border pl-6 md:pl-8">
                  <div className="mb-5 flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
                    <h3 className="font-serif text-xl text-ink">Learning objectives</h3>
                  </div>
                  <ul className="space-y-4">
                    {event.learningObjectives.map((objective) => (
                      <li key={objective} className="text-sm leading-6 text-muted-foreground">{objective}</li>
                    ))}
                  </ul>
                </article>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {upcoming && !event.gallery?.length ? (
        <UpcomingPlanningSection event={event} />
      ) : (
        <section className="border-y border-border bg-surface-soft py-20 lg:py-24" aria-labelledby="gallery-heading">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10 grid gap-5 border-b border-ink/15 pb-7 md:grid-cols-[1fr_0.75fr] md:items-end">
              <div>
                <p className="eyebrow mb-3 text-primary">
                  {upcoming ? "Event preview" : "Photo record"}
                </p>
                <h2 id="gallery-heading" className="display text-[2.3rem] text-ink sm:text-[2.8rem]">
                  {upcoming ? "A preview of what's ahead." : "Scenes from the event."}
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-6 text-muted-foreground md:justify-self-end">
                {event.galleryCaption ??
                  (upcoming
                    ? "Preview images and context for what Center Grove Science NHS is preparing."
                    : "A closer look at the people, process, and discoveries that shaped the day.")}
              </p>
            </div>
            {event.gallery?.length ? (
              <PhotoCarousel slides={event.gallery} />
            ) : (
              <div className="border border-dashed border-border bg-paper px-6 py-16 text-center">
                <Images className="mx-auto h-6 w-6 text-primary" aria-hidden="true" />
                <p className="mt-4 text-sm font-semibold text-ink">The photo record is still being prepared.</p>
                <p className="mt-1 text-xs text-muted-foreground">Check back as images from this event are added.</p>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="grain bg-ink py-16 text-paper lg:py-20" aria-labelledby="cta-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow mb-3 text-primary">
              {upcoming ? "Stay connected" : "Explore more"}
            </p>
            <h2 id="cta-heading" className="display max-w-2xl text-[2.35rem] text-paper sm:text-[3.2rem]">
              {upcoming ? "Make this event part of your calendar." : "Interested in the next one?"}
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-paper/68">
              {event.ctaText ??
                (upcoming
                  ? "Save the date above, then check this page again before the event for the latest plan."
                  : "Explore more outreach, service, and hands-on learning from Center Grove Science NHS.")}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/events" className="action-on-dark">
              {upcoming ? "Browse all events" : "View other events"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-20" aria-labelledby="related-heading">
        <div className="mx-auto max-w-7xl px-6">
          {(previousEvent || nextEvent) && (
            <nav aria-label="Previous and next events" className="mb-16 grid border-y border-ink/15 sm:grid-cols-2">
              <div className="py-5 sm:border-r sm:border-ink/15 sm:pr-6">
                {previousEvent ? (
                  <Link href={getEventHref(previousEvent)} className="group flex items-center gap-4">
                    <ArrowLeft className="h-4 w-4 shrink-0 text-primary transition-transform duration-150 group-hover:-translate-x-0.5" aria-hidden="true" />
                    <span>
                      <span className="eyebrow block text-[0.58rem] text-muted-foreground">Previous event</span>
                      <span className="mt-1 block font-serif text-lg text-ink">{previousEvent.title}</span>
                    </span>
                  </Link>
                ) : null}
              </div>
              <div className="border-t border-ink/15 py-5 sm:border-t-0 sm:pl-6">
                {nextEvent ? (
                  <Link href={getEventHref(nextEvent)} className="group flex items-center justify-end gap-4 text-right">
                    <span>
                      <span className="eyebrow block text-[0.58rem] text-muted-foreground">Next event</span>
                      <span className="mt-1 block font-serif text-lg text-ink">{nextEvent.title}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </nav>
          )}

          {relatedEvents.length ? (
            <>
              <div className="mb-8 flex items-end justify-between gap-6">
                <div>
                  <p className="eyebrow mb-3 text-primary">
                    {upcoming ? "See the work" : "Keep exploring"}
                  </p>
                  <h2 id="related-heading" className="display text-[2.2rem] text-ink sm:text-[2.65rem]">
                    {upcoming ? "What Science NHS has been doing." : "Related events."}
                  </h2>
                </div>
                <Link href="/events" className="hidden items-center gap-2 text-sm font-semibold text-primary sm:inline-flex">
                  Full archive
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid gap-4 lg:grid-cols-3">
                {relatedEvents.map((relatedEvent) => <RelatedEventCard key={relatedEvent.id} event={relatedEvent} />)}
              </div>
            </>
          ) : (
            <Link href="/events" className="action-secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all events
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
