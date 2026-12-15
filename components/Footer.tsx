import Link from "next/link";
import { nav, site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";
import { SectionLink } from "./SectionLink";

export function Footer() {
  return (
    <footer className="border-t border-line bg-sunken">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl">{site.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{site.role}</p>
          <SocialLinks className="mt-5 -ml-2" />
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Contact</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="link">
                {site.email}
              </a>
            </li>
            <li>
              <SectionLink href="/#contact" className="text-muted hover:text-ink">
                Speaking inquiries
              </SectionLink>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="wrap py-5 text-xs text-muted">© {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
