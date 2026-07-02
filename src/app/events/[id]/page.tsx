import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ArrowLeft, Calendar, MapPin, Clock } from "lucide-react";
import Link from "next/link";
import { rawEvents } from "@/data/club-info";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const event = rawEvents.find((e) => e.id === id);

  if (!event) {
    return {
      title: "Event Not Found",
    };
  }

  return {
    title: `${event.name} | SNHS Events`,
    description: event.description,
  };
}

export default async function EventDetailPage({ params }: PageProps) {
  const { id } = await params;
  const event = rawEvents.find((e) => e.id === id);

  if (!event) {
    notFound();
  }

  return (
    <>
      <Nav />

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${event.image})` }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 h-full flex flex-col justify-end pb-12">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Events
          </Link>
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium mb-4">
              {event.type}
            </span>
            <h1 className="display text-white text-[2.5rem] sm:text-[3.5rem] mb-4 leading-tight">
              {event.name}
            </h1>
            <div className="flex flex-wrap gap-4 text-white/90 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {event.day} {event.month} {event.year}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {event.time}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {event.location}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-3xl px-6">
          <div className="prose prose-ink max-w-none">
            <div className="mb-16">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                Why we do this
              </h2>
              <p className="text-2xl text-ink font-serif leading-relaxed">
                {event.purpose}
              </p>
            </div>

            <div className="mb-16">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                What to expect
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {event.details}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-12 border-y border-border">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                  Location
                </h3>
                <p className="text-ink font-medium">{event.location}</p>
                <p className="text-sm text-muted-foreground">{event.address}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                  Time & Date
                </h3>
                <p className="text-ink font-medium">{event.day} {event.month} {event.year}</p>
                <p className="text-sm text-muted-foreground">{event.time}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
