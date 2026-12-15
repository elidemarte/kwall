"use client";

import { springTour } from "@/data/events";
import { useToday } from "@/lib/useToday";

/** One quiet line naming the spring tour cities; disappears once the tour is over. */
export function TourLine({ className }: { className?: string }) {
  const today = useToday();
  if (today > springTour.until) return null;
  return (
    <p className={className}>
      {springTour.title}: {springTour.cities.join(", ")}
    </p>
  );
}
