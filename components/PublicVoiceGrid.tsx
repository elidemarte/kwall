"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { filters, mediaSorted, type FilterId } from "@/data/media";
import { cn } from "@/lib/cn";
import { CoverageRows } from "./CoverageList";
import { MediaCard } from "./MediaCard";
import { SectionHeading } from "./SectionHeading";

/**
 * Cards shown before "Show all" on the All view. The featured card spans two
 * columns, so 8 cards fill three rows of the three-column grid exactly.
 * Category views are short enough to show in full.
 */
const PREVIEW = 8;

/**
 * Filterable op-eds, podcasts, reviews, and interviews, newest first. Shown as cards
 * or as a plain list, following the List / Cards switch in the palette switcher
 * (`data-coverage` on <html>, the same setting as the book pages).
 */
export function PublicVoiceGrid() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [expanded, setExpanded] = useState(false);

  const items = useMemo(() => {
    const active = filters.find((f) => f.id === filter)!;
    const list = mediaSorted.filter(active.test);
    // The featured piece leads whichever view it appears in.
    return [...list.filter((m) => m.featured), ...list.filter((m) => !m.featured)];
  }, [filter]);

  const collapsed = filter === "all" && !expanded && items.length > PREVIEW + 2;
  const shown = collapsed ? items.slice(0, PREVIEW) : items;
  const remaining = items.length - shown.length;

  const choose = (id: FilterId) => {
    setFilter(id);
    setExpanded(false);
  };

  return (
    <section id="voice" aria-labelledby="voice-title" className="border-b border-line bg-sunken py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading id="voice-title" eyebrow="Public Voice" title="Writing, commentary, and conversation">
          Opinion pieces, podcast appearances, and coverage of the books, from The Wall Street
          Journal and Commentary to the major Jewish media.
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

        <CoverageRows items={shown} className="coverage-list mt-8 border-y border-line" />

        <ul className="coverage-cards mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item, i) => (
            <motion.li
              key={`${filter}-${item.kind}-${item.url}`}
              className={cn(item.featured && "sm:col-span-2")}
              initial={i < PREVIEW && filter === "all" ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(i % PREVIEW, 8) * 0.03 }}
            >
              <MediaCard item={item} featured={item.featured} />
            </motion.li>
          ))}
        </ul>

        {remaining > 0 && (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={() => setExpanded(true)} className="btn btn-outline bg-surface">
              Show all {items.length} <span className="font-normal text-muted">({remaining} more)</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
