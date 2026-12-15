/** Biography content. The long bio follows the 2026 general bio document. */

export const shortBio =
  "Roberta Rosenthal Kwall is the Raymond P. Niro Professor at DePaul University College of Law. An internationally renowned scholar and lecturer, she writes about Jewish law and culture, authorship rights, creativity theory, and intellectual property. Her fourth monograph, Polarized: Why American Jews are Divided and What to do About It (Bloomsbury Press, 2026), was shortlisted for the 2026 Jonathan Sacks Book Prize.";

/** Source: "WEBSITE CONTENT" (December 2026 revision of the bio). Tulane removed at her request. */
export const longBio = [
  "Roberta Rosenthal Kwall is the Raymond P. Niro Professor at DePaul University College of Law. She graduated from Brown University with a major in Religious Studies and American Civilization and from the University of Pennsylvania Law School. She also has a master’s degree in Jewish Studies. Kwall is an internationally renowned scholar and lecturer and has written about a wide variety of topics including Jewish law and culture, authorship rights, creativity theory, intellectual property, and women’s issues.",
  "Kwall has written four important monographs. Her most recent book, Polarized: Why American Jews are Divided and What to do About It (Bloomsbury Press, 2026), was shortlisted for the 2026 Jonathan Sacks Book Prize. Her prior books include Remix Judaism: Preserving Tradition in a Diverse World (Rowman & Littlefield, 2020); The Myth of the Cultural Jew: Culture and Law in Jewish Tradition (Oxford University Press, 2015); and The Soul of Creativity: Forging a Moral Rights Law for the United States (Stanford University Press, 2010). Kwall also was a co-editor of, and a contributor to, The Oxford Handbook of Jewish Law (2025).",
  "Kwall also has authored legal casebooks in Intellectual Property and Property Law and has received numerous awards for teaching and scholarship, including being designated as one of the 10 Best Law Professors in Illinois by Chicago Lawyer Magazine. She is a frequent visiting professor at Reichman University’s Harry Radzyner Law School in Israel, where she has taught courses such as “The American Jewish Movements and Jewish Law” and “How Law, Politics, and Religion Influence How American Jews View Israel.”",
  "Kwall is a keen observer of the American Jewish community and has also written numerous opinion pieces and articles on topics of general interest. Her popular writings have appeared in The Wall Street Journal, The Free Press, The Chicago Tribune, and most of the major Jewish media venues.",
];

export const education = [
  { school: "University of Pennsylvania Law School", detail: "J.D." },
  { school: "Brown University", detail: "B.A., Religious Studies & American Civilization" },
  { school: "Spertus College", detail: "Master’s degree, Jewish Studies" },
];

export const appointments = [
  {
    place: "DePaul University College of Law",
    detail: "Raymond P. Niro Professor",
  },
  {
    place: "Reichman University, Harry Radzyner Law School (Israel)",
    detail: "Frequent visiting professor",
  },
];

export const honors = [
  "Named one of the 10 Best Law Professors in Illinois by Chicago Lawyer Magazine",
  "Recipient of numerous awards for teaching and scholarship",
];

export const casebooks = [
  "Legal casebooks in Intellectual Property",
  "Legal casebooks in Property Law",
];

export const courses = [
  "The American Jewish Movements and Jewish Law",
  "How Law, Politics, and Religion Influence How American Jews View Israel",
];

/**
 * Her three areas of expertise, in her wording. Each of the four monographs
 * relates to one or more; `books` lists slugs from data/books.ts.
 * TODO: the book-to-area mapping is inferred; have Prof. Kwall confirm it.
 */
export const expertise = [
  { title: "The American Jewish Community", books: ["polarized", "remix-judaism"] },
  {
    title: "The Intersection of Law and Social Norms in Jewish and Secular Legal Contexts",
    books: ["polarized", "myth-of-the-cultural-jew", "oxford-handbook-of-jewish-law"],
  },
  {
    title: "Religious, Legal and Scientific Perspectives on Human Creativity",
    books: ["soul-of-creativity", "myth-of-the-cultural-jew"],
  },
];

/** What she is available to give, in her wording; shown in the Speaking section. */
export const speakingFormats = [
  "Synagogue Scholar-in-Residence lectures",
  "Lectures and classes for synagogues and Jewish organizations",
  "Interfaith programs",
  "Continuing Legal Education lectures",
];

/** Shown in the hero as a plain-text "writing has appeared in" line. */
export const outlets = [
  "The Wall Street Journal",
  "The Free Press",
  "The Chicago Tribune",
  "The Forward",
  "Jewish Journal",
  "Jewish Telegraphic Agency",
  "The Jerusalem Post",
  "Commentary",
];
