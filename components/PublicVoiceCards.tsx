"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import { kindLabel, type MediaItem } from "@/data/media";
import { cn } from "@/lib/cn";
import { formatMonth } from "@/lib/dates";
import { kindIcons } from "./MediaCard";

/** Rows shown at first, and how many more each "Show more" adds. */
const STEP = 6;

const isVideo = (url: string) => /youtube\.com|youtu\.be|vimeo\.com/.test(url);

/**
 * The "cards" layout of Public Voice (`site.publicVoiceLayout`): the tab's featured
 * pieces as large picture cards, then the rest as a short list that grows on
 * "Show more".
 */
export function PublicVoiceCards({ items, animate = false }: { items: MediaItem[]; animate?: boolean }) {
  const [limit, setLimit] = useState(STEP);

  const featured = items.filter((m) => m.featured);
  const rest = items.filter((m) => !m.featured);
  const shown = rest.slice(0, limit);
  const remaining = rest.length - shown.length;

  return (
    <>
      <p aria-live="polite" className="sr-only">
        Showing {featured.length + shown.length} of {items.length} items
      </p>

      {featured.length > 0 && (
        <ul aria-label="Featured" className={cn("mt-8 grid gap-5", featured.length > 1 && "md:grid-cols-2")}>
          {featured.map((item) => (
            <motion.li
              key={`${item.kind}-${item.url}`}
              initial={animate ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <FeaturedCard item={item} wide={featured.length === 1} />
            </motion.li>
          ))}
        </ul>
      )}

      {shown.length > 0 && (
        <ul className="mt-5 divide-y divide-line border border-line bg-surface">
          {shown.map((item, i) => (
            <motion.li
              key={`${item.kind}-${item.url}`}
              initial={animate || i >= STEP ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: (i % STEP) * 0.04 }}
            >
              <Row item={item} />
            </motion.li>
          ))}
        </ul>
      )}

      {remaining > 0 && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setLimit((n) => n + STEP)} className="btn btn-outline bg-surface">
            Show more
          </button>
        </div>
      )}
    </>
  );
}

/** The small line that says what a piece is and when: "Podcast · November 2026". */
function KindDate({ item, className }: { item: MediaItem; className?: string }) {
  const Icon = kindIcons[item.kind];
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs", className)}>
      <Icon aria-hidden className="size-3.5" />
      {kindLabel[item.kind]}
      <span aria-hidden>·</span>
      <time dateTime={item.date}>{formatMonth(item.date)}</time>
    </span>
  );
}

/**
 * A featured piece: a picture (the item's `image`, or the outlet's name set as a
 * masthead) over a deep-blue panel. `wide` lays a lone card out side by side.
 */
function FeaturedCard({ item, wide }: { item: MediaItem; wide: boolean }) {
  const video = isVideo(item.url);

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group flex h-full flex-col overflow-hidden bg-navy text-cream", wide && "lg:flex-row")}
    >
      <div className={cn("relative aspect-[2/1] shrink-0 overflow-hidden bg-navy-raised", wide && "lg:aspect-auto lg:w-2/5")}>
        {item.image ? (
          <>
            <Image
              src={item.image}
              alt=""
              fill
              sizes={wide ? "(min-width: 1024px) 30rem, 100vw" : "(min-width: 768px) 36rem, 100vw"}
              className={cn(
                "object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                wide && "lg:object-right",
              )}
            />
            {video && (
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-gold px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--on-gold)]">
                <Play aria-hidden className="size-3.5 fill-current" /> Watch
              </span>
            )}
          </>
        ) : (
          <Masthead item={item} />
        )}
      </div>

      <div className={cn("flex flex-1 flex-col p-5 sm:p-6", wide && "lg:p-8")}>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Featured</p>
        <h3
          className={cn(
            "mt-2 font-serif text-2xl leading-tight tracking-tight group-hover:underline group-hover:decoration-gold group-hover:underline-offset-4",
            wide && "lg:text-[2rem]",
          )}
        >
          {item.title}
        </h3>
        {item.by && <p className="mt-2 text-sm leading-relaxed text-cream-muted">{item.by}</p>}

        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <span className="min-w-0">
            <span className="block text-sm font-semibold">{item.outlet}</span>
            <KindDate item={item} className="mt-1 text-cream-muted" />
          </span>
          <ArrowUpRight
            aria-hidden
            className="size-5 shrink-0 text-cream-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </div>
      </div>
    </a>
  );
}

/** Stand-in picture for a featured piece without an image: the outlet's name, set like a newspaper masthead. */
function Masthead({ item }: { item: MediaItem }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-8 text-center"
      style={{
        backgroundImage:
          "radial-gradient(120% 90% at 50% 0%, color-mix(in srgb, var(--gold) 16%, transparent), transparent 70%)",
      }}
    >
      <span className="h-px w-16 bg-gold/70" />
      <span className="font-serif text-2xl leading-tight tracking-tight text-cream sm:text-3xl">{item.outlet}</span>
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{kindLabel[item.kind]}</span>
      <span className="h-px w-16 bg-gold/70" />
    </div>
  );
}

/** Any other piece, as a list row: title, outlet and byline, with a quiet kind-and-date line. */
function Row({ item }: { item: MediaItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid gap-x-8 gap-y-2 px-5 py-4 transition-colors hover:bg-sunken/60 sm:grid-cols-[1fr_auto] sm:items-center sm:px-6"
    >
      <span className="min-w-0">
        <span className="block font-serif text-lg leading-snug tracking-tight group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
          {item.title}
        </span>
        <span className="mt-0.5 block text-sm leading-snug text-muted">
          <span className="font-semibold text-accent">{item.outlet}</span>
          {item.by && <> · {item.by}</>}
        </span>
      </span>
      <span className="flex items-center justify-between gap-4 text-muted sm:justify-end">
        <KindDate item={item} className="whitespace-nowrap" />
        <ArrowUpRight
          aria-hidden
          className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
        />
        <span className="sr-only">(opens in a new tab)</span>
      </span>
    </a>
  );
}
