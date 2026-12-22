import { ArrowUpRight } from "lucide-react";
import { kindLabel, type MediaItem } from "@/data/media";
import { cn } from "@/lib/cn";
import { formatMonth } from "@/lib/dates";
import { kindIcons } from "./MediaCard";

/**
 * Public Voice as a list: one row per piece, each a single external link.
 * Kind | title, outlet and byline | date. Featured pieces (`featured` in
 * data/media.ts) use the same columns, raised onto the page surface with a
 * larger title, so they read as part of the list rather than a separate block.
 */
export function MediaList({ items, className }: { items: MediaItem[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-line", className)}>
      {items.map((item) => (
        <li key={`${item.kind}-${item.url}`}>
          <MediaRow item={item} />
        </li>
      ))}
    </ul>
  );
}

function MediaRow({ item }: { item: MediaItem }) {
  const Icon = kindIcons[item.kind];
  const featured = !!item.featured;

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative -mx-3 grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 px-3 transition-colors sm:grid-cols-[9.5rem_1fr_auto] sm:items-baseline",
        featured ? "bg-surface py-6 sm:py-8" : "py-4 hover:bg-surface",
      )}
    >
      {featured && <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-accent" />}

      {/* Kind (and the Featured tag). On small screens this line also carries the date. */}
      <span className="col-span-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent sm:col-span-1 sm:flex-col sm:items-start">
        {featured && <span className="bg-ink px-2 py-0.5 text-bg">Featured</span>}
        <span className="inline-flex items-center gap-2">
          <Icon aria-hidden className="size-3.5" />
          {kindLabel[item.kind]}
        </span>
        <time dateTime={item.date} className="ml-auto font-normal tracking-[0.1em] text-muted sm:hidden">
          {formatMonth(item.date)}
        </time>
      </span>

      <span className="min-w-0">
        <span
          className={cn(
            "block font-serif tracking-tight group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4",
            featured ? "text-2xl leading-tight sm:text-[2rem]" : "text-lg leading-snug",
          )}
        >
          {item.title}
        </span>
        <span className={cn("mt-1 block leading-snug text-muted", featured ? "mt-2 text-base" : "text-sm")}>
          <span className="font-semibold text-ink">{item.outlet}</span>
          {item.by && <> · {item.by}</>}
        </span>
      </span>

      <span className="flex items-baseline gap-4 self-start text-muted sm:self-baseline">
        <time dateTime={item.date} className="hidden whitespace-nowrap text-xs uppercase tracking-[0.1em] sm:inline">
          {formatMonth(item.date)}
        </time>
        <ArrowUpRight
          aria-hidden
          className="size-4 shrink-0 self-center transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
        />
        <span className="sr-only">(opens in a new tab)</span>
      </span>
    </a>
  );
}
