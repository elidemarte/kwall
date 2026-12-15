"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Video } from "lucide-react";
import { springTour, type TourEvent } from "@/data/events";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { dayOf, formatDay, monthShort, yearOf } from "@/lib/dates";
import { pastEvents, upcomingEvents } from "@/lib/events";
import { useToday } from "@/lib/useToday";
import { SectionHeading } from "./SectionHeading";
import { SectionLink } from "./SectionLink";

type View = "upcoming" | "past";

/** Tour calendar with an Upcoming / Past switch. The split follows the visitor's current date. */
export function EventTimeline() {
  const today = useToday();
  const [view, setView] = useState<View>("upcoming");

  const lists = { upcoming: upcomingEvents(today), past: pastEvents(today) };
  const list = lists[view];
  const showTour = view === "upcoming" && today <= springTour.until;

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
          <SectionLink href="/#contact" className="btn btn-outline">
            Invite Prof. Kwall to speak <ArrowRight aria-hidden className="size-4" />
          </SectionLink>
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

        {showTour && <TourSummary />}
        {showTour && list.length > 0 && (
          <h3 className="mt-12 text-sm font-semibold uppercase tracking-[0.12em]">
            Virtual events <span className="font-normal tabular-nums text-muted">{list.length}</span>
          </h3>
        )}

        {list.length === 0 ? (
          <p className="py-14 text-center text-muted">
            {view === "upcoming"
              ? "New dates are being scheduled. To arrange a talk, get in touch below."
              : "No past events yet."}
          </p>
        ) : view === "past" ? (
          <PastList events={list} />
        ) : (
          <ol>
            {list.map((event, i) => (
              <EventRow
                key={`${event.date}-${event.host}`}
                event={event}
                next={view === "upcoming" && i === 0}
              />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

/** The spring tour's in-person stops, summarised by city instead of listed date by date. */
function TourSummary() {
  return (
    <div className="mt-8 grid gap-8 border border-line border-t-2 border-t-accent bg-surface p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <p className="eyebrow">In person</p>
        <h3 className="mt-2 font-serif text-3xl leading-tight tracking-tight">{springTour.title}</h3>
        <ul className="mt-5 flex flex-wrap gap-2">
          {springTour.cities.map((city) => (
            <li key={city} className="inline-flex items-center gap-1.5 border border-line bg-bg px-3 py-1.5 text-sm">
              <MapPin aria-hidden className="size-3.5 text-accent" />
              {city}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-sm text-muted lg:text-right">
        For details, contact
        <a href={`mailto:${site.email}`} className="link mt-1 flex items-center gap-1.5 font-serif text-xl text-ink lg:justify-end">
          <Mail aria-hidden className="size-4 text-accent" />
          {site.email}
        </a>
      </p>
    </div>
  );
}

/** Past events as compact one-line rows, grouped under a heading per year. */
function PastList({ events }: { events: TourEvent[] }) {
  const years = [...new Set(events.map((e) => yearOf(e.date)))];

  return (
    <div className="mt-2">
      {years.map((year) => (
        <section key={year} aria-labelledby={`past-${year}`}>
          <h3
            id={`past-${year}`}
            className="mt-8 border-b border-line pb-2 text-sm font-semibold uppercase tracking-[0.12em] text-muted"
          >
            {year}
          </h3>
          <ol>
            {events
              .filter((e) => yearOf(e.date) === year)
              .map((event) => (
                <PastRow key={`${event.date}-${event.host}`} event={event} />
              ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function PastRow({ event }: { event: TourEvent }) {
  const where = [event.location, event.virtual && "Virtual"].filter(Boolean).join(" · ");

  return (
    <li className="grid grid-cols-[4.75rem_1fr] items-baseline gap-x-4 border-b border-line py-3 sm:grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,16rem)] sm:gap-x-6">
      <time dateTime={event.date} className="text-sm font-semibold tabular-nums text-accent">
        <span className="sr-only">{formatDay(event.date, event.endDate)}</span>
        <span aria-hidden>
          {monthShort(event.date)} {dayOf(event.date)}
          {event.endDate && `–${dayOf(event.endDate)}`}
        </span>
      </time>

      <div className="min-w-0">
        <p className="font-serif text-lg leading-snug">
          {event.link ? (
            <a href={event.link.href} target="_blank" rel="noopener noreferrer" className="link">
              {event.host}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            event.host
          )}
        </p>
        <p className="text-xs uppercase tracking-[0.1em] text-muted">{event.kind}</p>
        {event.note && <p className="mt-1 max-w-prose text-sm leading-snug text-muted">{event.note}</p>}
        {where && <p className="mt-0.5 text-sm text-muted sm:hidden">{where}</p>}
      </div>

      <p className="hidden text-right text-sm text-muted sm:block">{where}</p>
    </li>
  );
}

function EventRow({ event, next }: { event: TourEvent; next: boolean }) {
  return (
    <li
      className={cn(
        "grid grid-cols-[4.25rem_1fr] gap-x-5 gap-y-3 border-b border-line py-6 sm:grid-cols-[5.5rem_1fr_auto] sm:items-center sm:gap-x-8",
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
