import type { Metadata } from "next";
import { connection } from "next/server";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import EventsClient from "./events-client";
import { loadClubInfo, loadPublishedEvents } from "@/lib/content";
import { getDateKeyInTimeZone } from "@/lib/dates";
import { toEventSummary } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events",
  alternates: { canonical: "/events" },
  description:
    "Science NHS events at Center Grove — outreach nights, community service, and monthly meetings throughout the year.",
};

export const instant = false;

export default async function EventsPage() {
  await connection();

  const [clubInfo, publishedEvents] = await Promise.all([
    loadClubInfo(),
    loadPublishedEvents(),
  ]);

  return (
    <>
      <Nav clubInfo={clubInfo} />
      <EventsClient
        events={publishedEvents.map(toEventSummary)}
        today={getDateKeyInTimeZone(new Date())}
      />
      <Footer />
    </>
  );
}
