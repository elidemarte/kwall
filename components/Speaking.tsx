import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { expertise, speakingFormats } from "@/data/bio";
import { getBook } from "@/data/books";
import { site } from "@/data/site";
import { TourLine } from "./TourLine";
import { SectionLink } from "./SectionLink";

/**
 * "Speaking & Teaching". Two layouts are rendered and CSS shows one, picked in the
 * palette switcher (`data-speaking` on <html>): "band" is the navy band, "photo"
 * is the plain split with her portrait. Remove the loser once she has chosen.
 */
export function Speaking() {
  return (
    <section id="speaking" aria-label="Speaking & Teaching">
      <SpeakingBand />
      <SpeakingPhoto />
    </section>
  );
}

/** Original layout: navy band, the formats as ruled lines, and the three areas of expertise. */
function SpeakingBand() {
  return (
    <div className="speaking-band relative bg-navy py-20 text-cream lg:py-28">
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gold" />
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Speaking &amp; Teaching</p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl">
              Bring Prof. Kwall to your community
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream-muted">
              Available for speaking engagements and classes for synagogues, Jewish organizations,
              interfaith audiences, and the legal community.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SectionLink href="/#contact" className="btn btn-gold">
                Invite to Speak <ArrowRight aria-hidden className="size-4" />
              </SectionLink>
              <a href={`mailto:${site.email}`} className="btn btn-on-navy">
                <Mail aria-hidden className="size-4" /> {site.email}
              </a>
            </div>
          </div>

          <ul className="border-t border-cream/15">
            {speakingFormats.map((f) => (
              <li key={f} className="border-b border-cream/15 py-5 font-serif text-2xl leading-snug">
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 lg:mt-20">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Areas of Expertise</h3>
          <ul className="mt-6 grid gap-px bg-cream/15 md:grid-cols-3">
            {expertise.map((area) => (
              <li key={area.title} className="flex flex-col bg-navy p-6 md:first:pl-0 md:last:pr-0 lg:p-8">
                <p className="font-serif text-xl leading-snug">{area.title}</p>
                <p className="mt-auto pt-5 text-sm text-cream-muted">
                  <span className="sr-only">Related books: </span>
                  {area.books
                    .map((slug) => getBook(slug))
                    .filter((b) => b !== undefined)
                    .map((b, i, all) => (
                      <span key={b.slug}>
                        <Link href={`/books/${b.slug}`} prefetch className="italic text-cream hover:text-gold hover:underline">
                          {b.title}
                        </Link>
                        {i < all.length - 1 && " · "}
                      </span>
                    ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Simpler layout: un-framed portrait beside a plain list of what she offers. */
function SpeakingPhoto() {
  return (
    <div className="speaking-photo border-b border-line py-20 lg:py-28">
      <div className="wrap grid items-start gap-12 md:grid-cols-[minmax(0,22rem)_1fr] lg:grid-cols-[27.5rem_1fr] lg:gap-24">
        {site.headshot && (
          <Image
            src={site.headshot}
            alt={`Portrait of ${site.name}`}
            width={959}
            height={1200}
            sizes="(min-width: 1024px) 27.5rem, (min-width: 768px) 22rem, 100vw"
            className="aspect-[4/5] w-full max-w-sm object-cover md:max-w-none"
          />
        )}

        <div>
          <h2 className="font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl">Speaking &amp; Teaching</h2>
          <p className="mt-6 max-w-[31em] font-serif text-xl leading-relaxed text-muted">
            Professor Kwall speaks and teaches for congregations, community organizations and legal
            audiences across the country, drawing on her scholarship in Jewish law and culture and her
            writing on the American Jewish community.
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
        </div>
      </div>
    </div>
  );
}
