# Roberta Rosenthal Kwall — personal and professional website

A durable home for Prof. Kwall's full body of work: four monographs and the
*Oxford Handbook of Jewish Law*, op-eds and media, the speaking calendar, her
academic profile, and a booking form. *Polarized* (Bloomsbury, 2026) is
featured as the current release without turning the site into a one-book page.

## Stack

| Piece | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js 16** (App Router, Turbopack) + **React 19** | Every page is prerendered to static HTML: fast, cheap to host, good for search. |
| Language | **TypeScript** | Content files are type-checked, so a malformed entry fails the build instead of the page. |
| Styling | **Tailwind CSS v4** with CSS-variable design tokens | One set of tokens drives both light and dark themes. |
| Motion | **Motion** (formerly Framer Motion) | Tab, filter, and menu transitions. Honors "reduce motion". |
| Icons | **Lucide** | |
| Fonts | **Newsreader** (display serif) + **Inter** (text) via `next/font` | Self-hosted at build time; no layout shift, no third-party requests. |
| Content | Plain TypeScript files in `data/` | No CMS, database, or accounts to maintain. |

## Run it locally

Requires Node 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build; also type-checks
npm run lint
npm test         # content checks (see below)
```

## Project layout

```
kwall-site/
├── app/
│   ├── layout.tsx            Fonts, metadata, theme script, header + footer
│   ├── page.tsx              Home: Hero → Bookshelf → Public Voice → Events → About → Contact
│   ├── globals.css           Design tokens (light + dark) and shared button/link styles
│   ├── books/[slug]/page.tsx One page per book: description, order links, related coverage
│   ├── press/page.tsx        Press kit: book facts, copyable bios, selected coverage
│   ├── not-found.tsx
│   ├── sitemap.ts · robots.ts · icon.svg
├── components/
│   ├── Navigation.tsx        Sticky header, mobile menu, theme toggle
│   ├── Hero.tsx              Dual focus: the scholar (left), the latest release (right)
│   ├── BookShowcase.tsx      "The Bookshelf" tab set (keyboard accessible)
│   ├── PublicVoiceGrid.tsx   Filterable media grid with "show more"
│   ├── EventTimeline.tsx     Upcoming / Past switch, split by today's date
│   ├── About.tsx · Contact.tsx · ContactForm.tsx · Footer.tsx
│   ├── BookCover.tsx         Real jacket if provided, typographic stand-in otherwise
│   └── MediaCard.tsx · BuyLinks.tsx · NextAppearance.tsx · ThemeToggle.tsx
│       SectionHeading.tsx · CopyButton.tsx
├── data/                     ← all site content lives here
│   ├── site.ts               Name, email, X handle, domain, headshot, nav
│   ├── bio.ts                Short + full bio, education, appointments, honors
│   ├── books.ts              The five books
│   ├── media.ts              Op-eds, podcasts, reviews, interviews, excerpts (78 items)
│   └── events.ts             Tour dates (22 events)
├── lib/                      Date formatting, event sorting, `useToday`, `cn`
├── tests/                    Content and date checks (`npm test`)
├── .github/workflows/ci.yml  Lint + test + build on every push
└── public/
    ├── covers/               Drop cover images here
    └── press/                Drop downloadable press files here
```

## Editing content

Everything is in `data/`. Save the file and the site updates.

- **Add an op-ed or podcast** — append one line to `data/media.ts`:
  `oped("Title", "Outlet", "2026-12", "https://…")`. Use `podcast`, `review`,
  `interview`, or `excerpt` for other kinds. Add `{ book: "polarized" }` to show
  it on that book's page, `{ selected: true }` to list it in the press kit.
- **Add an event** — append an entry to `data/events.ts`. Events move from
  "Upcoming" to "Past" on their own, based on the visitor's date. Add
  `link: { label: "Register", href: "…" }` for a registration or Zoom link.
- **Add a real cover** — put `polarized.jpg` in `public/covers/` and set
  `cover: "/covers/polarized.jpg"` on that book in `data/books.ts`.
- **Add a headshot** — put `headshot.jpg` in `public/` and set
  `headshot: "/headshot.jpg"` in `data/site.ts`. It appears in the About section.
- **Change the featured book** — set `featuredBook` in `data/site.ts`. The hero
  card, the "Order Book" button, and the press kit follow it.

## Tests and CI

`npm test` runs two small suites in `tests/`:

- `content.test.ts` checks the files in `data/`: every date is real, every link
  is a valid `https` URL with no tracking parameters, no link or event is listed
  twice, every `book:` reference names a real book, and every media item falls
  under a filter category. Run it after adding content.
- `dates.test.ts` checks date formatting and the upcoming/past event split,
  including multi-day events.

`.github/workflows/ci.yml` runs lint, tests, and a production build on every
push to `main` and on every pull request, once the project is on GitHub.
Deployment is not part of that workflow: Vercel or Netlify builds and publishes
each push by itself.

There are no component or browser tests yet. Those are tied to layout and
wording, so they are better added once the design is settled.

## The speaking-inquiry form

Out of the box the form needs no server: submitting it opens the visitor's own
email app with the inquiry written out and addressed to `rkwall@depaul.edu`.

To have it submit in the background instead, create a form at a service such as
Formspree and set its URL as an environment variable (locally in `.env.local`,
and in the host's project settings):

```
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx
```

## Before launch

Search the project for the open items:

```bash
grep -rn "TODO\|VERIFY" data app components
```

1. **Book copy.** The summaries and descriptions in `data/books.ts` were written
   for this build. They are not publisher jacket copy and Prof. Kwall has not
   approved them.
2. **Order links** are retailer *search* links (Bookshop.org, Amazon, Barnes &
   Noble). Replace them with direct product pages.
3. **Covers and headshot** are not included; typographic covers stand in.
4. **Domain.** `site.url` falls back to `https://www.robertakwall.com`, which is
   a guess. Set `NEXT_PUBLIC_SITE_URL` to the real domain.
5. **Polarized ISBN** (`9798881842505`) was read off the Publishers Weekly URL.
6. **Links to check:** *The Contrarian* episode is a Google Drive file link; two
   op-eds had no title in the source document, so their titles come from the
   URL; the Pittsburgh Jewish Chronicle interview URL looks like it points to a
   different article.
7. **Not listed yet**, because the source documents give no public link:
   Martini Judaism, College Commons (2026), Common Faith, The Orthonomics
   Podcast, Call Me Back, In These Times, The Jewish People's Podcast, and the
   Wisdom Without Walls and AEN webinar recordings. Add them to `data/media.ts`
   when they are published.
8. Some events in the source list have no city (Beth El Synagogue, Congregation
   B'nai Tikvah, the JNF conference). Add `location` when known.

## Deploying

The site needs a Git repository first. From this folder:

```bash
git add -A && git commit -m "Build Roberta Kwall site"
```

Then create an empty repository on GitHub and push to it (GitHub shows the two
commands after you create the repo).

**Vercel (recommended).** At vercel.com choose *Add New → Project*, import the
GitHub repository, and deploy. Next.js is detected automatically; no settings
are needed. Add `NEXT_PUBLIC_SITE_URL` (and `NEXT_PUBLIC_FORM_ENDPOINT` if used)
under *Settings → Environment Variables*, then attach the domain under
*Settings → Domains*. Every push to `main` redeploys.

**Netlify.** *Add new site → Import an existing project*, pick the repository.
Build command `npm run build`, publish directory `.next`; Netlify's Next.js
runtime is applied automatically. Set the same environment variables under
*Site configuration → Environment variables*.
