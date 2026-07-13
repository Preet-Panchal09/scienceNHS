import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import EventsClient from "./events-client";
import { rawEvents } from "@/data/events";
import { getPublishedEvents, toEventSummary } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Science NHS events at Center Grove — outreach nights, community service, and monthly meetings throughout the year.",
};

export default function EventsPage() {
  const events = getPublishedEvents(rawEvents).map(toEventSummary);

  return (
    <>
      <Nav />
      <EventsClient events={events} />
      <Footer />
    </>
  );
}
