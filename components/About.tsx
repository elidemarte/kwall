import Image from "next/image";
import { appointments, casebooks, courses, education, expertise, honors, longBio } from "@/data/bio";
import { site } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

function Fact({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-5">
      <h3 className="eyebrow">{title}</h3>
      <div className="mt-3 text-sm leading-relaxed">{children}</div>
    </div>
  );
}

const Pairs = ({ rows }: { rows: { head: string; sub: string }[] }) => (
  <ul className="space-y-3">
    {rows.map((r) => (
      <li key={r.head}>
        <span className="block font-medium">{r.head}</span>
        {r.sub && <span className="block text-muted">{r.sub}</span>}
      </li>
    ))}
  </ul>
);

/** Photo mode, side by side: spread the bio's paragraphs if it is the shorter column. */
const evenBottoms = "lg:[[data-speaking=photo]_&]:flex lg:[[data-speaking=photo]_&]:flex-col lg:[[data-speaking=photo]_&]:justify-between";

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-2">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
);

/**
 * Full biography on the left; the academic profile as scannable facts on the right.
 * When the Speaking section uses her photo (`data-speaking="photo"`), the portrait
 * here is hidden, and the two columns are made to end level: the shorter one
 * spreads its spacing to match the taller.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-b border-line bg-sunken py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading id="about-title" eyebrow="About" title="Scholar, teacher, and public voice" />

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:[[data-speaking=photo]_&]:grid-cols-[1.15fr_1fr]">
          <div className={`space-y-6 font-serif text-xl leading-relaxed ${evenBottoms}`}>
            {site.headshot && (
              <figure className="relative mb-10 w-full max-w-sm [[data-speaking=photo]_&]:hidden">
                <span aria-hidden className="absolute -right-3 -bottom-3 size-full border border-accent/40" />
                <Image
                  src={site.headshot}
                  alt={`Portrait of ${site.name}`}
                  width={959}
                  height={1200}
                  sizes="(min-width: 640px) 24rem, 100vw"
                  className="relative aspect-[4/5] w-full object-cover"
                />
              </figure>
            )}
            {longBio.map((p, i) => (
              <p key={i} className={i === 0 ? "" : "text-[1.15rem] text-muted"}>
                {p}
              </p>
            ))}
          </div>

          <div className="grid content-start gap-8 sm:grid-cols-2 lg:grid-cols-1 lg:[[data-speaking=photo]_&]:content-between">
            <Fact title="Appointments">
              <Pairs rows={appointments.map((a) => ({ head: a.place, sub: a.detail }))} />
            </Fact>
            <Fact title="Education">
              <Pairs rows={education.map((e) => ({ head: e.school, sub: e.detail }))} />
            </Fact>
            <Fact title="Honors">
              <Bullets items={honors} />
            </Fact>
            <Fact title="Legal Casebooks">
              <Bullets items={casebooks} />
            </Fact>
            <Fact title="Courses at Reichman University">
              <Bullets items={courses.map((c) => `“${c}”`)} />
            </Fact>
            <Fact title="Areas of Expertise">
              <Bullets items={expertise.map((e) => e.title)} />
            </Fact>
          </div>
        </div>
      </div>
    </section>
  );
}
