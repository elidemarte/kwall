import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Award } from "lucide-react";
import { BookCover } from "@/components/BookCover";
import { BuyLinks } from "@/components/BuyLinks";
import { ChapterNote } from "@/components/ChapterNote";
import { MediaCard } from "@/components/MediaCard";
import { books, fullTitle, getBook } from "@/data/books";
import { coverageFor } from "@/data/media";
import { SectionLink } from "@/components/SectionLink";

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/books/[slug]">): Promise<Metadata> {
  const book = getBook((await params).slug);
  if (!book) return {};
  return {
    title: fullTitle(book),
    description: book.summary,
    alternates: { canonical: `/books/${book.slug}` },
  };
}

/**
 * Reading `params` suspends, so the page body sits in a Suspense boundary: navigating
 * here can show the page frame at once instead of blocking. Links to book pages use
 * `prefetch={true}`, which resolves the slug ahead of the click, so in production the
 * fallback is rarely seen.
 */
export default function BookPage({ params }: PageProps<"/books/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <BookContent params={params} />
    </Suspense>
  );
}

async function BookContent({ params }: { params: PageProps<"/books/[slug]">["params"] }) {
  const book = getBook((await params).slug);
  if (!book) notFound();

  const coverage = coverageFor(book.slug);
  const others = books.filter((b) => b.slug !== book.slug);

  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 lg:py-20">
          <SectionLink
            href="/#books"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink"
          >
            <ArrowLeft aria-hidden className="size-4" /> The Bookshelf
          </SectionLink>

          <div className="mt-10 grid gap-10 md:grid-cols-[17rem_1fr] md:gap-16">
            <BookCover book={book} className="max-w-64" priority />

            <div>
              {book.badge && <p className="eyebrow">{book.badge}</p>}
              <h1 className="mt-3 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">{book.title}</h1>
              <p className="mt-4 font-serif text-2xl italic leading-snug text-muted">{book.subtitle}</p>
              {book.honor && (
                <p className="mt-5 inline-flex items-start gap-2 border border-accent/40 bg-accent-soft px-3 py-2 text-sm font-semibold text-accent">
                  <Award aria-hidden className="mt-0.5 size-4 shrink-0" />
                  {book.honorHref ? (
                    <a
                      href={book.honorHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-1 underline-offset-4 hover:text-ink"
                    >
                      {book.honor}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    book.honor
                  )}
                </p>
              )}
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {book.publisher} · {book.year}
                {book.credit && ` · ${book.credit}`}
                {book.isbn && ` · ISBN ${book.isbn}`}
              </p>

              <div className="mt-8 max-w-prose space-y-5 font-serif text-xl leading-relaxed">
                {book.description.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {book.chapter && (
                  <p>
                    <ChapterNote title={book.chapter} />
                  </p>
                )}
              </div>

              <div id="order" className="mt-10 border-t border-line pt-8">
                <h2 className="eyebrow">Order the book</h2>
                <div className="mt-4">
                  <BuyLinks book={book} />
                </div>
                {book.excerpt && (
                  <a
                    href={book.excerpt.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link mt-6 inline-flex items-center gap-1.5 text-sm font-semibold"
                  >
                    {book.excerpt.label} <ArrowUpRight aria-hidden className="size-4" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {coverage.count > 0 && (
        <section
          id="coverage"
          aria-labelledby="coverage-title"
          className="border-b border-line bg-sunken py-16 lg:py-20"
        >
          <div className="wrap">
            <p className="eyebrow">{coverage.summary}</p>
            <h2 id="coverage-title" className="mt-3 font-serif text-4xl tracking-tight">
              In conversation about {book.title}
            </h2>
            <div>
              {!coverage.grouped ? (
                <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {coverage.items.map((item) => (
                    <li key={`${item.kind}-${item.url}`}>
                      <MediaCard item={item} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-10 space-y-12">
                  {coverage.groups.map((group) => (
                    <section key={group.title} aria-labelledby={`coverage-${group.noun}`}>
                      <h3
                        id={`coverage-${group.noun}`}
                        className="flex items-baseline gap-3 border-b border-line pb-3 text-sm font-semibold uppercase tracking-[0.12em]"
                      >
                        {group.title}
                      </h3>
                      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {group.items.map((item) => (
                          <li key={`${item.kind}-${item.url}`}>
                            <MediaCard item={item} />
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="more-title" className="py-16 lg:py-20">
        <div className="wrap">
          <h2 id="more-title" className="eyebrow">
            More from the bookshelf
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {others.map((b) => (
              <li key={b.slug}>
                <Link href={`/books/${b.slug}`} prefetch className="group block">
                  {/* Jackets differ in shape; seat them on a common baseline (5:8 fits the tallest) so titles line up. */}
                  <div className="flex aspect-[5/8] items-end">
                    <BookCover book={b} className="transition-transform group-hover:-translate-y-1" />
                  </div>
                  <span className="mt-4 block font-serif text-xl leading-tight group-hover:underline">{b.title}</span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.12em] text-muted">
                    {b.publisher} <span className="whitespace-nowrap">· {b.year}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
