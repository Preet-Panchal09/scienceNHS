import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import EventsClient from "./events-client";
import { loadClubInfo, loadPublishedEvents } from "@/lib/content";
import { toEventSummary } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Science NHS events at Center Grove — outreach nights, community service, and monthly meetings throughout the year.",
};

export default async function EventsPage() {
  const [clubInfo, publishedEvents] = await Promise.all([
    loadClubInfo(),
    loadPublishedEvents(),
  ]);

  return (
    <>
      <Nav clubInfo={clubInfo} />
      <EventsClient events={publishedEvents.map(toEventSummary)} />
      <Footer />
    </>
  );
}
