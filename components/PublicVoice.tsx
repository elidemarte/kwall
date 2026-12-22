"use client";

import { useMemo, useState } from "react";
import { filters, mediaSorted, type FilterId } from "@/data/media";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { PublicVoiceCards } from "./PublicVoiceCards";
import { PublicVoiceList } from "./PublicVoiceList";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * "Public Voice": op-eds, podcasts, reviews and interviews, filtered by tab, newest
 * first. Pieces marked `featured` in data/media.ts lead every tab they belong to and
 * are absent from the others. `site.publicVoiceLayout` picks how the pieces are
 * shown: picture cards and tiles, or a list.
 */
export function PublicVoice() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [touched, setTouched] = useState(false);

  const items = useMemo(() => {
    const list = mediaSorted.filter(filters.find((f) => f.id === filter)!.test);
    return [...list.filter((m) => m.featured), ...list.filter((m) => !m.featured)];
  }, [filter]);

  const Body = site.publicVoiceLayout === "list" ? PublicVoiceList : PublicVoiceCards;

  return (
    <section id="voice" aria-labelledby="voice-title" className="border-b border-line bg-sunken py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading id="voice-title" eyebrow="Public Voice" title="Writing, commentary, and conversation">
          Opinion pieces, podcast appearances, and coverage of the books, from The Wall Street
          Journal and Commentary to the major Jewish media.
        </SectionHeading>

        <Reveal role="group" aria-label="Filter by category" className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => {
            const selected = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setFilter(f.id);
                  setTouched(true);
                }}
                className={cn(
                  "inline-flex min-h-10 items-center border px-4 py-2 text-sm font-medium transition-colors",
                  selected
                    ? "border-ink bg-ink text-bg"
                    : "border-line bg-surface text-muted hover:border-ink hover:text-ink",
                )}
              >
                {f.label}
              </button>
            );
          })}
        </Reveal>

        {/* Keyed by tab, so "show more" starts over on each one. */}
        <Reveal>
          <Body key={filter} items={items} animate={touched} />
        </Reveal>
      </div>
    </section>
  );
}
