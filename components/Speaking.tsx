import Image from "next/image";
import Link from "next/link";
import { expertise, speakingFormats } from "@/data/bio";
import { getBook } from "@/data/books";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import { TourLine } from "./TourLine";

/**
 * "Speaking & Teaching": her portrait beside what she offers, then her three areas
 * of expertise, each with the books that speak to it.
 */
export function Speaking() {
  return (
    <section id="speaking" aria-labelledby="speaking-title" className="border-b border-line py-20 lg:py-28">
      <div className="wrap grid items-start gap-12 md:grid-cols-[minmax(0,22rem)_1fr] lg:grid-cols-[27.5rem_1fr] lg:gap-24">
        {site.headshot && (
          <Reveal>
            <Image
              src={site.headshot}
              alt={`Portrait of ${site.name}`}
              width={959}
              height={1200}
              sizes="(min-width: 1024px) 27.5rem, (min-width: 768px) 22rem, 100vw"
              className="aspect-[4/5] w-full max-w-sm object-cover md:max-w-none"
            />
          </Reveal>
        )}

        <Reveal delay={100}>
          <h2 id="speaking-title" className="font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl">
            Speaking &amp; Teaching
          </h2>
          <p className="mt-6 max-w-[31em] font-serif text-xl leading-relaxed text-muted">
            Professor Kwall addresses congregations, community organizations and legal audiences
            across the country, drawing on her scholarship in Jewish law and culture and her writing on
            secular and Jewish law and the American Jewish community.
          </p>

          <ul className="mt-11 space-y-4">
            {speakingFormats.map((f) => (
              <li key={f} className="font-serif text-2xl leading-snug">
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={`mailto:${site.email}?subject=Speaking%20invitation`} className="btn btn-solid">
              Invite Professor Kwall
            </a>
            <a href={`mailto:${site.email}`} className="link text-[0.95rem]">
              {site.email}
            </a>
          </div>

          <TourLine className="mt-7 text-sm leading-relaxed text-muted" />
        </Reveal>
      </div>

      <Reveal className="wrap mt-16 lg:mt-24">
        <h3 className="eyebrow">Areas of Expertise</h3>
        <ul className="mt-6 grid border-t border-line md:grid-cols-3">
          {expertise.map((area) => (
            <li
              key={area.title}
              className="flex flex-col border-b border-line py-6 md:border-b-0 md:border-l md:px-8 md:py-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <p className="font-serif text-xl leading-snug">{area.title}</p>
              <p className="mt-auto pt-5 text-sm text-muted">
                <span className="sr-only">Related books: </span>
                {area.books
                  .map((slug) => getBook(slug))
                  .filter((b) => b !== undefined)
                  .map((b, i, all) => (
                    <span key={b.slug}>
                      <Link href={`/books/${b.slug}`} prefetch className="italic text-ink hover:text-accent hover:underline">
                        {b.title}
                      </Link>
                      {i < all.length - 1 && " · "}
                    </span>
                  ))}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
