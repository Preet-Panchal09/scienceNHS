import { loadPublishedEvents } from "@/lib/content";
import { createEventCalendarHandler } from "@/lib/calendar-endpoint";
import { siteUrl } from "@/lib/site";

const getEventCalendar = createEventCalendarHandler({
  loadEvents: loadPublishedEvents,
  now: () => new Date(),
  siteOrigin: siteUrl,
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
): Promise<Response> {
  const { id } = await context.params;
  return getEventCalendar(id);
}
