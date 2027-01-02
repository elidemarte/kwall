/**
 * Checks on the content files in data/. These catch the mistakes that are easy
 * to make when adding an op-ed or an event by hand: a mistyped date, a broken
 * or duplicated link, a reference to a book that doesn't exist.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { expertise } from "@/data/bio";
import { books, getBook } from "@/data/books";
import { CONTENT_AS_OF, events, springTour } from "@/data/events";
import { filters, media } from "@/data/media";
import { theme, type Tokens } from "@/data/theme";
import { favicons, site } from "@/data/site";

const isHttpsUrl = (value: string) => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};

/** True only for real calendar days: rejects 2026-02-30 as well as bad formats. */
const isRealDay = (iso: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
};

describe("books", () => {
  it("have unique slugs", () => {
    const slugs = books.map((b) => b.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("include the featured book named in site.ts", () => {
    expect(getBook(site.featuredBook)).toBeDefined();
  });

  it.each(books)("$title has copy and valid links", (book) => {
    expect(book.summary.length).toBeGreaterThan(0);
    expect(book.description.length).toBeGreaterThan(0);
    expect(book.buy.length).toBeGreaterThan(0);
    for (const link of book.buy) expect(isHttpsUrl(link.href), link.href).toBe(true);
    if (book.excerpt) expect(isHttpsUrl(book.excerpt.href), book.excerpt.href).toBe(true);
    if (book.honorHref) {
      expect(book.honor, "honorHref needs an honor to link").toBeTruthy();
      expect(isHttpsUrl(book.honorHref), book.honorHref).toBe(true);
    }
    if (book.cover) {
      expect(book.cover.src.startsWith("/covers/"), "cover must be under /public/covers").toBe(true);
      expect(existsSync(join(process.cwd(), "public", book.cover.src)), book.cover.src).toBe(true);
      expect(book.cover.width).toBeGreaterThan(0);
      expect(book.cover.height).toBeGreaterThan(book.cover.width);
    }
  });
});

describe("media", () => {
  it.each(media)("$title ($outlet)", (item) => {
    expect(item.title.trim()).not.toBe("");
    expect(item.outlet.trim()).not.toBe("");
    expect(item.date, "date must be YYYY-MM").toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
    expect(isHttpsUrl(item.url), item.url).toBe(true);
    expect(item.url, "strip tracking parameters").not.toMatch(/[?&]utm_/);
    if (item.book) expect(getBook(item.book), `unknown book "${item.book}"`).toBeDefined();
    if (item.image) {
      expect(item.image.startsWith("/media/"), "image must be under /public/media").toBe(true);
      expect(existsSync(join(process.cwd(), "public", item.image)), item.image).toBe(true);
    }
  });

  it("has no duplicate links", () => {
    // One page may hold two kinds of item (Salkin's review and his podcast), so the key is kind + link.
    const seen = new Set<string>();
    const dupes = media
      .map((m) => `${m.kind} ${m.url}`)
      .filter((u) => (seen.has(u) ? true : (seen.add(u), false)));
    expect(dupes).toEqual([]);
  });

  it("every item appears under at least one category besides All", () => {
    const categories = filters.filter((f) => f.id !== "all");
    const orphans = media.filter((m) => !categories.some((f) => f.test(m))).map((m) => m.title);
    expect(orphans).toEqual([]);
  });

  it("features at least one item, and not so many the list is empty", () => {
    const featured = media.filter((m) => m.featured).length;
    expect(featured).toBeGreaterThan(0);
    expect(featured).toBeLessThanOrEqual(3);
  });

  it("has no category filter too thin to be worth a button", () => {
    const thin = filters.filter((f) => media.filter(f.test).length < 3).map((f) => f.label);
    expect(thin).toEqual([]);
  });
});

describe("events", () => {
  it.each(events)("$host on $date", (event) => {
    expect(isRealDay(event.date), `bad date ${event.date}`).toBe(true);
    expect(event.host.trim()).not.toBe("");
    expect(event.kind.trim()).not.toBe("");
    if (event.endDate) {
      expect(isRealDay(event.endDate), `bad endDate ${event.endDate}`).toBe(true);
      expect(event.endDate >= event.date, "endDate is before date").toBe(true);
    }
    if (event.link) expect(isHttpsUrl(event.link.href), event.link.href).toBe(true);
  });

  it("has no event listed twice", () => {
    const keys = events.map((e) => `${e.date} ${e.host}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("CONTENT_AS_OF is a real date", () => {
    expect(isRealDay(CONTENT_AS_OF)).toBe(true);
  });
});

describe("site settings", () => {
  it("has a valid URL, email, and X link", () => {
    expect(isHttpsUrl(site.url)).toBe(true);
    expect(site.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    expect(isHttpsUrl(site.x.url)).toBe(true);
  });

  it("has https links for every social profile", () => {
    expect(site.socials.length).toBeGreaterThan(0);
    for (const s of site.socials) expect(isHttpsUrl(s.url), s.url).toBe(true);
  });

  it("points at photo files that exist in public/", () => {
    const icons = Object.values(favicons).map((f) => f.url);
    for (const path of [site.headshot, ...icons, "/icons/apple-touch-icon.png"]) {
      if (path) expect(existsSync(join(process.cwd(), "public", path)), path).toBe(true);
    }
  });

  it("links each area of expertise only to real books", () => {
    for (const area of expertise) {
      for (const slug of area.books) expect(getBook(slug), `${area.title}: ${slug}`).toBeDefined();
    }
  });

  it("has a spring tour with cities and a real end date", () => {
    expect(springTour.cities.length).toBeGreaterThan(0);
    expect(isRealDay(springTour.until)).toBe(true);
  });
});

describe("colors", () => {
  const luminance = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    const [r, g, b] = [16, 8, 0]
      .map((s) => ((n >> s) & 255) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a: string, b: string) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };

  /** Every text colour against every background it is drawn on. */
  const pairs: [keyof Tokens, keyof Tokens][] = [
    ["ink", "bg"], ["ink", "surface"], ["ink", "sunken"],
    ["muted", "bg"], ["muted", "surface"], ["muted", "sunken"],
    ["accent", "bg"], ["accent", "surface"], ["accent", "sunken"],
    ["bg", "ink"], // solid buttons
    ["onPanel", "panel"], ["onPanelMuted", "panel"], ["highlight", "panel"],
    ["onPanel", "panelRaised"], ["onPanelMuted", "panelRaised"], ["highlight", "panelRaised"],
    ["onHighlight", "highlight"], ["onHighlight", "highlightHover"],
  ];

  it("meets WCAG AA contrast", () => {
    for (const key of Object.keys(theme) as (keyof Tokens)[]) expect(theme[key], key).toMatch(/^#[0-9a-f]{6}$/);
    const failing = pairs
      .map(([fg, bg]) => ({ pair: `${fg} on ${bg}`, ratio: +contrast(theme[fg], theme[bg]).toFixed(2) }))
      .filter((r) => r.ratio < 4.5);
    expect(failing).toEqual([]);
  });
});
