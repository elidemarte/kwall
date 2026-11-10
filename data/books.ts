export type Book = {
  slug: string;
  title: string;
  subtitle: string;
  publisher: string;
  year: number;
  kind: "monograph" | "edited";
  /** Short label shown on the shelf, e.g. "Latest Monograph". */
  badge?: string;
  /** For edited volumes: how she is credited. */
  credit?: string;
  isbn?: string;
  /** One or two sentences for cards. */
  summary: string;
  /** Longer copy for the book's own page. */
  description: string[];
  themes: string[];
  /** Path under /public, e.g. "/covers/polarized.jpg". Typographic cover renders when absent. */
  cover?: string;
  /** Colors for the typographic placeholder cover. */
  tone: { bg: string; fg: string; rule: string };
  buy: { label: string; href: string }[];
  excerpt?: { label: string; href: string };
};

/**
 * TODO before launch: these are retailer *search* links, which always resolve.
 * Swap in direct product-page URLs when you have them.
 */
const retailers = (query: string) => {
  const q = encodeURIComponent(query);
  return [
    { label: "Bookshop.org", href: `https://bookshop.org/search?keywords=${q}` },
    { label: "Amazon", href: `https://www.amazon.com/s?k=${q}` },
    { label: "Barnes & Noble", href: `https://www.barnesandnoble.com/s/${q}` },
  ];
};

/**
 * TODO before launch: summaries and descriptions below are working copy written
 * for this site, not publisher jacket copy. Have Prof. Kwall approve or replace them.
 */
export const books: Book[] = [
  {
    slug: "polarized",
    title: "Polarized",
    subtitle: "Why American Jews are Divided and What to do About It",
    publisher: "Bloomsbury Press",
    year: 2026,
    kind: "monograph",
    badge: "Latest Monograph",
    isbn: "9798881842505", // from the Publishers Weekly listing URL; confirm
    summary:
      "A diagnosis of the rifts running through American Jewish life, and a case for how a divided community can find its way back to one another.",
    description: [
      "American Jews are divided: over religious practice, over politics, and over what they owe to one another. In her fourth monograph, Roberta Rosenthal Kwall examines how those divisions took hold and why they have deepened.",
      "Drawing on her scholarship in Jewish law and culture and on years of writing about the American Jewish community, Kwall goes beyond diagnosis to ask what can be done, and what a shared future might require.",
    ],
    themes: ["American Jewish life", "Religious practice", "Community and unity"],
    tone: { bg: "#efe6d0", fg: "#161c33", rule: "#9a2f2a" },
    buy: retailers("9798881842505"),
    excerpt: {
      label: "Read the excerpt in Fathom Journal",
      href: "https://fathomjournal.org/extract-polarized-why-american-jews-are-divided-and-what-to-do-about/",
    },
  },
  {
    slug: "remix-judaism",
    title: "Remix Judaism",
    subtitle: "Preserving Tradition in a Diverse World",
    publisher: "Rowman & Littlefield",
    year: 2020,
    kind: "monograph",
    summary:
      "A guide to making Jewish tradition personally meaningful, written for Jews who are not strictly observant but want a tradition worth passing on.",
    description: [
      "Remix Judaism offers a way of thinking about Jewish practice for people who do not see themselves as bound by Jewish law in the traditional sense, yet want a real connection to tradition.",
      "Kwall argues that selecting, personalizing, and consistently practicing rituals, from Shabbat and holidays to food, lifecycle moments, and mourning, is how tradition is preserved and transmitted across generations in a diverse world.",
    ],
    themes: ["Ritual and practice", "Transmission of tradition", "Non-Orthodox Judaism"],
    tone: { bg: "#6f2a2a", fg: "#f6efe2", rule: "#e3c768" },
    buy: retailers("Remix Judaism Roberta Rosenthal Kwall"),
    excerpt: {
      label: "Read an excerpt at eJewishPhilanthropy",
      href: "https://ejewishphilanthropy.com/creating-space-for-tikkun-olam-as-part-of-remix-judaism/",
    },
  },
  {
    slug: "myth-of-the-cultural-jew",
    title: "The Myth of the Cultural Jew",
    subtitle: "Culture and Law in Jewish Tradition",
    publisher: "Oxford University Press",
    year: 2015,
    kind: "monograph",
    summary:
      "An argument that Jewish law and Jewish culture cannot be pulled apart: each has shaped the other from the beginning.",
    description: [
      "Many Jews describe themselves as “cultural” rather than religious. The Myth of the Cultural Jew challenges the idea that the two can be separated.",
      "Applying cultural analysis to the Jewish legal tradition, Kwall shows that Jewish law is a product of human culture, and that Jewish culture is saturated with law. The book traces that relationship from antiquity to the debates dividing the Jewish movements today.",
    ],
    themes: ["Jewish law", "Cultural analysis", "Jewish identity"],
    tone: { bg: "#1f433d", fg: "#f6efe2", rule: "#e3c768" },
    buy: retailers("The Myth of the Cultural Jew Kwall"),
  },
  {
    slug: "soul-of-creativity",
    title: "The Soul of Creativity",
    subtitle: "Forging a Moral Rights Law for the United States",
    publisher: "Stanford University Press",
    year: 2010,
    kind: "monograph",
    summary:
      "The case for protecting an author’s rights of attribution and integrity in American law, grounded in the inner, intrinsic side of creative work.",
    description: [
      "American copyright law protects the economic value of creative work far better than it protects the author’s personal bond with it. The Soul of Creativity makes the case for changing that.",
      "Drawing on law, creativity theory, and religious and philosophical accounts of inspiration, Kwall argues that authorship has an intrinsic dimension the law should recognize, and proposes a moral rights framework for attribution and integrity suited to the United States.",
    ],
    themes: ["Moral rights", "Authorship", "Creativity theory", "Copyright"],
    tone: { bg: "#39304f", fg: "#f6efe2", rule: "#e3c768" },
    buy: retailers("The Soul of Creativity Kwall"),
  },
  {
    slug: "oxford-handbook-of-jewish-law",
    title: "The Oxford Handbook of Jewish Law",
    subtitle: "Co-edited with Zev Eleff and Chaim Saiman",
    publisher: "Oxford University Press",
    year: 2025,
    kind: "edited",
    badge: "Edited Volume",
    credit: "Co-editor and contributor",
    summary:
      "A major scholarly reference on Jewish law, co-edited by Kwall with Zev Eleff and Chaim Saiman. She also contributed to the volume.",
    description: [
      "The Oxford Handbook of Jewish Law brings together leading scholars to survey the field. Kwall served as co-editor with Zev Eleff and Chaim Saiman, and is also a contributor.",
    ],
    themes: ["Jewish law", "Reference"],
    tone: { bg: "#0f2747", fg: "#f6efe2", rule: "#e3c768" },
    buy: retailers("The Oxford Handbook of Jewish Law Eleff Kwall Saiman"),
  },
];

export const getBook = (slug: string) => books.find((b) => b.slug === slug);
export const fullTitle = (b: Book) =>
  b.kind === "monograph" ? `${b.title}: ${b.subtitle}` : b.title;
