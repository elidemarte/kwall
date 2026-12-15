import { ArrowUpRight } from "lucide-react";
import type { MediaItem } from "@/data/media";
import { cn } from "@/lib/cn";
import { formatMonth } from "@/lib/dates";

type Group = { title: string; noun: string; items: MediaItem[] };

/**
 * A book's coverage as a compact list: one row per piece, outlet first, grouped
 * by kind with the group name in a side column on wide screens. Each row is a
 * single external link.
 */
export function CoverageList({ groups, grouped, items }: { groups: Group[]; grouped: boolean; items: MediaItem[] }) {
  if (!grouped) {
    return <CoverageRows items={items} />;
  }

  return (
    <div className="divide-y divide-line border-y border-line">
      {groups.map((group) => (
        <section
          key={group.title}
          aria-labelledby={`list-${group.noun}`}
          className="grid gap-x-10 py-5 lg:grid-cols-[12rem_1fr]"
        >
          <h3 id={`list-${group.noun}`} className="mb-1 lg:mb-0 lg:pt-3">
            <span className="text-sm font-semibold uppercase tracking-[0.12em]">{group.title}</span>
            <span className="ml-2 text-sm tabular-nums text-muted">{group.items.length}</span>
          </h3>
          <CoverageRows items={group.items} />
        </section>
      ))}
    </div>
  );
}

/** Plain rows of coverage, one external link each. Also the home page's Public Voice list view. */
export function CoverageRows({ items, className }: { items: MediaItem[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-line", className)}>
      {items.map((item) => (
        <li key={`${item.kind}-${item.url}`}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group -mx-3 grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-0.5 px-3 py-3 transition-colors hover:bg-surface sm:grid-cols-[11rem_1fr_auto]"
          >
            <span className="col-span-2 flex items-baseline justify-between gap-3 text-sm font-semibold sm:col-span-1 sm:block">
              {item.outlet}
              <time dateTime={item.date} className="text-xs font-normal uppercase tracking-[0.1em] text-muted sm:hidden">
                {formatMonth(item.date)}
              </time>
            </span>
            <span className="min-w-0">
              <span className="font-serif text-lg leading-snug tracking-tight group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
                {item.title}
              </span>
              {item.by && <span className="block text-sm leading-snug text-muted">{item.by}</span>}
            </span>
            <span className="flex items-baseline gap-4 text-muted">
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
        </li>
      ))}
    </ul>
  );
}
