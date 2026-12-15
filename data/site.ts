/**
 * Site-wide settings. Edit here to change the name, contact details,
 * domain, or headshot used across every page.
 */
export const site = {
  name: "Roberta Rosenthal Kwall",
  shortName: "Roberta Kwall",
  role: "Raymond P. Niro Professor, DePaul University College of Law",
  descriptors: ["Author", "Public Voice", "Jewish Educator", "Legal Scholar"],
  description:
    "Roberta Rosenthal Kwall is the Raymond P. Niro Professor at DePaul University College of Law and the author of four monographs on Jewish law and culture, creativity, and authorship, most recently Polarized (Bloomsbury, 2026), shortlisted for the 2026 Jonathan Sacks Book Prize. She is available for Scholar-in-Residence lectures, classes, interfaith programs, and CLE lectures.",

  // TODO: set NEXT_PUBLIC_SITE_URL (or change the fallback) once the domain is chosen.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.robertakwall.com",

  email: "rkwall@depaul.edu",
  x: { handle: "@robertakwall", url: "https://x.com/robertakwall" },

  /** Shown as icons in the header, contact section and footer, in this order. */
  socials: [
    { id: "x", label: "X", handle: "@robertakwall", url: "https://x.com/robertakwall" },
    { id: "facebook", label: "Facebook", handle: "roberta.kwall", url: "https://www.facebook.com/roberta.kwall/" },
    { id: "instagram", label: "Instagram", handle: "@robertarosenthalkwall", url: "https://www.instagram.com/robertarosenthalkwall/" },
    { id: "linkedin", label: "LinkedIn", handle: "Roberta Kwall", url: "https://www.linkedin.com/in/roberta-kwall-84179b341/" },
  ],

  /**
   * Portrait crop (4:5) of the studio headshot, used in About and the hero.
   * The full-width original is offered to press at /headshot-wide.jpg.
   */
  headshot: "/headshot.jpg" as string | null,
  headshotWide: "/headshot-wide.jpg",

  /**
   * Shows the floating "Colors" button for trying palettes (data/palettes.ts).
   * Turn off before launch, once a palette is chosen as `defaultPalette`.
   */
  paletteSwitcher: true,

  /** The book the hero, navigation, and press kit treat as the current release. */
  featuredBook: "polarized",
} as const;

export const nav = [
  { label: "Books", href: "/#books" },
  { label: "Public Voice", href: "/#voice" },
  { label: "Speaking", href: "/#speaking" },
  { label: "Events", href: "/#events" },
  { label: "About", href: "/#about" },
] as const;
