import { AtSign, Mail } from "lucide-react";
import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading id="contact-title" eyebrow="Contact & Booking" title="Invite Prof. Kwall to speak">
            She speaks to congregations, community organizations, universities, and conferences, in
            person and online. Share a few details and she will be in touch.
          </SectionHeading>

          <ul className="mt-10 space-y-5">
            <li className="flex items-start gap-4">
              <Mail aria-hidden className="mt-1 size-5 text-accent" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Email</p>
                <a href={`mailto:${site.email}`} className="link font-serif text-xl">
                  {site.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <AtSign aria-hidden className="mt-1 size-5 text-accent" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">X</p>
                <a href={site.x.url} target="_blank" rel="noopener noreferrer" className="link font-serif text-xl">
                  {site.x.handle}
                </a>
              </div>
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
