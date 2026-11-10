export type TourEvent = {
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Last day, for multi-day events. */
  endDate?: string;
  /** Who is hosting; shown as the headline. */
  host: string;
  /** What it is: "Book talk", "Webinar", … */
  kind: string;
  location?: string;
  virtual?: boolean;
  time?: string;
  note?: string;
  link?: { label: string; href: string };
};

/**
 * Upcoming and past split automatically by the visitor's current date.
 * This date is only what the server-rendered HTML assumes before the page
 * hydrates in the browser; bump it whenever you edit this file.
 */
export const CONTENT_AS_OF = "2026-11-10";

/** Source: "Event list for Roberta Kwall" (Polarized tour). Add new events anywhere; they are sorted on display. */
export const events: TourEvent[] = [
  {
    date: "2026-09-23",
    host: "Wisdom Without Walls",
    kind: "Online event",
    virtual: true,
    time: "7:00–8:30 pm ET",
    link: { label: "Event page", href: "https://wisdomwithoutwalls.org/roberta-kwall/" },
  },
  {
    date: "2026-09-24",
    host: "Academic Engagement Network",
    kind: "Webinar",
    virtual: true,
    time: "12:30–1:30 pm CT",
  },
  { date: "2026-10-01", host: "Beth El Synagogue", kind: "Book launch" },
  {
    date: "2026-10-08",
    host: "JCC Chicago",
    kind: "Book talk",
    location: "Northbrook, IL",
  },
  {
    date: "2026-10-11",
    host: "Temple Beth Ami",
    kind: "Jewish Book Council book talk",
    location: "Maryland",
  },
  {
    date: "2026-10-12",
    host: "Yeshiva University",
    kind: "Talk",
    location: "New York, NY",
  },
  {
    date: "2026-10-18",
    host: "Joliet Jewish Congregation",
    kind: "Talk",
    location: "Joliet, IL",
  },
  {
    date: "2026-10-19",
    host: "Jewish Federation of Chicago",
    kind: "Book talk and class",
    virtual: true,
  },
  {
    date: "2026-10-21",
    host: "Temple Beth Shalom",
    kind: "Jewish Book Council book talk",
    location: "West Nyack, NY",
    virtual: true,
  },
  {
    date: "2026-11-01",
    host: "Congregation BJBE",
    kind: "Book talk",
    location: "Deerfield, IL",
  },
  {
    date: "2026-11-04",
    host: "JCC Chicago",
    kind: "Book talk",
    location: "Skokie, IL",
  },
  {
    date: "2026-11-12",
    endDate: "2026-11-15",
    host: "JNF-USA National Conference",
    kind: "Panel moderator and book talk",
    note: "Moderating a panel of rabbis, a spotlight event for the conference, plus a book talk.",
  },
  { date: "2026-11-22", host: "Congregation B’nai Tikvah", kind: "Book talk" },
  {
    date: "2027-01-03",
    host: "Temple Sinai",
    kind: "Book talk",
    location: "Sarasota, FL",
  },
  {
    date: "2027-01-19",
    host: "Mothers Against College Antisemitism",
    kind: "Webinar, featured speaker",
    virtual: true,
  },
  {
    date: "2027-01-21",
    host: "JCC Dayton",
    kind: "Jewish Book Council book talk",
    location: "Dayton, OH",
    virtual: true,
  },
  {
    date: "2027-02-16",
    host: "JCC Community Days",
    kind: "Book talk",
    location: "Chicago, IL",
    virtual: true,
  },
  {
    date: "2027-02-21",
    host: "Anshe Emet Synagogue",
    kind: "Book talk",
    location: "Chicago, IL",
  },
  {
    date: "2027-03-04",
    host: "JCC Contra Costa",
    kind: "Jewish Book Council book talk",
    location: "Lafayette, CA",
  },
  {
    date: "2027-04-01",
    host: "Stroum JCC",
    kind: "Jewish Book Council book talk",
    location: "Mercer Island, WA",
  },
  {
    date: "2027-04-11",
    host: "Congregation Beth Shalom and StandWithUs",
    kind: "Book event",
    location: "Pittsburgh, PA",
  },
  {
    date: "2027-05-06",
    host: "JCC of Greater Columbus",
    kind: "Gaynor Lecture",
    location: "Columbus, OH",
  },
];
