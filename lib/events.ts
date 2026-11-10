import { events, type TourEvent } from "@/data/events";

const lastDay = (e: TourEvent) => e.endDate ?? e.date;

/** Soonest first. */
export const upcomingEvents = (today: string) =>
  events.filter((e) => lastDay(e) >= today).sort((a, b) => a.date.localeCompare(b.date));

/** Most recent first. */
export const pastEvents = (today: string) =>
  events.filter((e) => lastDay(e) < today).sort((a, b) => b.date.localeCompare(a.date));
