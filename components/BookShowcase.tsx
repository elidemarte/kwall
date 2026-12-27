"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { books, type Book } from "@/data/books";
import { coverageFor } from "@/data/media";
import { cn } from "@/lib/cn";
import { BookCover } from "./BookCover";
import { BuyLinks } from "./BuyLinks";
import { ChapterNote } from "./ChapterNote";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * "The Bookshelf": an accessible tab set (arrow keys move between books).
 * Every book gets the same panel; the latest monograph is marked with a badge
 * and an accent rule rather than a different layout.
 */
export function BookShowcase() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const book = books[active];

  const onKeyDown = (e: KeyboardEvent) => {
    const move: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let next: number | undefined;
    if (e.key in move) next = (active + move[e.key] + books.length) % books.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = books.length - 1;
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="books" aria-labelledby="books-title" className="border-b border-line py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading id="books-title" eyebrow="The Bookshelf" title="Four monographs and a handbook">
          Sixteen years and counting of books on Jewish law and culture, human creativity, and the
          rights of authors.
        </SectionHeading>

        <Reveal className="mt-12 grid gap-8 lg:grid-cols-[19rem_1fr] lg:gap-12">
          <div
            role="tablist"
            aria-label="Books"
            onKeyDown={onKeyDown}
            className="grid gap-2 sm:grid-cols-3 lg:flex lg:flex-col lg:gap-0 lg:border-t lg:border-line"
          >
            {books.map((b, i) => {
              const selected = i === active;
              return (
                <button
                  key={b.slug}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`book-tab-${b.slug}`}
                  aria-selected={selected}
                  aria-controls="book-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={cn(
                    "relative flex min-w-0 flex-col border px-4 py-3.5 text-left transition-colors lg:border-x-0 lg:border-t-0 lg:py-5 lg:pl-5",
                    selected
                      ? "border-ink bg-surface lg:border-line"
                      : "border-line text-muted hover:text-ink",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="book-marker"
                      aria-hidden
                      className="absolute inset-y-0 left-0 hidden w-0.5 bg-accent lg:block"
                    />
                  )}
                  <span className="flex flex-wrap items-center gap-x-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {b.year}
                    {b.badge && <span className="text-accent">· {b.badge}</span>}
                  </span>
                  <span className="mt-1.5 block font-serif text-xl leading-tight">{b.title}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="book-panel"
            aria-labelledby={`book-tab-${book.slug}`}
            tabIndex={0}
            className="min-w-0"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={book.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <BookPanel book={book} />
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function BookPanel({ book }: { book: Book }) {
  const { count, summary } = coverageFor(book.slug);
  const latest = book.badge === "Latest Monograph";

  return (
    <article
      className={cn(
        "grid gap-8 border bg-surface p-6 sm:grid-cols-[13rem_1fr] sm:p-9 lg:gap-10",
        latest ? "border-line border-t-2 border-t-accent" : "border-line",
      )}
    >
      <BookCover book={book} className="max-w-52" />

      <div>
        {book.badge && (
          <p
            className={cn(
              "mb-4 inline-block px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em]",
              latest ? "bg-ink text-bg" : "bg-accent-soft text-accent",
            )}
          >
            {book.badge}
          </p>
        )}
        <h3 className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl">{book.title}</h3>
        <p className="mt-2 font-serif text-xl italic leading-snug text-muted">{book.subtitle}</p>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          {book.publisher} · {book.year}
          {book.credit && ` · ${book.credit}`}
        </p>

        {book.honor && (
          <p className="mt-4 flex items-start gap-2 text-sm font-semibold text-accent">
            <Award aria-hidden className="mt-0.5 size-4 shrink-0" />
            {book.honor}
          </p>
        )}
        <p className="mt-5 max-w-prose leading-relaxed">
          {book.summary}
          {book.chapter && <> <ChapterNote title={book.chapter} /></>}
        </p>

        <div className="mt-7">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Order from
          </p>
          <BuyLinks book={book} />
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-6 text-sm font-semibold">
          <Link href={`/books/${book.slug}`} prefetch className="inline-flex items-center gap-1.5 hover:text-accent">
            About this book <ArrowRight aria-hidden className="size-4" />
          </Link>
          {book.excerpt && (
            <a
              href={book.excerpt.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-accent"
            >
              Read an excerpt <ArrowUpRight aria-hidden className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {count > 0 && (
            <Link
              href={`/books/${book.slug}#coverage`}
              prefetch
              className="inline-flex items-center gap-1.5 hover:text-accent"
            >
              {summary.charAt(0).toUpperCase() + summary.slice(1)} <ArrowRight aria-hidden className="size-4" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
