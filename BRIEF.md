# Everykit — Project Brief

Context file for building the site. Kept in the repo root so the full picture is
available without re-explaining.

## The business

Everykit — a UK online retailer of action camera, drone and personal-electric-
vehicle accessories. Filters, mounts, batteries, cases, audio, storage.

We do not sell cameras or drones themselves. Flagship hardware runs on ~5–10%
dealer margin, is gatekept by the brands, and is usually bound by minimum
advertised pricing. Accessories run far higher margin and reward expertise.

The differentiator, and the reason for the name: curated kits bundled by sport or
activity, not a wall of individual SKUs. A motorbike kit, a diving kit, an MTB
kit, an e-skate kit, a vlogging starter kit — each a matched set of mount, filter,
battery and case. Bundles can't be price-compared against Amazon, raise basket
size, and genuinely help a buyer who doesn't know what they need.

Fulfilment model: authorised reseller with blind dropship — the distributor ships
direct to the customer. No stock held. Bundles are assembled from within a single
supplier's catalogue so one parcel ships per order.

We compete on expertise, not price. Never on price.

## Stage: pre-supplier

No dealer accounts approved yet. So at this stage the site is not a functioning
shop. Its two jobs are:

1. **Credibility for trade applications.** Distributors and brands look you up
   before replying. A live, professional site is the difference between a reply
   and the bin. Applications go to PolarPro (public reseller form), Ulanzi,
   Telesin, Freewell, K&F Concept, SmallRig, plus UK distributors Kenro and Modus
   Brands.
2. **Start the SEO clock.** Buying guides take months to rank, and organic search
   is the only affordable traffic channel at these margins. Paid ads don't work
   on accessory-level order values.

Build for those two jobs. A cart that sells nothing is wasted work.

## Build scope (v1)

**Pages**

- **Home** — what Everykit is, the kit concept, the categories, a route into the
  guides. No fake "shop now" leading nowhere.
- **Kits** — the activity bundles as concept pages: what's in a motorbike kit and
  why. These double as the pitch to suppliers, showing you understand the product.
- **Guides** — the content engine. Index plus individual articles.
- **About** — a real page. Who runs it, why, where it's based. Trade applicants
  with no About page look like dropshippers.
- **Contact** — email, and once the company exists, the registered name and
  number in the footer.

**Explicitly out of scope for v1**

Cart, checkout, payments, accounts, live stock, reviews, wishlist, blog comments,
newsletter popups. None of it earns anything before a supplier says yes.

## Positioning

- Title tag: `Everykit — Action Camera & Drone Accessories | UK`
- Strapline: *Filters, mounts and power for GoPro, Insta360 and DJI. Kits built
  for your sport.*
- The phrasing names the brands stocked without implying Everykit is them — that
  distinction matters for dealer agreements. Never use a brand name in a way that
  suggests official status, and never in the domain or company name.

## Technical direction

- Static site. (This build uses **Astro** with markdown content.)
- Host on Netlify — free tier, git-based deploys, custom domain.
- No CMS yet. Markdown files in the repo are faster than any admin panel at this
  stage.
- Migrate to Shopify (or add a headless cart) only once a dealer account is
  approved and there is real stock to list. Don't build commerce speculatively.
- Fast, accessible, mobile-first. Most action-camera buyers are on phones.

## Design direction

Premium specialist, not bargain warehouse.

- Restrained palette, generous whitespace, confident typography.
- Large photography. Real photos beat manufacturer stock shots.
- Product-spec clarity: which filter fits which model, stated unambiguously.
- No stock-photo people, no countdown timers, no discount badges.

## Content plan (the real work)

5–10 buying guides before launch, then a steady trickle. Pick one camera family
first — Insta360 or GoPro — and own it completely before widening. (This build
starts with **GoPro**.)

Guide topics that answer real search queries:

- Which ND filter for which light conditions
- Every mount compared, by activity
- What actually fits the current Insta360 / GoPro models
- Battery and charging setups for a full day of shooting
- Kit lists per sport (feeds the bundle pages)

These are also the credibility proof in a trade application.

## Constraints

- ~5–10 hours a week. Solo. Alongside a full-time job.
- Budget in the low thousands, held back for a distributor's opening order.
- Must stay near-passive once running — no model that requires packing parcels.

## Reference facts worth keeping straight

- Everykit: no UK company or class 9/35 trade mark conflict found. A Korean IoT
  education startup uses everykit.io — different sector, not an obstacle, but the
  `.io` is gone and the `.com` may be held. `.co.uk` is the priority.
- Four questions to ask every supplier: dealer margin, do you dropship to end
  customers, is there minimum advertised pricing, what's the minimum order or
  annual spend.
