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
  /** Included in the press kit's "Selected coverage". */
  selected?: boolean;
};

type Extra = Pick<MediaItem, "by" | "book" | "selected">;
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
const JPOST = "The Jerusalem Post";
const EJP = "eJewishPhilanthropy";

const P = { book: "polarized" };
const R = { book: "remix-judaism" };

/**
 * Source: "Kwall Public Voice Works". To add an item, append one line.
 * Order does not matter; the site sorts by date, newest first.
 */
export const media: MediaItem[] = [
  // ── Polarized: podcasts ────────────────────────────────────────────────
  podcast("IsraelCast", "JNF-USA", "2026-09", "https://www.jnf.org/menu-3/news-media/israelcast/roberta-rosenthal-kwall", { ...P, by: "Hosted by Steven Shalowitz", selected: true }),
  // VERIFY: this is a Google Drive file link; confirm it is shared publicly or replace with the episode page.
  podcast("The Contrarian", "The Contrarian", "2026-09", "https://drive.google.com/file/d/1HhsDg5-23991iNTh8ODfhDpcF-u4Z861/view?usp=drive_link", { ...P, by: "Hosted by David L. Bernstein" }),
  podcast("Think Twice: Is Jewish Unity in a Polarized Nation Possible?", "JNS", "2026-10", "https://www.jns.org/jns-tv/think-twice/is-jewish-unity-in-a-polarized-nation-possible", { ...P, by: "Hosted by Jonathan Tobin", selected: true }),
  podcast("The Jewish Tomorrow", "American Jewish University", "2026-10", "https://podcasts.apple.com/us/podcast/the-jewish-tomorrow-reimagining-the-jewish-future/id1891430740", { ...P, by: "Hosted by Robert Richman" }),

  // ── Polarized: reviews ─────────────────────────────────────────────────
  review("Review: Polarized", "Publishers Weekly", "2026-08", "https://www.publishersweekly.com/9798881842505", { ...P, selected: true }),
  review("Diagnosing and Prescribing the Cure for What Ails US Jews", "The Times of Israel", "2026-09", "https://blogs.timesofisrael.com/diagnosing-and-prescribing-the-cure-for-what-ails-us-jews/", { ...P, by: "Reviewed by Jay Tcath" }),
  review("Review: Polarized", "Jewish Book Council", "2026-09", "https://www.jewishbookcouncil.org/book/polarized-why-american-jews-are-divided-and-what-to-do-about-it", { ...P, by: "Reviewed by Marc Katz", selected: true }),
  review("Review: Polarized", "Commentary", "2026-11", "https://www.commentary.org/articles/rabbiabraham/polarized-american-jews-kwall/", { ...P, by: "Reviewed by Steven Abraham", selected: true }),

  // ── Polarized: interviews and excerpt ──────────────────────────────────
  interview("Author interview: Polarized", "JUF News", "2026-09", "https://www.juf.org/jewish-chicago/polarized/", { ...P, by: "With Cindy Sher, editor-in-chief" }),
  interview("Polarized: Why American Jews Are Divided", "Judith Magazine", "2026-09", "https://judithmagazine.substack.com/p/polarized-why-american-jews-are-divided", { ...P, by: "With Howard Lovy" }),
  excerpt("Extract: Polarized: Why American Jews are Divided and What to do About It", "Fathom Journal", "2026-09", "https://fathomjournal.org/extract-polarized-why-american-jews-are-divided-and-what-to-do-about/", { ...P, selected: true }),

  // ── Op-eds and other writings ──────────────────────────────────────────
  oped("Jews Need to Get Personal with God", WSJ, "2026-09", "https://www.wsj.com/opinion/jews-need-to-get-personal-with-god-05635486", { selected: true }),
  oped("Judaism as a Covenant for the Ages", JJ, "2026-09", "https://jewishjournal.com/commentary/columnist/391753/judaism-as-a-covenant-for-the-ages/"),
  oped("Why Can’t We Be Friends?", JJ, "2026-07", "https://jewishjournal.com/commentary/opinion/389873/why-cant-we-be-friends/"),
  oped("Shavuot: The Middle Child of Jewish Festivals", JJ, "2026-05", "https://jewishjournal.com/commentary/columnist/388788/shavuot-the-middle-child-of-jewish-festivals-2/"),
  oped("Climbing the Passover Ladder of Observance", JJ, "2026-03", "https://jewishjournal.com/judaism/holidays/387777/climbing-the-passover-ladder-of-observance/"),
  oped("Thou Shall Not Covet: A Mantra for Mental Health", JJ, "2026-02", "https://jewishjournal.com/commentary/columnist/386955/thou-shall-not-covet-a-mantra-for-mental-health/"),
  oped("Why We Shouldn’t Separate Zionism from Judaism", JJ, "2026-01", "https://jewishjournal.com/commentary/columnist/386308/why-we-shouldnt-separate-zionism-from-judaism/"),
  oped("The ‘Israeli’ Christmas House", JJ, "2025-12", "https://jewishjournal.com/commentary/columnist/385319/the-israeli-christmas-house/"),
  oped("Ancient Wisdom: How I Lost My Balance – and How I Got It Back", "The Free Press", "2025-11", "https://www.thefp.com/p/ancient-wisdom-how-i-lost-my-balance", { selected: true }),
  oped("The Law and Culture of Civil Same-Sex Marriage", JJ, "2025-11", "https://jewishjournal.com/commentary/columnist/384877/the-law-and-culture-of-civil-same-sex-marriage/"),
  oped("The Power and Peril of Our Words", JJ, "2025-10", "https://jewishjournal.com/commentary/columnist/384083/the-power-and-peril-of-our-words/"),
  oped("A Letter to Ezra Klein", JJ, "2025-08", "https://jewishjournal.com/commentary/opinion/383364/a-letter-to-ezra-klein/"),
  oped("Pulpits and Politics Do Not Mix", JJ, "2025-07", "https://jewishjournal.com/commentary/columnist/382926/pulpits-and-politics-do-not-mix/"),
  oped("Praying During Wartime", JJ, "2025-06", "https://jewishjournal.com/judaism/382203/praying-during-wartime/"),
  oped("Response to Dan Senor: American Jewry in the Balance", JJ, "2025-05", "https://jewishjournal.com/commentary/opinion/381594/response-to-dan-senor-american-jewry-in-the-balance/"),
  oped("I Thought the Law School Where I Teach Had My Back. Then Came the Hamas Attacks on Israel", JTA, "2023-10", "https://www.jta.org/2023/10/18/ideas/i-thought-the-law-school-where-i-teach-had-my-back-then-came-the-hamas-attacks-on-israel"),
  oped("Never Mind Electric Cars. The Conservative Movement Has Bigger Problems", FWD, "2023-08", "https://forward.com/opinion/556543/conservative-judaism-electric-cars-shabbat/"),
  oped("Allowing Rabbis to Officiate Intermarriages Will Alienate the Conservative Movement From its Own Members", FWD, "2023-01", "https://forward.com/opinion/531727/allowing-rabbis-to-officiate-intermarriages-will-alienate-the-conservative-movement-members/"),
  oped("Law Professors are Panicking About How to Teach Dobbs. I Use the Talmud", FWD, "2022-12", "https://forward.com/opinion/527624/law-professors-panicking-teaching-dobbs-talmud/"),
  oped("Judaism and Human Creativity", "Aish", "2022-09", "https://aish.com/judaism-and-human-creativity/"),
  oped("Making the Case for Jewish Ritual", JJ, "2022-09", "https://jewishjournal.com/cover_story/351139/making-the-case-for-jewish-ritual/"),
  oped("The Decline of Non-Orthodox American Judaism", WSJ, "2022-08", "https://www.wsj.com/opinion/religion-jewish-judaism-belief-practice-orthodox-none-pew-11659935476", { selected: true }),
  // VERIFY: the source document lists this link without a title; title taken from the URL.
  oped("Jewish Organizations Need More Focus on the Low-Hanging Fruit", EJP, "2022-02", "https://ejewishphilanthropy.com/jewish-organizations-need-more-focus-on-the-low-hanging-fruit/"),
  oped("Four “G” Words We Need in 2022", JJ, "2021-12", "https://jewishjournal.com/commentary/opinion/343501/four-g-words-we-need-in-2022/"),
  oped("“My Unorthodox Life” Doesn’t Tell You That Orthodox Jewish Women Are Rocking the World of Jewish Law", JJ, "2021-07", "https://jewishjournal.com/commentary/338910/my-unorthodox-life-doesnt-tell-you-that-orthodox-jewish-women-are-rocking-the-world-of-jewish-law/"),
  // VERIFY: listed without a title or date in the source document; title taken from the URL, date estimated.
  oped("Response: Jewish Continuity: Who Is Really Listening?", "Sources Journal", "2021-06", "https://www.sourcesjournal.org/response-jewish-continuity-who-is-really-listening/"),
  oped("On Reviving Religion for Non-Orthodox Jews", WSJ, "2021-05", "https://www.wsj.com/opinion/on-reviving-religion-for-non-orthodox-jews-11620324173", { selected: true }),
  oped("What the Pandemic Taught Me to Love About Torah", FWD, "2021-04", "https://forward.com/community/468012/pandemic-torah-covid-leviticus/"),
  oped("This “Real Housewives of Salt Lake City” Star is an Unlikely Role Model for Jewish Families", "Kveller", "2021-02", "https://www.kveller.com/lisa-barlow-real-housewives-of-salt-lake-city-unlikely-role-model-for-jewish-families/"),
  oped("Life Interrupted: Pandemic Life Parallels Jewish Mourning", JJ, "2021-02", "https://jewishjournal.com/commentary/opinion/332803/life-interrupted-pandemic-life-parallels-jewish-mourning/"),
  oped("Amy Coney Barrett Is Not Alone In Her Bias", JJ, "2020-10", "https://jewishjournal.com/commentary/opinion/322962/amy-coney-barrett-is-not-alone-in-her-bias/"),
  oped("Why Yitz Greenberg’s ‘Road’ May Lead to a Stronger Jewish Center", JPOST, "2020-08", "https://www.jpost.com/jerusalem-report/why-yitz-greenbergs-road-may-lead-to-a-stronger-jewish-center-637433"),
  oped("A Remixed Yahrzeit Two Years in a Row", "Jewish Book Council", "2020-07", "https://www.jewishbookcouncil.org/pb-daily/a-remixed-yahrzeit-two-years-in-a-row", R),
  oped("Making Jewish Traditions Work for You Doesn’t Have to be an Emergency Approach", JTA, "2020-05", "https://www.jta.org/2020/05/04/ideas/making-traditions-work-for-you-isnt-a-contingency-plan-its-the-authentic-jewish-way"),
  oped("Disagreement Can Be the Basis of Jewish Unity – Even During a Pandemic", JPOST, "2020-04", "https://www.jpost.com/opinion/disagreement-can-be-the-basis-of-jewish-unity-even-during-a-pandemic-625528"),
  oped("Programs Fostering Meaningful Connections to Jewish Tradition Cannot be Side-Lined: A Response to Grinstein & Shayshon", EJP, "2020-04", "https://ejewishphilanthropy.com/programs-fostering-meaningful-connections-to-jewish-tradition-cannot-be-side-lined-a-response-to-grinstein-shayson/"),
  oped("Religious Observance Is An Asset, Regardless of The Faith", JJ, "2020-04", "https://jewishjournal.com/commentary/opinion/314411/celebrating-religion-is-for-all-faiths/"),
  oped("The Power of Purim to Bind Families", JTA, "2020-03", "https://www.jta.org/2020/03/03/ny/the-power-of-purim-to-bind-families"),
  oped("Revisiting the Misheberach and Debbie Friedman’s Spiritual Legacy", JJ, "2020-01", "https://jewishjournal.com/commentary/columnist/309032/revisiting-the-misheberiach-the-debbie-friedmans-spiritual-legacy/"),
  oped("Disruptive Innovation When It Comes To Prayer", JTA, "2019-12", "https://www.jta.org/2019/12/26/ny/disruptive-innovation-when-it-comes-to-prayer"),
  oped("Want Your Interfaith Kids to Love Hanukkah? Expose them to Jewish Traditions Year-Round", JTA, "2019-12", "https://www.jta.org/2019/12/23/ideas/want-your-interfaith-kids-to-love-hanukkah-expose-them-to-jewish-traditions-year-round"),
  oped("American Orthodox Jews Can and Should Care About Whether Liberal Judaism Thrives", "The Lehrhaus", "2019-10", "https://thelehrhaus.com/timely-thoughts/american-orthodox-jews-can-and-should-care-about-whether-liberal-judaism-thrives/"),
  oped("A New Baby’s First Shabbat", "J. The Jewish News of Northern California", "2018-07", "https://jweekly.com/2018/07/09/a-new-babys-first-shabbat/"),
  oped("Blessing of the Brit", JJ, "2018-06", "https://jewishjournal.com/commentary/opinion/235239/blessing-of-the-brit/"),
  oped("A Painful Jewish Lesson From Larry Kudlow’s Experience", JTA, "2018-03", "https://www.jta.org/2018/03/27/ny/a-painful-jewish-lesson-from-larry-kudlows-experience"),
  oped("Conservative Jewish Leaders Are Endangering Their Brand", JTA, "2017-10", "https://www.jta.org/2017/10/31/ny/conservative-jewish-leaders-are-endangering-their-brand"),
  oped("Why the Aversion to Conversion", JJ, "2017-06", "https://jewishjournal.com/commentary/opinion/221135/why-the-aversion-to-conversion/"),
  oped("Saving Conservative Judaism", "Commentary", "2017-04", "https://www.commentary.org/articles/roberta-rosenthal-kwall/saving-conservative-judaism/"),
  oped("Progressive Judaism Needs More ‘Doing Jewish’", JJ, "2016-12", "https://jewishjournal.com/commentary/opinion/213259/"),
  oped("Shabbat Comes to ‘Real Housewives of New York’", JJ, "2016-04", "https://jewishjournal.com/culture/arts/184670/shabbat-comes-to-real-housewives-of-new-york/"),
  oped("Spilling the Beans: Another Misstep for the Conservative Movement", JJ, "2016-03", "https://jewishjournal.com/commentary/opinion/183711/"),
  oped("Men Who Make Women Switch Seats Don’t Understand Torah", FWD, "2016-03", "https://forward.com/opinion/334978/men-who-make-women-switch-seats-dont-understand-torah/"),
  oped("When Politicians Invoke Religion", JJ, "2016-02", "https://jewishjournal.com/commentary/opinion/182609/"),
  oped("Conservative Judaism – Many Options, Unlimited Possibilities", JJ, "2016-01", "https://jewishjournal.com/commentary/opinion/181151/"),
  oped("Protecting Anne Frank’s Voice – Even 7 Decades Later", FWD, "2016-01", "https://forward.com/opinion/328250/protecting-anne-franks-voice-even-7-decades-later/"),
  oped("Conservative Judaism Has Just 2 Viable Options", JTA, "2015-12", "https://www.jta.org/2015/12/22/ideas/op-ed-conservative-judaism-has-just-2-viable-options"),

  // ── Remix Judaism: podcasts ────────────────────────────────────────────
  podcast("Remix Judaism: the podcast series", "The Jewish Living Lab", "2022-10", "https://jewishlivinglab.com/remix-judaism/", { ...R, by: "Co-hosted with Rabbi Avi Finegold, March 2020 – October 2022" }),
  podcast("A Rabbi and a Lawyer Walk into a Bar, Ep. 22", "A Rabbi and a Lawyer Walk into a Bar", "2023-02", "https://rabbilawyerbar.com/ep-22-remix-podcast/", { ...R, by: "Hosted by Rabbi Asher Lopatin and John Geiringer" }),
  podcast("College Commons: Remix Judaism", "HUC Connect", "2022-01", "https://collegecommons.huc.edu/bully_pulpit/remix-judaism/", { ...R, by: "Hosted by Dean Joshua Holo" }),
  podcast("Unorthodox, Ep. 245", "Tablet Magazine", "2020-10", "https://www.tabletmag.com/podcasts/unorthodox/episode-245-peter-sagal-npr-david-french-roberta-kwall-sukkot", { ...R, by: "Hosted by Mark Oppenheimer, Stephanie Butnick, and Liel Leibovitz" }),
  podcast("Rosner’s Domain: Can You Remix Judaism?", JJ, "2019-05", "https://jewishjournal.com/podcasts/rosners-domain-podcast/298998/roberta-r-kwall-can-you-remix-judaism/", { ...R, by: "Hosted by Shmuel Rosner" }),

  // ── Remix Judaism: interviews and excerpts ─────────────────────────────
  // VERIFY: the URL slug suggests this may point to a different article.
  interview("Author interview: Remix Judaism", "Pittsburgh Jewish Chronicle", "2020-12", "https://jewishchronicle.timesofisrael.com/temple-ohav-shalom-celebrates-8-days-of-chanukah/", { ...R, by: "With David Rullo" }),
  interview("A Rousing Defense of Pick-and-Choose Judaism", JTA, "2020-07", "https://www.jta.org/2020/07/07/ny/a-rousing-defense-of-pick-and-choose-judaism", { ...R, by: "With Andrew Silow-Carroll" }),
  interview("Looking at Traditional Judaism Through a 21st-Century Lens", "JewishBoston", "2020-05", "https://www.jewishboston.com/read/looking-at-traditional-judaism-through-a-21st-century-lens/", { ...R, by: "With Judy Bolton-Fasman" }),
  interview("How to Remix Judaism for Younger Generations", "Publishers Weekly", "2020-02", "https://www.publishersweekly.com/pw/by-topic/industry-news/religion/article/82352-how-to-remix-judaism-for-younger-generations-roberta-kwall.html", { ...R, by: "With Howard Lovy" }),
  excerpt("Creating Space for Tikkun Olam as Part of Remix Judaism", EJP, "2020-03", "https://ejewishphilanthropy.com/creating-space-for-tikkun-olam-as-part-of-remix-judaism/", R),
  excerpt("Her Most Memorable Cup of Coffee", "Offbeat Compassion", "2021-02", "https://offbeatcompassion.wordpress.com/2021/02/02/her-most-memorable-cup-of-coffee/", { ...R, by: "Reprinted by Rabbi Karen Kaplan" }),
];

export const mediaSorted = [...media].sort((a, b) => b.date.localeCompare(a.date));

export const filters = [
  { id: "all", label: "All", test: () => true },
  { id: "wsj", label: "Wall Street Journal", test: (m: MediaItem) => m.outlet === WSJ },
  {
    id: "writing",
    label: "Op-Eds & Commentary",
    test: (m: MediaItem) => m.kind === "oped" || m.kind === "excerpt",
  },
  { id: "audio", label: "Podcasts & Radio", test: (m: MediaItem) => m.kind === "podcast" },
  {
    id: "coverage",
    label: "Book Reviews & Interviews",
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
