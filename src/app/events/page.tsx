import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import EventsClient from "./events-client";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Science NHS events at Center Grove — outreach nights, community service, and monthly meetings throughout the year.",
};

export default function EventsPage() {
  return (
    <>
      <Nav />
      <EventsClient />
      <Footer />
    </>
  );
}