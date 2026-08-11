import { loadPublishedEvents } from "@/lib/content";
import { createEventsCalendarHandler } from "@/lib/calendar-endpoint";
import { siteUrl } from "@/lib/site";

const getEventsCalendar = createEventsCalendarHandler({
  loadEvents: loadPublishedEvents,
  now: () => new Date(),
  siteOrigin: siteUrl,
});

export async function GET(): Promise<Response> {
  return getEventsCalendar();
}
