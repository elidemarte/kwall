"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Video } from "lucide-react";
import type { TourEvent } from "@/data/events";
import { cn } from "@/lib/cn";
import { dayOf, formatDay, monthShort, yearOf } from "@/lib/dates";
import { pastEvents, upcomingEvents } from "@/lib/events";
import { useToday } from "@/lib/useToday";
import { SectionHeading } from "./SectionHeading";

type View = "upcoming" | "past";

/** Tour calendar with an Upcoming / Past switch. The split follows the visitor's current date. */
export function EventTimeline() {
  const today = useToday();
  const [view, setView] = useState<View>("upcoming");

  const lists = { upcoming: upcomingEvents(today), past: pastEvents(today) };
  const list = lists[view];

  const tabs: { id: View; label: string }[] = [
    { id: "upcoming", label: "Upcoming Appearances" },
    { id: "past", label: "Past Events Archive" },
  ];

  return (
    <section id="events" aria-labelledby="events-title" className="border-b border-line py-20 lg:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="events-title" eyebrow="Events & Speaking" title="On tour with Polarized">
            Book talks, lectures, and webinars at synagogues, JCCs, universities, and conferences
            across the country and online.
          </SectionHeading>
          <Link href="/#contact" className="btn btn-outline">
            Invite Prof. Kwall to speak <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>

        <div role="group" aria-label="Choose events to show" className="mt-10 flex border-b border-line">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={view === t.id}
              onClick={() => setView(t.id)}
              className={cn(
                "-mb-px min-h-11 border-b-2 px-1 pb-3 pt-2 text-sm font-semibold transition-colors first:mr-8",
                view === t.id
                  ? "border-accent text-ink"
                  : "border-transparent text-muted hover:text-ink",
              )}
            >
              {t.label}{" "}
              <span className="font-normal tabular-nums text-muted">({lists[t.id].length})</span>
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <p className="py-14 text-center text-muted">
            {view === "upcoming"
              ? "New dates are being scheduled. To arrange a talk, get in touch below."
              : "No past events yet."}
          </p>
        ) : (
          <ol>
            {list.map((event, i) => (
              <EventRow
                key={`${event.date}-${event.host}`}
                event={event}
                past={view === "past"}
                next={view === "upcoming" && i === 0}
              />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

function EventRow({ event, past, next }: { event: TourEvent; past: boolean; next: boolean }) {
  return (
    <li
      className={cn(
        "grid grid-cols-[4.25rem_1fr] gap-x-5 gap-y-3 border-b border-line py-6 sm:grid-cols-[5.5rem_1fr_auto] sm:items-center sm:gap-x-8",
        // Past events are quieter, but only the headline: body text keeps full contrast.
        past && "[&_h3]:text-muted",
      )}
    >
      <time dateTime={event.date} className="text-center">
        <span className="sr-only">{formatDay(event.date, event.endDate)}</span>
        <span aria-hidden className="block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {monthShort(event.date)}
        </span>
        <span aria-hidden className="block font-serif text-4xl leading-none">
          {dayOf(event.date)}
          {event.endDate && <span className="text-xl text-muted">–{dayOf(event.endDate)}</span>}
        </span>
        <span aria-hidden className="mt-1 block text-xs text-muted">
          {yearOf(event.date)}
        </span>
      </time>

      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          {next && <span className="bg-ink px-2 py-0.5 text-bg">Next</span>}
          {event.kind}
        </p>
        <h3 className="mt-1.5 font-serif text-2xl leading-snug tracking-tight">{event.host}</h3>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
          {event.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden className="size-3.5" />
              {event.location}
            </span>
          )}
          {event.virtual && (
            <span className="inline-flex items-center gap-1.5">
              <Video aria-hidden className="size-3.5" />
              Virtual
            </span>
          )}
          {event.time && <span>{event.time}</span>}
        </p>
        {event.note && <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">{event.note}</p>}
      </div>

      {event.link && (
        <a
          href={event.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline col-start-2 min-h-10 justify-self-start px-4 py-2 sm:col-start-3 sm:justify-self-end"
        >
          {event.link.label} <ArrowUpRight aria-hidden className="size-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </li>
  );
}
