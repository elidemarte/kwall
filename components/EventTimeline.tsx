"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowRight, ArrowUpRight, ChevronUp, Mail, MapPin, Video } from "lucide-react";
import { springTour, type TourEvent } from "@/data/events";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { dayOf, formatDay, monthShort, yearOf } from "@/lib/dates";
import { pastEvents, upcomingEvents } from "@/lib/events";
import { useToday } from "@/lib/useToday";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SectionLink } from "./SectionLink";

type View = "upcoming" | "past";

/** Past events each "Show more" adds, and the fewest shown however short the Upcoming tab is. */
const PAST_STEP = 6;
const PAST_MIN = 3;

/**
 * Tour calendar with an Upcoming / Past switch. The split follows the visitor's current date.
 * The one navy section on the page (the footer matches it), echoing the Polarized
 * panel in the hero, so everything
 * in it uses the cream and gold tokens (gold is now a light blue; see data/theme.ts).
 */
export function EventTimeline() {
  const today = useToday();
  const [view, setView] = useState<View>("upcoming");

  const lists = { upcoming: upcomingEvents(today), past: pastEvents(today) };
  const showTour = today <= springTour.until;

  const tabs: { id: View; label: string }[] = [
    { id: "upcoming", label: "Upcoming Appearances" },
    { id: "past", label: "Past Events Archive" },
  ];

  return (
    <section id="events" aria-labelledby="events-title" className="bg-navy py-16 text-cream lg:py-22 [&_:focus-visible]:outline-gold">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="events-title" eyebrow="Events & Speaking" title="On tour with Polarized" onNavy>
            Book talks, lectures, and webinars at synagogues, JCCs, universities, and conferences
            across the country and online.
          </SectionHeading>
          <SectionLink href="/#contact" className="btn btn-gold">
            Invite Prof. Kwall to speak <ArrowRight aria-hidden className="size-4" />
          </SectionLink>
        </div>

        <Reveal>
          <div role="group" aria-label="Choose events to show" className="mt-8 flex border-b border-cream/15">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={view === t.id}
                onClick={() => setView(t.id)}
                className={cn(
                  "-mb-px min-h-11 border-b-2 px-1 pb-3 pt-2 text-sm font-semibold transition-colors first:mr-8",
                  view === t.id
                    ? "border-gold text-cream"
                    : "border-transparent text-cream-muted hover:text-cream",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Both tabs share one grid cell. Upcoming stays in place, unseen, behind the archive,
              so switching tabs doesn't change the section's height. */}
          <div className="grid grid-cols-[minmax(0,1fr)]">
            <div className={cn("col-start-1 row-start-1 self-start", view === "past" && "invisible")}>
              {showTour && <TourSummary />}
              {showTour && lists.upcoming.length > 0 && (
                <h3 className="mt-10 text-sm font-semibold uppercase tracking-[0.12em]">
                  Virtual events
                </h3>
              )}
              {lists.upcoming.length === 0 ? (
                <p className="py-14 text-center text-cream-muted">
                  New dates are being scheduled. To arrange a talk, get in touch below.
                </p>
              ) : (
                <ol>
                  {lists.upcoming.map((event, i) => (
                    <EventRow key={`${event.date}-${event.host}`} event={event} next={i === 0} />
                  ))}
                </ol>
              )}
            </div>

            {view === "past" && (
              <div className="col-start-1 row-start-1">
                {lists.past.length === 0 ? (
                  <p className="py-14 text-center text-cream-muted">No past events yet.</p>
                ) : (
                  <PastList events={lists.past} />
                )}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** The spring tour's in-person stops, summarised by city instead of listed date by date. */
function TourSummary() {
  return (
    <div className="mt-8 grid gap-8 border border-cream/15 border-t-2 border-t-gold bg-navy-raised p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <p className="eyebrow text-gold">In person</p>
        <h3 className="mt-2 font-serif text-3xl leading-tight tracking-tight">{springTour.title}</h3>
        <ul className="mt-5 flex flex-wrap gap-2">
          {springTour.cities.map((city) => (
            <li key={city} className="inline-flex items-center gap-1.5 border border-cream/20 bg-navy px-3 py-1.5 text-sm">
              <MapPin aria-hidden className="size-3.5 text-gold" />
              {city}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-sm text-cream-muted lg:text-right">
        For details, contact
        <a href={`mailto:${site.email}`} className="link mt-1 flex items-center gap-1.5 font-serif text-xl text-cream decoration-gold hover:text-gold lg:justify-end">
          <Mail aria-hidden className="size-4 text-gold" />
          {site.email}
        </a>
      </p>
    </div>
  );
}

/**
 * Past events as compact one-line rows, grouped under a heading per year. Starts with
 * as many as fit in the height of the Upcoming tab; "Show more" adds the rest in steps.
 */
function PastList({ events }: { events: TourEvent[] }) {
  const root = useRef<HTMLDivElement>(null);
  const footer = useRef<HTMLDivElement>(null);
  /** How many rows fit; null while every row is laid out to be measured, before the browser paints. */
  const [fit, setFit] = useState<number | null>(null);
  const [extra, setExtra] = useState(0);

  useLayoutEffect(() => {
    if (fit !== null || !root.current) return;
    const upcoming = root.current.parentElement?.previousElementSibling;
    if (!upcoming) return;
    const bottom = upcoming.getBoundingClientRect().bottom;
    const rows = [...root.current.querySelectorAll("li")].map((li) => li.getBoundingClientRect().bottom);
    const room = bottom - (footer.current?.offsetHeight ?? 0);
    const all = rows[rows.length - 1] <= bottom;
    setFit(all ? rows.length : Math.max(PAST_MIN, rows.filter((b) => b <= room).length));
  }, [fit]);

  // Row heights depend on the width, so measure again when it changes.
  useEffect(() => {
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      setFit(null);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const shown = fit === null ? events : events.slice(0, fit + extra);
  const expanded = fit !== null && shown.length > fit;

  /** Back to the starting rows, keeping the end of the shorter list on screen and in focus. */
  const collapse = () => {
    flushSync(() => setExtra(0));
    footer.current?.scrollIntoView({ block: "center" });
    footer.current?.querySelector("button")?.focus({ preventScroll: true });
  };

  const years = [...new Set(shown.map((e) => yearOf(e.date)))];

  return (
    <div ref={root} className="flex h-full flex-col">
      {years.map((year) => (
        <section key={year} aria-labelledby={`past-${year}`}>
          <h3
            id={`past-${year}`}
            className="mt-8 border-b border-cream/15 pb-2 text-sm font-semibold uppercase tracking-[0.12em] text-cream-muted"
          >
            {year}
          </h3>
          <ol>
            {shown
              .filter((e) => yearOf(e.date) === year)
              .map((event) => (
                <PastRow key={`${event.date}-${event.host}`} event={event} />
              ))}
          </ol>
        </section>
      ))}

      <p aria-live="polite" className="sr-only">
        Showing {shown.length} of {events.length} past events
      </p>
      {(fit === null || expanded || shown.length < events.length) && (
        <div ref={footer} className="mt-auto flex items-center justify-center gap-2 pt-6">
          {(fit === null || shown.length < events.length) && (
            <button type="button" onClick={() => setExtra((n) => n + PAST_STEP)} className="btn btn-on-navy">
              Show more
            </button>
          )}
          {expanded && (
            <button
              type="button"
              onClick={collapse}
              aria-label="Show fewer past events"
              className="grid size-11 place-items-center text-cream-muted transition-colors hover:text-cream"
            >
              <ChevronUp aria-hidden className="size-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function PastRow({ event }: { event: TourEvent }) {
  const where = [event.location, event.virtual && "Virtual"].filter(Boolean).join(" · ");

  return (
    <li className="grid grid-cols-[4.75rem_1fr] items-baseline gap-x-4 border-b border-cream/15 py-3 sm:grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,10.5rem)] sm:gap-x-6 md:grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,16rem)]">
      <time dateTime={event.date} className="text-sm font-semibold tabular-nums text-gold">
        <span className="sr-only">{formatDay(event.date, event.endDate)}</span>
        <span aria-hidden>
          {monthShort(event.date)} {dayOf(event.date)}
          {event.endDate && `–${dayOf(event.endDate)}`}
        </span>
      </time>

      <div className="min-w-0">
        <p className="font-serif text-lg leading-snug">
          {event.link ? (
            <a href={event.link.href} target="_blank" rel="noopener noreferrer" className="link text-cream decoration-gold hover:text-gold">
              {event.host}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            event.host
          )}
        </p>
        <p className="text-xs uppercase tracking-[0.1em] text-cream-muted">{event.kind}</p>
        {event.note && <p className="mt-1 max-w-prose text-sm leading-snug text-cream-muted">{event.note}</p>}
        {where && <p className="mt-0.5 text-sm text-cream-muted sm:hidden">{where}</p>}
      </div>

      <p className="hidden text-right text-sm text-cream-muted sm:block">{where}</p>
    </li>
  );
}

function EventRow({ event, next }: { event: TourEvent; next: boolean }) {
  return (
    <li
      className={cn(
        "grid grid-cols-[4.25rem_1fr] gap-x-5 gap-y-3 border-b border-cream/15 py-5 sm:grid-cols-[5.5rem_1fr_auto] sm:items-center sm:gap-x-8",
      )}
    >
      <time dateTime={event.date} className="text-center">
        <span className="sr-only">{formatDay(event.date, event.endDate)}</span>
        <span aria-hidden className="block text-xs font-semibold uppercase tracking-[0.16em] text-gold">
          {monthShort(event.date)}
        </span>
        <span aria-hidden className="block font-serif text-4xl leading-none">
          {dayOf(event.date)}
          {event.endDate && <span className="text-xl text-cream-muted">–{dayOf(event.endDate)}</span>}
        </span>
        <span aria-hidden className="mt-1 block text-xs text-cream-muted">
          {yearOf(event.date)}
        </span>
      </time>

      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.12em] text-cream-muted">
          {next && <span className="bg-gold px-2 py-0.5 text-[var(--on-gold)]">Next</span>}
          {event.kind}
        </p>
        <h3 className="mt-1.5 font-serif text-2xl leading-snug tracking-tight">{event.host}</h3>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-cream-muted">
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
        {event.note && <p className="mt-2 max-w-prose text-sm leading-relaxed text-cream-muted">{event.note}</p>}
      </div>

      {event.link && (
        <a
          href={event.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-on-navy col-start-2 min-h-10 justify-self-start px-4 py-2 sm:col-start-3 sm:justify-self-end"
        >
          {event.link.label} <ArrowUpRight aria-hidden className="size-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </li>
  );
}
