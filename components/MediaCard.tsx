import { ArrowUpRight, BookOpen, MessagesSquare, Mic, PenLine, Quote } from "lucide-react";
import { kindLabel, type MediaItem, type MediaKind } from "@/data/media";
import { formatMonth } from "@/lib/dates";

/** The icon for each kind of piece, shared by the cards and the Public Voice list. */
export const kindIcons: Record<MediaKind, typeof Mic> = {
  oped: PenLine,
  excerpt: BookOpen,
  podcast: Mic,
  review: Quote,
  interview: MessagesSquare,
};

/** One article, episode, review, or interview on a book page. The whole card is a single external link. */
export function MediaCard({ item }: { item: MediaItem }) {
  const Icon = kindIcons[item.kind];

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-full flex-col border border-line bg-surface p-6 transition-colors hover:border-ink"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs uppercase tracking-[0.12em]">
        <span className="inline-flex items-center gap-2 font-semibold text-accent">
          <Icon aria-hidden className="size-3.5" />
          {kindLabel[item.kind]}
        </span>
        <time dateTime={item.date} className="whitespace-nowrap text-muted">
          {formatMonth(item.date)}
        </time>
      </div>

      <h3 className="mt-4 font-serif text-[1.35rem] leading-snug tracking-tight group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
        {item.title}
      </h3>
      {item.by && <p className="mt-2 text-sm leading-relaxed text-muted">{item.by}</p>}

      <p className="mt-auto flex items-end justify-between gap-3 pt-6 text-sm font-semibold">
        <span>{item.outlet}</span>
        <ArrowUpRight
          aria-hidden
          className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
        />
        <span className="sr-only">(opens in a new tab)</span>
      </p>
    </a>
  );
}
