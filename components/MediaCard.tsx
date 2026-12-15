import { ArrowUpRight, BookOpen, MessagesSquare, Mic, PenLine, Quote, Tv } from "lucide-react";
import { kindLabel, type MediaItem, type MediaKind } from "@/data/media";
import { cn } from "@/lib/cn";
import { formatMonth } from "@/lib/dates";

const icons: Record<MediaKind, typeof Mic> = {
  oped: PenLine,
  excerpt: BookOpen,
  tv: Tv,
  podcast: Mic,
  review: Quote,
  interview: MessagesSquare,
};

/**
 * One article, episode, review, or interview. The whole card is a single external link.
 * `featured` renders the wide navy lead card, matching the hero's "Latest release" panel.
 */
export function MediaCard({ item, featured = false }: { item: MediaItem; featured?: boolean }) {
  const Icon = icons[item.kind];

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex h-full flex-col border p-6 transition-colors",
        featured
          ? "border-navy bg-navy text-cream hover:border-gold sm:p-9"
          : "border-line bg-surface hover:border-ink",
      )}
    >
      {featured && <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gold" />}

      <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.12em]">
        <span className={cn("inline-flex items-center gap-2 font-semibold", featured ? "text-gold" : "text-accent")}>
          <Icon aria-hidden className="size-3.5" />
          {featured ? `Featured ${kindLabel[item.kind]}` : kindLabel[item.kind]}
        </span>
        <time dateTime={item.date} className={featured ? "text-cream-muted" : "text-muted"}>
          {formatMonth(item.date)}
        </time>
      </div>

      <h3
        className={cn(
          "mt-4 font-serif leading-snug tracking-tight group-hover:underline group-hover:underline-offset-4",
          featured
            ? "max-w-xl text-3xl leading-[1.15] group-hover:decoration-gold sm:text-[2.6rem]"
            : "text-[1.35rem] group-hover:decoration-accent",
        )}
      >
        {item.title}
      </h3>
      {item.by && (
        <p className={cn("mt-2 text-sm leading-relaxed", featured ? "text-cream-muted" : "text-muted")}>{item.by}</p>
      )}

      <p
        className={cn(
          "mt-auto flex items-end justify-between gap-3 pt-6 font-semibold",
          featured ? "text-base" : "text-sm",
        )}
      >
        <span>{item.outlet}</span>
        <ArrowUpRight
          aria-hidden
          className={cn(
            "size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
            featured ? "text-cream-muted group-hover:text-gold" : "text-muted group-hover:text-ink",
          )}
        />
        <span className="sr-only">(opens in a new tab)</span>
      </p>
    </a>
  );
}
