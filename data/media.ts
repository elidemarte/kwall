export type MediaKind = "oped" | "excerpt" | "podcast" | "review" | "interview";

export type MediaItem = {
  kind: MediaKind;
  title: string;
  outlet: string;
  /** YYYY-MM */
  date: string;
  url: string;
  /** Host, reviewer, or interviewer line. */
  by?: string;
  /** Slug of the book this item is about, if any. Shows it on that book's page. */
  book?: string;
  /**
   * A 16:9 picture for the item's featured card (e.g. a video still), under public/media/.
   * Without one, the card shows the outlet's name in type instead.
   */
  image?: string;
  /**
   * Leads Public Voice in each tab it belongs to, newest first: as a card in the
   * cards layout, as a larger row in the list layout. The tests allow up to three.
   */
  featured?: boolean;
};

type Extra = Pick<MediaItem, "by" | "book" | "featured" | "image">;
const make =
  (kind: MediaKind) =>
  (title: string, outlet: string, date: string, url: string, extra: Extra = {}): MediaItem => ({
    kind,
    title,
    outlet,
    date,
    url,
    ...extra,
  });

const oped = make("oped");
const excerpt = make("excerpt");
const podcast = make("podcast");
const review = make("review");
const interview = make("interview");

export const WSJ = "The Wall Street Journal";
const JJ = "Jewish Journal";
const JTA = "Jewish Telegraphic Agency";
const FWD = "The Forward";

const P = { book: "polarized" };
const R = { book: "remix-judaism" };

/**
 * Source: "Kwall Public Voice Works". To add an item, append one line.
 * Order does not matter; the site sorts by date, newest first.
 */
