import type { Event } from "../data/types.ts";
import {
  buildEventsCalendar,
  getUpcomingPublishedEvents,
} from "./calendar.ts";

const CALENDAR_HEADERS = {
  "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=86400",
  "Content-Type": "text/calendar; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
} as const;

export interface CalendarEndpointDependencies {
  loadEvents(): Promise<Event[]>;
  now(): Date;
  siteOrigin: string;
}

function calendarResponse(body: string, filename: string): Response {
  return new Response(body, {
    headers: {
      ...CALENDAR_HEADERS,
      "Content-Disposition": `inline; filename="${filename}"`,
    },
  });
}

export function createEventsCalendarHandler(
  dependencies: CalendarEndpointDependencies
): () => Promise<Response> {
  return async function getEventsCalendar(): Promise<Response> {
    const now = dependencies.now();
    const events = getUpcomingPublishedEvents(
      await dependencies.loadEvents(),
      now
    );
    return calendarResponse(
      buildEventsCalendar(events, dependencies.siteOrigin, now),
      "center-grove-science-nhs-events.ics"
    );
  };
}

export function createEventCalendarHandler(
  dependencies: CalendarEndpointDependencies
): (eventId: string) => Promise<Response> {
  return async function getEventCalendar(eventId: string): Promise<Response> {
    const now = dependencies.now();
    const event = getUpcomingPublishedEvents(
      await dependencies.loadEvents(),
      now
    ).find((candidate) => candidate.id === eventId);

    if (!event) {
      return Response.json(
        { error: "Upcoming event not found." },
        {
          status: 404,
          headers: {
            "Cache-Control": "public, max-age=60, s-maxage=60",
            "X-Content-Type-Options": "nosniff",
          },
        }
      );
    }

    return calendarResponse(
      buildEventsCalendar([event], dependencies.siteOrigin, now),
      `${event.id}.ics`
    );
  };
}
