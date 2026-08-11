import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Buying guides — the content engine. Markdown files in src/content/guides.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Primary camera family the guide is about, for filtering/labelling.
    platform: z.enum(['GoPro', 'Insta360', 'DJI', 'General']).default('General'),
    // Ordering + freshness. Guides get updated as models change.
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // Short label shown on cards.
    category: z.string().default('Buying guide'),
    // Est. reading time in minutes (manual — no runtime deps).
    readingTime: z.number().optional(),
    // Set true to hide a work-in-progress draft from indexes and builds.
    draft: z.boolean().default(false),
  }),
});

// Activity kits — concept pages. Each doubles as a supplier pitch, so the
// component list is structured data rather than free prose.
const kits = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/kits' }),
  schema: z.object({
    title: z.string(),
    // e.g. "Motorbike", "Diving" — the activity, used in headings.
    activity: z.string(),
    description: z.string(),
    // One-line hook shown on the kits index.
    summary: z.string(),
    // Ordering on the index page.
    order: z.number().default(99),
    // The matched set. component + why-it's-in-the-kit, no prices (pre-supplier).
    contents: z
      .array(
        z.object({
          part: z.string(),
          detail: z.string(),
        }),
      )
      .default([]),
    // Who the kit is for, plain language.
    bestFor: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides, kits };
