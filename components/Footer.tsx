import { nav, site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";
import { SectionLink } from "./SectionLink";

export function Footer() {
  return (
    <footer className="bg-navy text-cream [&_:focus-visible]:outline-gold">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl">{site.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream-muted">{site.role}</p>
          <SocialLinks className="mt-5 -ml-2" onNavy />
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow text-gold">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <SectionLink href={item.href} className="text-cream-muted hover:text-cream">
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow text-gold">Contact</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="link text-cream decoration-gold hover:text-gold">
                {site.email}
              </a>
            </li>
            <li>
              <SectionLink href="/#contact" className="text-cream-muted hover:text-cream">
                Speaking inquiries
              </SectionLink>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-2 py-5 text-xs text-cream-muted">
          <p>© {site.name}. All rights reserved.</p>
          <p>
            Developed by{" "}
            <a
              href="https://www.linkedin.com/in/elidemarte/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-cream-muted/50 underline-offset-4 transition-colors hover:text-cream"
            >
              Eli DeMarte
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
