import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  Building2,
  Calendar,
  ChevronRight,
  Clock,
  Cog,
  FlaskConical,
  GraduationCap,
  Heart,
  Layers,
  MapPin,
  Rocket,
  Users,
  Zap,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { PhotoCarousel } from "@/components/photo-carousel";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import { rawEvents } from "@/data/events";
import {
  getPublishedEvents,
} from "@/lib/events";

const publishedEvents = getPublishedEvents(rawEvents);

const iconMap: Record<string, LucideIcon> = {
  FlaskConical,
  Zap,
  Layers,
  Rocket,
  Cog,
  GraduationCap,
  Building2,
  Heart,
  Users,
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return publishedEvents.map((event) => ({ id: event.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const event = publishedEvents.find((item) => item.id === id);

  if (!event) return { title: "Event Not Found" };

  return {
    title: event.name,
    description: event.description,
  };
}

export default async function EventDetailPage({ params }: PageProps) {
  const { id } = await params;
  const event = publishedEvents.find((item) => item.id === id);
  if (!event) notFound();

  return (
    <>
      <Nav />

      <main>
        <nav aria-label="Breadcrumb" className="border-b border-border bg-paper">
          <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-6 py-3 text-xs text-muted-foreground">
            <li>
              <Link href="/" className="transition-colors hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
            <li>
              <Link href="/events" className="transition-colors hover:text-foreground">
                Events
              </Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
            <li aria-current="page" className="font-medium text-foreground">
              {event.name}
            </li>
          </ol>
        </nav>

        <section className="relative min-h-[70vh] overflow-hidden border-b-4 border-primary bg-paper">
          <ImageWithSkeleton
            src={event.image}
            alt={`${event.name} at ${event.location}`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(.985_.009_40/.97)_0%,oklch(.985_.009_40/.9)_48%,oklch(.985_.009_40/.34)_100%)]" aria-hidden="true" />
          <div className="editorial-reveal relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-6 py-20">
            <Link
              href="/events"
              className="mb-6 inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Events
            </Link>

            <div className="max-w-3xl">
              {event.statusBadge && (
                <div className="mb-6 flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${event.statusBadge.color}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${event.statusBadge.dotColor}`} aria-hidden="true" />
                    {event.statusBadge.label}
                  </span>
                </div>
              )}

              <p className="eyebrow mb-4 text-primary">
                {event.type} Event · Science National Honor Society
              </p>
              <h1 className="display mb-5 text-[2.8rem] leading-tight text-ink sm:text-[4rem]">
                {event.name}
              </h1>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <span className="flex items-center gap-2 text-sm text-ink/80">
                  <Calendar className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {event.day} {event.month} {event.year}
                </span>
                <span className="flex items-center gap-2 text-sm text-ink/80">
                  <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {event.time}
                </span>
                <span className="flex items-center gap-2 text-sm text-ink/80">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {event.location}
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="section-reveal bg-surface py-20 lg:py-24" aria-labelledby="event-overview">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 lg:grid-cols-[2fr_1fr] lg:gap-16">
            <div>
              <p className="eyebrow mb-5 text-muted-foreground">Overview</p>
              <h2 id="event-overview" className="display mb-6 text-[1.8rem] leading-[1.2] text-ink">
                {event.purpose ?? event.description}
              </h2>
              {event.details && (
                <p className="max-w-3xl leading-relaxed text-muted-foreground">
                  {event.details}
                </p>
              )}
            </div>

            <aside className="border-l-2 border-green-pale pl-6" aria-label="Event details">
              <p className="eyebrow mb-5 text-muted-foreground">Event Details</p>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">Date and time</dt>
                  <dd className="mt-1 font-medium text-ink">
                    {event.day} {event.month} {event.year} · {event.time}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Location</dt>
                  <dd className="mt-1 font-medium text-ink">{event.location}</dd>
                  <dd className="mt-0.5 text-xs text-muted-foreground">{event.address}</dd>
                </div>
              </dl>

              {event.timeline && event.timeline.length > 0 && (
                <div className="mt-10 border-t border-border pt-6">
                  <p className="eyebrow mb-5 text-muted-foreground">Schedule</p>
                  <ol className="space-y-4">
                    {event.timeline.map((item) => (
                      <li key={`${item.time}-${item.label}`} className="grid grid-cols-[5rem_1fr] gap-3 text-sm">
                        <span className="font-mono text-xs text-muted-foreground">{item.time}</span>
                        <span className="text-ink">{item.label}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </aside>
          </div>
        </section>

        {event.activities && event.activities.length > 0 && (
          <section className="section-reveal bg-surface-soft py-20" aria-labelledby="activities-heading">
            <div className="mx-auto max-w-7xl px-6">
              <p className="eyebrow mb-3 text-muted-foreground">Experiments</p>
              <h2 id="activities-heading" className="display mb-10 text-[1.9rem] text-ink">Hands-On Stations</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {event.activities.map((activity, index) => {
                  const Icon = iconMap[activity.icon] ?? FlaskConical;
                  return (
                    <article key={activity.name} className={`border border-border bg-surface p-6 ${index === 0 ? "lg:col-span-2" : ""}`}>
                      <Icon className="mb-5 h-5 w-5 text-primary" aria-hidden="true" />
                      <div className="mb-3 flex items-start justify-between gap-3">
                        <h3 className="font-serif text-[1.1rem] leading-snug text-ink">{activity.name}</h3>
                        <span className="eyebrow mt-0.5 shrink-0 border-l border-primary pl-2 text-[0.58rem]" style={{ color: activity.textColor }}>
                          Grades {activity.grades}
                        </span>
                      </div>
                      <p className="eyebrow mb-3 text-[0.62rem] text-muted-foreground">{activity.concept}</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">{activity.description}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {event.goals && event.goals.length > 0 && (
          <section className="section-reveal border-b border-border bg-paper py-20" aria-labelledby="goals-heading">
            <div className="mx-auto max-w-7xl px-6">
              <p className="eyebrow mb-3 text-muted-foreground">Purpose</p>
              <h2 id="goals-heading" className="display mb-10 text-[1.9rem] text-ink">Educational Goals</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {event.goals.map((goal) => {
                  const Icon = iconMap[goal.icon] ?? GraduationCap;
                  return (
                    <article key={goal.title} className="relative border-l-2 border-green-pale pl-6">
                      <div className="mb-3 flex items-center gap-2">
                        <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                        <h3 className="text-sm font-medium text-ink">{goal.title}</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">{goal.desc}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {event.impact && event.impact.length > 0 && (
          <section className="section-reveal border-y border-green-pale bg-green-ghost py-20" aria-labelledby="impact-heading">
            <div className="mx-auto max-w-7xl px-6">
              <p className="eyebrow mb-3 text-primary">Impact</p>
              <h2 id="impact-heading" className="display mb-12 text-[1.9rem] text-ink">By the Numbers</h2>
              <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
                {event.impact.map((item) => (
                  <div key={item.label}>
                    <p className="font-serif text-[2.8rem] leading-none text-primary tabular-nums">{item.value}</p>
                    <p className="mt-1.5 text-sm font-medium text-ink">{item.label}</p>
                    <p className="eyebrow mt-0.5 text-[0.6rem] text-muted-foreground">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="bg-paper py-16 lg:py-24" aria-labelledby="gallery-heading">
          <div className="mb-12 px-6">
            <h2 id="gallery-heading" className="display text-center text-3xl text-ink">Event Gallery</h2>
          </div>
          {event.gallery && event.gallery.length > 0 ? (
            <PhotoCarousel slides={event.gallery} />
          ) : (
            <p className="mx-auto max-w-md px-6 py-12 text-center text-sm text-muted-foreground">
              No photos have been added for this event yet.
            </p>
          )}
        </section>

        <section className="border-t border-border bg-paper py-12">
          <div className="mx-auto max-w-7xl px-6">
            <Link href="/events" className="action-secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Events
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
