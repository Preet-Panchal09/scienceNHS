import { CalendarPlus, Download } from "lucide-react";
import type { Event } from "@/data/types";
import { buildEventCalendarLinks } from "@/lib/calendar";
import { getEventDateKey } from "@/lib/events";
import { siteUrl } from "@/lib/site";

interface EventCalendarActionsProps {
  event: Event;
  today: string;
}

export function EventCalendarActions({
  event,
  today,
}: EventCalendarActionsProps) {
  const eventDate = getEventDateKey(event);
  const links = buildEventCalendarLinks(event, siteUrl);
  if (!eventDate || eventDate < today || !links) return null;

  return (
    <div
      className="mt-8 flex flex-wrap gap-3"
      aria-label={`Calendar options for ${event.title}`}
    >
      <a
        href={links.google}
        target="_blank"
        rel="noreferrer"
        className="action-primary"
        aria-label={`Add ${event.title} to Google Calendar (opens in a new tab)`}
      >
        <CalendarPlus className="h-4 w-4" aria-hidden="true" />
        Google Calendar
      </a>
      <a
        href={links.download}
        download={`${event.id}.ics`}
        className="action-on-dark"
        aria-label={`Download ${event.title} as an iCalendar file`}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        Download .ics
      </a>
    </div>
  );
}
