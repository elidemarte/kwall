"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { nav, site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";
import { SectionLink } from "./SectionLink";

/** How long the mobile menu takes to open or close. */
const MENU_CLOSE_MS = 220;

export function Navigation() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <SectionLink
          href="/"
          className="font-serif text-lg leading-none tracking-tight sm:text-xl"
          onClick={() => setOpen(false)}
          scrollDelay={open ? MENU_CLOSE_MS + 20 : 0}
        >
          {site.name}
        </SectionLink>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {nav.map((item) => (
            <SectionLink
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </SectionLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SocialLinks className="mr-1 hidden border-r border-line pr-3 md:flex" />
          <SectionLink href="/#contact" className="btn btn-solid hidden min-h-10 px-4 py-2 sm:inline-flex">
            Invite to Speak
          </SectionLink>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden className="size-4" /> : <Menu aria-hidden className="size-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Primary"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: MENU_CLOSE_MS / 1000, ease: "easeOut" }}
            className="overflow-hidden border-t border-line bg-bg lg:hidden"
          >
            {/* Scrolls by itself when the screen is shorter than the menu, e.g. a phone on its side. */}
            <div className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto overscroll-contain">
              <ul className="wrap flex flex-col py-3">
                {[...nav, { label: "Invite to Speak", href: "/#contact" }].map((item) => (
                  <li key={item.href}>
                    <SectionLink
                      href={item.href}
                      onClick={() => setOpen(false)}
                      scrollDelay={MENU_CLOSE_MS + 20}
                      className="block border-b border-line py-3.5 font-serif text-xl last:border-0"
                    >
                      {item.label}
                    </SectionLink>
                  </li>
                ))}
              </ul>
              <div className="wrap border-t border-line py-3">
                <SocialLinks className="-ml-2" />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
