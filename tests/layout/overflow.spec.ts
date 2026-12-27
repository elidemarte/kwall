/**
 * No text may run off the page or out of its box, at any window width. Every page is
 * measured from a small phone to a large monitor, including both sides of each layout
 * breakpoint (640, 768, 1024, 1280), with every tab, filter and menu opened.
 */
import { expect, test, type Page } from "@playwright/test";
import { books } from "@/data/books";
import { filters } from "@/data/media";
import { findOverflow } from "./findOverflow";

const WIDTHS = [
  320, 360, 390, 430, 480, 560, 639, 640, 700, 767, 768, 820, 900, 936, 1023, 1024, 1100, 1180, 1279, 1280, 1440, 1920,
];

async function expectTextFits(page: Page, state: string, widths = WIDTHS) {
  const failures: string[] = [];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    // Two frames: one for React to respond to the resize, one for layout.
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    for (const problem of await page.evaluate(findOverflow)) failures.push(`${width}px, ${state}: ${problem}`);
  }
  expect.soft(failures, failures.join("\n")).toEqual([]);
}

async function open(page: Page, path: string) {
  await page.goto(path, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
}

for (const path of ["/", ...books.map((b) => `/books/${b.slug}`), "/no-such-page"]) {
  test(`${path} as it loads`, async ({ page }) => {
    await open(page, path);
    await expectTextFits(page, "as loaded");
  });
}

for (const book of books) {
  test(`bookshelf: ${book.title}`, async ({ page }) => {
    await open(page, "/");
    await page.locator(`#book-tab-${book.slug}`).click();
    await expect(page.locator("#book-panel h3")).toHaveText(book.title);
    await expectTextFits(page, book.title);
  });
}

for (const filter of filters) {
  test(`public voice: ${filter.label}`, async ({ page }) => {
    await open(page, "/");
    const section = page.locator("#voice");
    const button = section.getByRole("button", { name: filter.label, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const more = section.getByRole("button", { name: /^Show (more|all)/ });
    while (await more.count()) await more.first().click();
    await expectTextFits(page, filter.label);
  });
}

test("past events", async ({ page }) => {
  await open(page, "/");
  await page.locator("#events").getByRole("button", { name: /^Past Events/ }).click();
  await expectTextFits(page, "past events");
});

test("mobile menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await open(page, "/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await expectTextFits(page, "menu open", WIDTHS.filter((w) => w < 1024));
});

test("mobile menu can be reached in full on a short screen", async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await open(page, "/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const last = page.locator("#mobile-menu a").last();
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport({ ratio: 1 });
});
