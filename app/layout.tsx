import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { MotionSettings } from "@/components/MotionSettings";
import { PaletteSwitcher } from "@/components/PaletteSwitcher";
import { defaultPalette, paletteCss, palettes } from "@/data/palettes";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Author, Public Voice, Jewish Educator, and Legal Scholar`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary", creator: site.x.handle },
};

export const viewport: Viewport = {
  themeColor: "#0e141c", // dark Harbor Blue, the default
};

/**
 * Runs before first paint so a saved light choice and palette apply without a flash.
 * Dark is the default (the <html> element is rendered with `dark`); the system
 * preference is deliberately ignored.
 * A `?palette=<id>` link picks (and remembers) a palette, for sharing a preview.
 * Kept inline and dependency-free on purpose.
 */
const themeScript = `(function(){var d=document.documentElement,ids=${JSON.stringify(palettes.map((p) => p.id))};try{d.classList.toggle("dark",localStorage.getItem("theme")!=="light");var q=new URLSearchParams(location.search).get("palette");if(q&&ids.indexOf(q)>-1)localStorage.setItem("palette",q);var p=localStorage.getItem("palette");if(p&&ids.indexOf(p)>-1)d.dataset.palette=p;if(localStorage.getItem("coverage")==="list")d.dataset.coverage="list";if(localStorage.getItem("speaking")==="photo")d.dataset.speaking="photo"}catch(e){}})()`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Raymond P. Niro Professor",
  worksFor: { "@type": "CollegeOrUniversity", name: "DePaul University College of Law" },
  email: `mailto:${site.email}`,
  url: site.url,
  image: site.headshot ? `${site.url}${site.headshot}` : undefined,
  sameAs: site.socials.map((s) => s.url),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${newsreader.variable} ${inter.variable} antialiased`}
      data-palette={defaultPalette}
      data-coverage="cards"
      data-speaking="band"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: paletteCss() }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="btn btn-solid sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>
        <MotionSettings>
          <Navigation />
          {/* tabIndex lets the skip link move keyboard focus here, not just scroll. */}
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
          {site.paletteSwitcher && <PaletteSwitcher />}
        </MotionSettings>
      </body>
    </html>
  );
}
