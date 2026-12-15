"use client";

import { CalendarDays } from "lucide-react";
import { formatDay } from "@/lib/dates";
import { upcomingEvents } from "@/lib/events";
import { useToday } from "@/lib/useToday";
import { SectionLink } from "./SectionLink";

/** One-line pointer to the next tour date, shown at the foot of the hero feature card. */
export function NextAppearance() {
  const next = upcomingEvents(useToday())[0];
  if (!next) return null;

  return (
    <SectionLink
      href="/#events"
      className="group flex items-start gap-3 border-t border-cream/15 pt-5 text-sm text-cream-muted"
    >
      <CalendarDays aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
      <span>
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-gold">
          Next appearance
        </span>
        <span className="mt-1 block text-cream group-hover:underline">
          {next.host} · {formatDay(next.date, next.endDate)}
        </span>
      </span>
    </SectionLink>
  );
}
