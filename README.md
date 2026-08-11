# Everykit

Marketing and content site for **Everykit** — a UK specialist in action-camera,
drone and personal-electric-vehicle **accessories**, sold as curated kits by
sport rather than a wall of individual SKUs.

At this stage the site is **not a shop**. It has two jobs:

1. **Credibility for trade applications** — a live, professional site that
   distributors and brands see when they look up a reseller application.
2. **Starting the SEO clock** — buying guides that take months to rank, so they
   need to be published early.

There is deliberately **no cart, checkout, accounts, stock or payments**. Those
get built only once an authorised dealer account is approved and there's real
stock to list.

## Tech

- **[Astro](https://astro.build/)** — static site generator. Zero JS shipped by
  default; fast and mobile-first.
- **Markdown content collections** for guides and kits (`src/content/`), so new
  content is a file, not an admin panel.
- **Self-hosted variable fonts** (Fraunces + Inter via `@fontsource-variable`) —
  no external requests.
- **Sitemap** generated automatically (`@astrojs/sitemap`).
- Deploys to **Netlify** (see `netlify.toml`).

No CMS, no database, no framework runtime. Intentionally minimal.

## Local development

```bash
npm install
npm run dev        # dev server at http://localhost:4321
npm run build      # static build to ./dist
npm run preview    # serve the built ./dist locally
```

Requires Node 22+.

## Project structure

```
src/
├── config.ts               # Brand facts, nav, categories — one source of truth
├── content.config.ts       # Schemas for the guides + kits collections
├── content/
│   ├── guides/*.md          # Buying guides (the content engine)
│   └── kits/*.md            # Activity kit concept pages
├── components/              # BaseHead (SEO), Header, Footer
├── layouts/                 # BaseLayout, GuideLayout
├── pages/
│   ├── index.astro          # Home
│   ├── about.astro
│   ├── contact.astro
│   ├── kits/                # index + [slug] from the kits collection
│   ├── guides/              # index + [slug] from the guides collection
│   └── 404.astro
└── styles/global.css        # Design system (palette, type, components)
public/
├── favicon.svg
├── og-default.svg           # Social share image (placeholder)
└── robots.txt
```

## Adding a buying guide

Create a markdown file in `src/content/guides/`:

```markdown
---
title: Your Guide Title
description: One-sentence summary used for cards and meta description.
platform: GoPro            # GoPro | Insta360 | DJI | General
category: Filters          # short label shown on cards
published: 2026-06-01
updated: 2026-06-15        # optional
readingTime: 7             # optional, minutes
draft: false               # set true to hide from the build
---

Body in markdown…
```

It appears automatically on `/guides/` and gets its own page at
`/guides/<filename>/`. Guides focus on **one camera family first** (currently
GoPro) — own it before widening.

## Adding a kit

Create a markdown file in `src/content/kits/`. The `contents` array is
structured data — each item is a part plus why it's in the kit:

```markdown
---
title: The Skiing Kit
activity: Skiing
order: 6
summary: One-line hook for the kits index.
description: Longer description for the page intro and meta.
bestFor: Who the kit suits.
contents:
  - part: Helmet side mount
    detail: Why it's here.
  - part: ND filter (ND32 / ND64)
    detail: Why it's here.
---

Optional editorial prose about the kit…
```

## Configuration

Brand-wide facts live in **`src/config.ts`** — site name, email, nav, categories,
and the company registration fields (`registeredName`, `companyNumber`). The
footer reads these; fill in the company details once incorporated and they
appear automatically.

Set the live domain in **`astro.config.mjs`** (`site`) and in
`public/robots.txt` when the `.co.uk` is registered — it drives canonical URLs
and the sitemap.

## Deployment (Netlify)

1. Push to GitHub.
2. In Netlify, "Add new site" → import this repo.
3. Netlify reads `netlify.toml` (build command `npm run build`, publish `dist`).
4. Add the custom domain once `everykit.co.uk` is registered.

## Notes

- `public/og-default.svg` is a placeholder social image. Some crawlers don't
  render SVG `og:image`; replace it with a 1200×630 JP/PNG (ideally real
  product photography) before pushing hard on sharing.
- Brand names (GoPro, Insta360, DJI) are used only to describe fitment, never to
  imply Everykit is an official channel — see the footer disclaimer. Keep it
  that way; it matters for dealer agreements.
