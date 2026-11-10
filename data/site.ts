/**
 * Site-wide settings. Edit here to change the name, contact details,
 * domain, or headshot used across every page.
 */
export const site = {
  name: "Roberta Rosenthal Kwall",
  shortName: "Roberta Kwall",
  role: "Raymond P. Niro Professor, DePaul University College of Law",
  descriptors: ["Scholar", "Author", "Legal Theorist", "Public Voice"],
  description:
    "Roberta Rosenthal Kwall is the Raymond P. Niro Professor at DePaul University College of Law and the author of four monographs on Jewish law and culture, creativity, and authorship, most recently Polarized (Bloomsbury, 2026).",

  // TODO: set NEXT_PUBLIC_SITE_URL (or change the fallback) once the domain is chosen.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.robertakwall.com",

  email: "rkwall@depaul.edu",
  x: { handle: "@robertakwall", url: "https://x.com/robertakwall" },

  /**
   * Put a photo at public/headshot.jpg and set this to "/headshot.jpg".
   * While it is null the About section renders without a portrait.
   */
  headshot: null as string | null,

  /** The book the hero, navigation, and press kit treat as the current release. */
  featuredBook: "polarized",
} as const;

export const nav = [
  { label: "Books", href: "/#books" },
  { label: "Public Voice", href: "/#voice" },
  { label: "Events", href: "/#events" },
  { label: "About", href: "/#about" },
  { label: "Press Kit", href: "/press" },
] as const;
