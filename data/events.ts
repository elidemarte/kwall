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
export const CONTENT_AS_OF = "2026-12-14";

/**
 * Source: "Event list for Roberta Kwall" (Polarized tour). Add new events anywhere; they are sorted on display.
 * Spring 2027 in-person dates are summarised in `springTour` instead of listed, at her request;
 * only the virtual spring events appear individually.
 */
export const events: TourEvent[] = [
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
    date: "2027-03-04",
    host: "JCC Contra Costa",
    kind: "Jewish Book Council book talk",
    location: "Lafayette, CA",
    virtual: true,
  },
];

/**
 * Source: "WEBSITE CONTENT" (December 2026). Shown above the upcoming list
 * until `until` passes. Cities are in the order she gave them.
 */
export const springTour = {
  title: "Spring 2027 Book Tour",
  until: "2027-06-30",
  cities: [
    "Chicago",
    "Columbus",
    "Detroit",
    "New York",
    "Omaha",
    "Pittsburgh",
    "Stamford, Connecticut",
    "Sarasota",
    "Seattle (Jewish Book Council)",
  ],
};
