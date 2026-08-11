import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { EventDetail } from "@/components/event-detail";
import { Footer } from "@/components/footer";
import { JsonLdScript } from "@/components/json-ld";
import { Nav } from "@/components/nav";
import {
  loadClubInfo,
  loadEvent,
  loadPublishedEvents,
} from "@/lib/content";
import { buildEventJsonLd } from "@/lib/structured-data";
import { getDateKeyInTimeZone } from "@/lib/dates";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const instant = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const event = await loadEvent(id);

  if (!event) {
    return {
      title: "Event Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: event.title,
    description: event.descriptions.summary ?? event.descriptions.short,
    alternates: { canonical: `/events/${event.id}` },
    openGraph: {
      title: event.title,
      description: event.descriptions.summary ?? event.descriptions.short,
      type: "article",
      images: [
        {
          url: event.primaryImage,
          alt: `${event.title} at ${event.location.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: event.title,
      description: event.descriptions.summary ?? event.descriptions.short,
      images: [
        {
          url: event.primaryImage,
          alt: `${event.title} at ${event.location.name}`,
        },
      ],
    },
  };
}

export default async function EventDetailPage({ params }: PageProps) {
  await connection();

  const { id } = await params;
  const [clubInfo, event, publishedEvents] = await Promise.all([
    loadClubInfo(),
    loadEvent(id),
    loadPublishedEvents(),
  ]);
  if (!event) notFound();

  return (
    <>
      <JsonLdScript data={buildEventJsonLd(event)} />
      <Nav clubInfo={clubInfo} />
      <EventDetail
        event={event}
        events={publishedEvents}
        today={getDateKeyInTimeZone(new Date())}
      />
      <Footer />
    </>
  );
}
