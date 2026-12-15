import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, Download, Mail } from "lucide-react";
import { BookCover } from "@/components/BookCover";
import { CopyButton } from "@/components/CopyButton";
import { SocialLinks } from "@/components/SocialLinks";
import { longBio, shortBio } from "@/data/bio";
import { fullTitle, getBook } from "@/data/books";
import { mediaSorted } from "@/data/media";
import { site } from "@/data/site";
import { formatMonth } from "@/lib/dates";
import { SectionLink } from "@/components/SectionLink";

export const metadata: Metadata = {
  title: "Press Kit",
  description: `Biography, book details, and selected coverage for ${site.name}.`,
  alternates: { canonical: "/press" },
};

function Block({ id, title, action, children }: { id: string; title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-5 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-12">
      <div className="flex items-start justify-between gap-4 md:block">
        <h2 id={id} className="eyebrow">
          {title}
        </h2>
        {action && <div className="md:mt-4">{action}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function PressPage() {
  const book = getBook(site.featuredBook)!;
  const selected = mediaSorted.filter((m) => m.selected);

  return (
    <div className="wrap py-14 lg:py-20">
      <header className="max-w-3xl pb-12">
        <p className="eyebrow">Press Kit</p>
        <h1 className="mt-3 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">
          For journalists, hosts, and event organizers
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Biography, book details, and selected coverage, ready to quote. For interviews, review
          copies, and photographs, write to{" "}
          <a href={`mailto:${site.email}`} className="link">
            {site.email}
          </a>
          .
        </p>
      </header>

      <Block id="press-book" title="The new book">
        <div className="grid gap-8 sm:grid-cols-[10rem_1fr]">
          <BookCover book={book} className="max-w-40" />
          <div>
            <h3 className="font-serif text-3xl leading-tight">{fullTitle(book)}</h3>
            {book.honor && (
              <p className="mt-3 flex items-start gap-2 text-sm font-semibold text-accent">
                <Award aria-hidden className="mt-0.5 size-4 shrink-0" />
                {book.honor}
              </p>
            )}
            <dl className="mt-5 grid grid-cols-[7rem_1fr] gap-y-2 text-sm">
              <dt className="text-muted">Author</dt>
              <dd>{site.name}</dd>
              <dt className="text-muted">Publisher</dt>
              <dd>{book.publisher}</dd>
              <dt className="text-muted">Published</dt>
              <dd>{book.year}</dd>
              {book.isbn && (
                <>
                  <dt className="text-muted">ISBN</dt>
                  <dd>{book.isbn}</dd>
                </>
              )}
            </dl>
            <p className="mt-5 max-w-prose leading-relaxed">{book.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/books/${book.slug}`} prefetch className="btn btn-solid">
                Book page
              </Link>
              {book.excerpt && (
                <a href={book.excerpt.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  Read the excerpt <ArrowUpRight aria-hidden className="size-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </Block>

      <Block id="press-short" title="Short bio" action={<CopyButton text={shortBio} label="Copy bio" />}>
        <p className="max-w-prose font-serif text-xl leading-relaxed">{shortBio}</p>
      </Block>

      <Block id="press-long" title="Full bio" action={<CopyButton text={longBio.join("\n\n")} label="Copy bio" />}>
        <div className="max-w-prose space-y-5 leading-relaxed">
          {longBio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Block>

      <Block id="press-coverage" title="Selected coverage">
        <ul className="divide-y divide-line border-b border-line">
          {selected.map((m) => (
            <li key={m.url}>
              <a
                href={m.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-1 py-4 first:pt-0 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
              >
                <span className="font-serif text-xl leading-snug group-hover:underline">
                  {m.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <span className="text-sm text-muted">
                  {m.outlet} · {formatMonth(m.date)}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <SectionLink href="/#voice" className="link mt-6 inline-block text-sm font-semibold">
          See all writing and media
        </SectionLink>
      </Block>

      <Block id="press-assets" title="Photos & covers">
        <div className="grid gap-8 sm:grid-cols-[14rem_1fr] sm:items-start">
          {site.headshot && (
            <Image
              src={site.headshot}
              alt={`Portrait of ${site.name}`}
              width={959}
              height={1200}
              sizes="14rem"
              className="aspect-[4/5] w-full max-w-56 object-cover"
            />
          )}
          <div>
            <p className="max-w-prose leading-relaxed">
              A high-resolution author photograph for coverage of Prof. Kwall and her work. Cover art
              is available on request.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={site.headshotWide} download="roberta-rosenthal-kwall.jpg" className="btn btn-solid">
                <Download aria-hidden className="size-4" /> Download photo
              </a>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent("Press request")}`} className="btn btn-outline">
                <Mail aria-hidden className="size-4" /> Request cover art
              </a>
            </div>
          </div>
        </div>
      </Block>

      <Block id="press-contact" title="Contact">
        <p className="font-serif text-xl">
          <a href={`mailto:${site.email}`} className="link">
            {site.email}
          </a>
        </p>
        <SocialLinks variant="list" className="mt-5" />
        <p className="mt-5 text-sm text-muted">
          To book a talk, use the{" "}
          <SectionLink href="/#contact" className="link">
            speaking inquiry form
          </SectionLink>
          .
        </p>
      </Block>
    </div>
  );
}
