import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award } from "lucide-react";
import { outlets } from "@/data/bio";
import { getBook } from "@/data/books";
import { site } from "@/data/site";
import { BookCover } from "./BookCover";
import { NextAppearance } from "./NextAppearance";
import { SectionLink } from "./SectionLink";

/**
 * Dual-focus hero: the person on the left, the current release on the right.
 * The release card is deliberately a contained panel so the page reads as
 * her site, not a single-book landing page.
 */
export function Hero() {
  const book = getBook(site.featuredBook)!;

  return (
    <section aria-labelledby="hero-title" className="border-b border-line">
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:py-24">
        {/* ── The scholar ── */}
        <div>
          <p className="eyebrow">{`${site.descriptors.slice(0, -1).join(", ")}, and ${site.descriptors.at(-1)}`}</p>
          <h1
            id="hero-title"
            className="mt-5 font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl"
          >
            Roberta
            <br />
            Rosenthal Kwall
          </h1>
          <p className="mt-6 text-sm font-medium uppercase tracking-[0.12em] text-muted">
            {site.role}
          </p>
          <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
            An internationally renowned scholar and keen observer of the American Jewish community
            whose work focuses on Jewish law and culture; the intersection of law and social norms;
            and religion and human creativity.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <SectionLink href="/#books" className="btn btn-solid">
              Explore the Bookshelf <ArrowRight aria-hidden className="size-4" />
            </SectionLink>
            <SectionLink href="/#voice" className="btn btn-outline">
              Writing &amp; Media
            </SectionLink>
          </div>

          <div className="mt-12 border-t border-line pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Writing has appeared in
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-serif text-lg italic text-muted">
              {outlets.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── The latest release ── */}
        <aside
          aria-labelledby="feature-title"
          className="relative bg-navy p-6 text-cream shadow-2xl shadow-black/20 sm:p-9"
        >
          <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gold" />
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Latest Release
            </p>
            <p className="text-xs uppercase tracking-[0.12em] text-cream-muted">
              {book.publisher} · {book.year}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-[minmax(0,9.5rem)_1fr] items-start gap-6 sm:grid-cols-[minmax(0,11.5rem)_1fr] sm:gap-8">
            <BookCover book={book} priority />
            <div>
              <h2 id="feature-title" className="font-serif text-4xl leading-none sm:text-5xl">
                {book.title}
              </h2>
              <p className="mt-3 font-serif text-lg italic leading-snug text-cream/85 sm:text-xl">
                {book.subtitle}
              </p>
              {book.honor && (
                <p className="mt-4 hidden items-start gap-2 text-xs font-semibold uppercase leading-relaxed tracking-[0.12em] text-gold sm:flex">
                  <Award aria-hidden className="mt-px size-4 shrink-0" />
                  {book.honor}
                </p>
              )}
              <p className="mt-4 hidden text-sm leading-relaxed text-cream-muted sm:block">
                {book.summary}
              </p>
            </div>
          </div>
          {book.honor && (
            <p className="mt-5 flex items-start gap-2 text-xs font-semibold uppercase leading-relaxed tracking-[0.12em] text-gold sm:hidden">
              <Award aria-hidden className="mt-px size-4 shrink-0" />
              {book.honor}
            </p>
          )}
          <p className="mt-4 text-sm leading-relaxed text-cream-muted sm:hidden">{book.summary}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`/books/${book.slug}#order`} prefetch className="btn btn-gold">
              Order Book
            </Link>
            {book.excerpt && (
              <a
                href={book.excerpt.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-on-navy"
              >
                Read Excerpt <ArrowUpRight aria-hidden className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            <Link href="/press" className="btn btn-on-navy">
              Press Kit
            </Link>
          </div>

          <div className="mt-7">
            <NextAppearance />
          </div>
        </aside>
      </div>
    </section>
  );
}