export const media: MediaItem[] = [
  // ── Polarized: television interview (a video, filed with interviews) ────
  interview("American View: Polarized", "i24NEWS", "2026-12", "https://www.youtube.com/watch?v=dHHthIZvgpM", {
    ...P,
    by: "With i24NEWS reporter Mike Wagenheim · 30-minute interview",
    image: "/media/i24-american-view-studio.jpg",
    featured: true,
  }),

  // ── Polarized: podcasts ────────────────────────────────────────────────
  podcast("IsraelCast", "JNF-USA", "2026-09", "https://www.jnf.org/menu-3/news-media/israelcast/roberta-rosenthal-kwall", { ...P, by: "Hosted by Steven Shalowitz" }),
  // VERIFY: this is a Google Drive file link; confirm it is shared publicly or replace with the episode page.
  podcast("The Contrarian", "The Contrarian", "2026-09", "https://drive.google.com/file/d/1HhsDg5-23991iNTh8ODfhDpcF-u4Z861/view?usp=drive_link", { ...P, by: "Hosted by David L. Bernstein" }),
  podcast("Think Twice: Is Jewish Unity in a Polarized Nation Possible?", "JNS", "2026-10", "https://www.jns.org/jns-tv/think-twice/is-jewish-unity-in-a-polarized-nation-possible", { ...P, by: "Hosted by Jonathan Tobin" }),
  podcast("The Jewish Tomorrow", "American Jewish University", "2026-10", "https://podcasts.apple.com/us/podcast/the-jewish-tomorrow-reimagining-the-jewish-future/id1891430740", { ...P, by: "Hosted by Robert Richman" }),
  podcast("A House Divided: Can American Jews Find Common Ground?", "Common Faith", "2026-11", "https://common-faith.simplecast.com/episodes/a-house-divided-can-american-jews-find-common-ground", { ...P, by: "Hosted by Elliot Cosgrove and Jon Frankel" }),
  podcast("Martini Judaism", "Religion News Service", "2026-11", "https://religionnews.com/2026/10/29/why-american-jews-are-divided/", { ...P, by: "Hosted by Jeffrey Salkin" }),
  podcast("Healing the Fractures, Ep. 64", "Orthonomics", "2026-11", "https://a45f80ea-ae3e-4002-b690-d9a2e3c56207.libsyn.com/64-healing-the-fractures-with-roberta-rosenthal-kwall", { ...P, by: "Hosted by Mark Trencher" }),

  // ── Polarized: reviews ─────────────────────────────────────────────────
  review("Review: Polarized", "Publishers Weekly", "2026-08", "https://www.publishersweekly.com/9798881842505", { ...P }),
  review("Diagnosing and Prescribing the Cure for What Ails US Jews", "The Times of Israel", "2026-09", "https://blogs.timesofisrael.com/diagnosing-and-prescribing-the-cure-for-what-ails-us-jews/", { ...P, by: "Reviewed by Jay Tcath" }),
  review("Review: Polarized", "Jewish Book Council", "2026-09", "https://www.jewishbookcouncil.org/book/polarized-why-american-jews-are-divided-and-what-to-do-about-it", { ...P, by: "Reviewed by Marc Katz" }),
  review("Review: Polarized", "Commentary", "2026-11", "https://www.commentary.org/articles/rabbiabraham/polarized-american-jews-kwall/", { ...P, by: "Reviewed by Steven Abraham" }),
  review("Unstuck in the Middle with You", JJ, "2026-10", "https://jewishjournal.com/culture/arts/books/393684/unstuck-in-the-middle-with-you/", { ...P, by: "Reviewed by Stuart Halpern" }),
  // Jeffrey Salkin's review and his Martini Judaism podcast share one Religion News Service page, so both entries use its link.
  review("Why American Jews Are Divided", "Religion News Service", "2026-11", "https://religionnews.com/2026/10/29/why-american-jews-are-divided/", { ...P, by: "Reviewed by Jeffrey Salkin" }),

  // ── Polarized: interviews and excerpt ──────────────────────────────────
  interview("Author interview: Polarized", "JUF News", "2026-09", "https://www.juf.org/jewish-chicago/polarized/", { ...P, by: "With Cindy Sher, editor-in-chief" }),
  interview("This Law Professor Wants to Build a US Jewish Consensus in an Age of Deep Polarization", "Jewish Telegraphic Agency · The Times of Israel", "2026-11", "https://www.timesofisrael.com/this-law-professor-wants-to-build-a-us-jewish-consensus-in-an-age-of-deep-polarization/", { ...P, by: "With Andrew Silow-Carroll" }),
  interview("Professor Roberta Kwall Addressing American Jewish Polarization", "Yeshiva University", "2026-10", "https://www.yu.edu/news/straus/professor-roberta-kwall-addressing-american-jewish-polarization", P),
  interview("Polarized: Why American Jews Are Divided", "Judith Magazine", "2026-09", "https://judithmagazine.substack.com/p/polarized-why-american-jews-are-divided", { ...P, by: "With Howard Lovy" }),
  excerpt("Excerpt: Polarized: Why American Jews are Divided and What to do About It", "Fathom Journal", "2026-09", "https://fathomjournal.org/extract-polarized-why-american-jews-are-divided-and-what-to-do-about/", { ...P }),

  // ── Op-eds and other writings ──────────────────────────────────────────
  oped("Jews Need to Get Personal with God", WSJ, "2026-09", "https://www.wsj.com/opinion/jews-need-to-get-personal-with-god-05635486", { featured: true }),
  oped("Judaism as a Covenant for the Ages", JJ, "2026-09", "https://jewishjournal.com/commentary/columnist/391753/judaism-as-a-covenant-for-the-ages/"),
  oped("Why Can’t We Be Friends?", JJ, "2026-07", "https://jewishjournal.com/commentary/opinion/389873/why-cant-we-be-friends/"),
  oped("The Law and Culture of Civil Same-Sex Marriage", JJ, "2025-11", "https://jewishjournal.com/commentary/columnist/384877/the-law-and-culture-of-civil-same-sex-marriage/"),
  oped("I Thought the Law School Where I Teach Had My Back. Then Came the Hamas Attacks on Israel", JTA, "2023-10", "https://www.jta.org/2023/10/18/ideas/i-thought-the-law-school-where-i-teach-had-my-back-then-came-the-hamas-attacks-on-israel"),
  oped("Law Professors are Panicking About How to Teach Dobbs. I Use the Talmud", FWD, "2022-12", "https://forward.com/opinion/527624/law-professors-panicking-teaching-dobbs-talmud/"),
  oped("Judaism and Human Creativity", "Aish", "2022-09", "https://aish.com/judaism-and-human-creativity/"),
  oped("Making the Case for Jewish Ritual", JJ, "2022-09", "https://jewishjournal.com/cover_story/351139/making-the-case-for-jewish-ritual/"),
  oped("A Remixed Yahrzeit Two Years in a Row", "Jewish Book Council", "2020-07", "https://www.jewishbookcouncil.org/pb-daily/a-remixed-yahrzeit-two-years-in-a-row", R),
  oped("Making Jewish Traditions Work for You Doesn’t Have to be an Emergency Approach", JTA, "2020-05", "https://www.jta.org/2020/05/04/ideas/making-traditions-work-for-you-isnt-a-contingency-plan-its-the-authentic-jewish-way"),
  oped("Disagreement Can Be the Basis of Jewish Unity – Even During a Pandemic", "The Jerusalem Post", "2020-04", "https://www.jpost.com/opinion/disagreement-can-be-the-basis-of-jewish-unity-even-during-a-pandemic-625528"),
  oped("American Orthodox Jews Can and Should Care About Whether Liberal Judaism Thrives", "The Lehrhaus", "2019-10", "https://thelehrhaus.com/timely-thoughts/american-orthodox-jews-can-and-should-care-about-whether-liberal-judaism-thrives/"),
  oped("Saving Conservative Judaism", "Commentary", "2017-04", "https://www.commentary.org/articles/roberta-rosenthal-kwall/saving-conservative-judaism/"),

  // ── Remix Judaism: review ──────────────────────────────────────────────
  review("The Books That Got Away", "Moment Magazine", "2021-01", "https://momentmag.com/books-that-got-away/", { ...R, by: "Remix Judaism among the 2020 favorites of Amy E. Schwartz, opinion and book editor" }),

  // ── Remix Judaism: podcasts ────────────────────────────────────────────
  podcast("Remix Judaism: the podcast series", "The Jewish Living Lab", "2022-10", "https://jewishlivinglab.com/remix-judaism/", { ...R, by: "Co-hosted with Rabbi Avi Finegold, March 2020 – October 2022" }),
  podcast("A Rabbi and a Lawyer Walk into a Bar, Ep. 22", "A Rabbi and a Lawyer Walk into a Bar", "2023-02", "https://rabbilawyerbar.com/ep-22-remix-podcast/", { ...R, by: "Hosted by Rabbi Asher Lopatin and John Geiringer" }),
  podcast("Unorthodox, Ep. 245", "Tablet Magazine", "2020-10", "https://www.tabletmag.com/podcasts/unorthodox/episode-245-peter-sagal-npr-david-french-roberta-kwall-sukkot", { ...R, by: "Hosted by Mark Oppenheimer, Stephanie Butnick, and Liel Leibovitz" }),
  podcast("Rosner’s Domain: Can You Remix Judaism?", JJ, "2019-05", "https://jewishjournal.com/podcasts/rosners-domain-podcast/298998/roberta-r-kwall-can-you-remix-judaism/", { ...R, by: "Hosted by Shmuel Rosner" }),
];

