import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { favicons, site } from "@/data/site";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { MotionSettings } from "@/components/MotionSettings";
import { themeCss } from "@/data/theme";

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
  icons: { icon: favicons[site.favicon], apple: "/icons/apple-touch-icon.png" },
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
  themeColor: "#f6f8fb", // Harbor Blue page background (data/theme.ts)
};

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
      className={`${newsreader.variable} ${inter.variable} antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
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
        </MotionSettings>
        <Analytics />
      </body>
    </html>
  );
}
