import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventDetail } from "@/components/event-detail";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { events } from "@/data/events";
import { getPublishedEvents } from "@/lib/events";

const publishedEvents = getPublishedEvents(events);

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
    title: event.title,
    description: event.descriptions.summary ?? event.descriptions.short,
    openGraph: {
      title: event.title,
      description: event.descriptions.summary ?? event.descriptions.short,
      type: "article",
    },
  };
}

export default async function EventDetailPage({ params }: PageProps) {
  const { id } = await params;
  const event = publishedEvents.find((item) => item.id === id);
  if (!event) notFound();

  return (
    <>
      <Nav />
      <EventDetail event={event} events={publishedEvents} />
      <Footer />
    </>
  );
}
