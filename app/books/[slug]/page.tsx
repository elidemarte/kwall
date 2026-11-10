import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BookCover } from "@/components/BookCover";
import { BuyLinks } from "@/components/BuyLinks";
import { MediaCard } from "@/components/MediaCard";
import { books, fullTitle, getBook } from "@/data/books";
import { mediaSorted } from "@/data/media";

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

export default async function BookPage({ params }: PageProps<"/books/[slug]">) {
  const book = getBook((await params).slug);
  if (!book) notFound();

  const coverage = mediaSorted.filter((m) => m.book === book.slug);
  const others = books.filter((b) => b.slug !== book.slug);

  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 lg:py-20">
          <Link href="/#books" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink">
            <ArrowLeft aria-hidden className="size-4" /> The Bookshelf
          </Link>

          <div className="mt-10 grid gap-10 md:grid-cols-[17rem_1fr] md:gap-16">
            <BookCover book={book} className="max-w-64" priority />

            <div>
              {book.badge && <p className="eyebrow">{book.badge}</p>}
              <h1 className="mt-3 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">
                {book.title}
              </h1>
              <p className="mt-4 font-serif text-2xl italic leading-snug text-muted">{book.subtitle}</p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {book.publisher} · {book.year}
                {book.credit && ` · ${book.credit}`}
                {book.isbn && ` · ISBN ${book.isbn}`}
              </p>

              <div className="mt-8 max-w-prose space-y-5 font-serif text-xl leading-relaxed">
                {book.description.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <ul className="mt-7 flex flex-wrap gap-2">
                {book.themes.map((t) => (
                  <li key={t} className="border border-line px-2.5 py-1 text-xs text-muted">
                    {t}
                  </li>
                ))}
              </ul>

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

      {coverage.length > 0 && (
        <section id="coverage" aria-labelledby="coverage-title" className="border-b border-line bg-sunken py-16 lg:py-20">
          <div className="wrap">
            <p className="eyebrow">Reviews, Interviews &amp; Podcasts</p>
            <h2 id="coverage-title" className="mt-3 font-serif text-4xl tracking-tight">
              In conversation about {book.title}
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {coverage.map((item) => (
                <li key={item.url}>
                  <MediaCard item={item} />
                </li>
              ))}
            </ul>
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
                <Link href={`/books/${b.slug}`} className="group block">
                  <BookCover book={b} className="transition-transform group-hover:-translate-y-1" />
                  <span className="mt-4 block font-serif text-xl leading-tight group-hover:underline">
                    {b.title}
                  </span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.12em] text-muted">
                    {b.publisher} · {b.year}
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