export const mediaSorted = [...media].sort((a, b) => b.date.localeCompare(a.date));

export const filters = [
  { id: "all", label: "All", test: () => true },
  {
    id: "writing",
    label: "Op-Eds & Essays",
    test: (m: MediaItem) => m.kind === "oped" || m.kind === "excerpt",
  },
  {
    id: "podcasts",
    label: "Podcasts",
    test: (m: MediaItem) => m.kind === "podcast",
  },
  {
    id: "coverage",
    label: "Reviews & Interviews",
    test: (m: MediaItem) => m.kind === "review" || m.kind === "interview",
  },
] as const;

export type FilterId = (typeof filters)[number]["id"];

export const kindLabel: Record<MediaKind, string> = {
  oped: "Op-Ed",
  excerpt: "Excerpt",
  podcast: "Podcast",
  review: "Review",
  interview: "Interview",
};

/** How a book page groups its coverage, in display order. */
const coverageGroups: { title: string; noun: string; kinds: MediaKind[] }[] = [
  { title: "Reviews", noun: "reviews", kinds: ["review"] },
  { title: "Interviews & Excerpts", noun: "interviews", kinds: ["interview", "excerpt"] },
  { title: "Podcasts", noun: "podcasts", kinds: ["podcast"] },
  { title: "Essays", noun: "essays", kinds: ["oped"] },
];

/** Up to this many items show as one grid; more are split under group headings. */
const GROUP_ABOVE = 6;

/**
 * A book's coverage, newest first, split into the non-empty groups above.
 * `grouped` is false for short lists, which read better as a single grid.
 */
export function coverageFor(slug: string) {
  const items = mediaSorted.filter((m) => m.book === slug);
  const groups = coverageGroups
    .map((g) => ({ ...g, items: items.filter((m) => g.kinds.includes(m.kind)) }))
    .filter((g) => g.items.length > 0);
  const grouped = items.length > GROUP_ABOVE && groups.length > 1;
  const nouns = groups.map((g) => g.noun);
  const summary =
    nouns.length > 1 ? `${nouns.slice(0, -1).join(", ")} & ${nouns[nouns.length - 1]}` : (nouns[0] ?? "");
  return { count: items.length, items, groups, grouped, summary };
}
