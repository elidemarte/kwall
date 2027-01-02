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

  /** Portrait crop (4:5) of the studio headshot, used in About and Speaking. */
  headshot: "/headshot.jpg" as string | null,

  /**
   * The browser-tab icon. "initials": RK on navy. "headshot": her portrait in a circle.
   * The files are in public/icons/. Phone home screens always use the portrait.
   */
  favicon: "headshot" as "initials" | "headshot",

  /**
   * How the home page's Public Voice section looks. "cards": featured pieces as
   * picture cards, then a short list. "list": every piece as a row,
   * featured ones raised in the list. Both follow the same tabs.
   */
  publicVoiceLayout: "cards" as "cards" | "list",

  /** The book the hero and navigation treat as the current release. */
  featuredBook: "polarized",
} as const;

/** The file behind each `site.favicon` choice. */
export const favicons = {
  initials: { url: "/icons/initials.svg", type: "image/svg+xml" },
  headshot: { url: "/icons/headshot.png", type: "image/png" },
} as const;

export const nav = [
  { label: "Books", href: "/#books" },
  { label: "Public Voice", href: "/#voice" },
  { label: "Speaking", href: "/#speaking" },
  { label: "Events", href: "/#events" },
  { label: "About", href: "/#about" },
] as const;
