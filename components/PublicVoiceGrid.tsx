"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { filters, mediaSorted, type FilterId } from "@/data/media";
import { cn } from "@/lib/cn";
import { MediaCard } from "./MediaCard";
import { SectionHeading } from "./SectionHeading";

const PAGE = 9;

/** Filterable grid of op-eds, podcasts, reviews, and interviews, newest first. */
export function PublicVoiceGrid() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [visible, setVisible] = useState(PAGE);

  const items = useMemo(() => {
    const active = filters.find((f) => f.id === filter)!;
    return mediaSorted.filter(active.test);
  }, [filter]);

  const shown = items.slice(0, visible);
  const remaining = items.length - shown.length;

  const choose = (id: FilterId) => {
    setFilter(id);
    setVisible(PAGE);
  };

  return (
    <section id="voice" aria-labelledby="voice-title" className="border-b border-line bg-sunken py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading id="voice-title" eyebrow="Public Voice" title="Writing, commentary, and conversation">
          Opinion pieces, podcast appearances, and coverage of the books, from The Wall Street
          Journal and The Free Press to the major Jewish media.
        </SectionHeading>

        <div role="group" aria-label="Filter by category" className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => {
            const selected = f.id === filter;
            const count = mediaSorted.filter(f.test).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={selected}
                onClick={() => choose(f.id)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-2 border px-4 py-2 text-sm font-medium transition-colors",
                  selected
                    ? "border-ink bg-ink text-bg"
                    : "border-line bg-surface text-muted hover:border-ink hover:text-ink",
                )}
              >
                {f.label}
                <span className={cn("text-xs tabular-nums", selected && "opacity-80")}>
                  <span className="sr-only">, </span>
                  {count}
                  <span className="sr-only"> items</span>
                </span>
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="sr-only">
          Showing {shown.length} of {items.length} items
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item, i) => (
            <motion.li
              key={`${filter}-${item.url}`}
              initial={i < PAGE && visible === PAGE && filter === "all" ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(i % PAGE, 8) * 0.03 }}
            >
              <MediaCard item={item} />
            </motion.li>
          ))}
        </ul>

        {remaining > 0 && (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={() => setVisible((v) => v + PAGE)} className="btn btn-outline bg-surface">
              Show more <span className="font-normal text-muted">({remaining} remaining)</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
