// Central site configuration. One source of truth for brand facts, nav and
// copy that repeats across pages. Update company registration details here
// once the company exists — the footer reads from this file.

export const site = {
  name: 'Everykit',
  // Positioning / default <title> suffix. See brief.
  tagline: 'Action Camera & Drone Accessories',
  region: 'UK',
  strapline:
    'Filters, mounts and power for GoPro, Insta360 and DJI. Kits built for your sport.',
  description:
    'Everykit builds curated action camera, drone and personal-electric-vehicle accessory kits — matched sets of mount, filter, battery and case, assembled by sport. UK-based, fitment done right.',
  url: 'https://everykit.co.uk',
  email: 'hello@everykit.co.uk',
  // Fill these in once Companies House registration completes. Left null so
  // the footer omits the line rather than showing a placeholder.
  company: {
    registeredName: null as string | null,
    companyNumber: null as string | null,
    location: 'United Kingdom',
  },
} as const;

export const nav = [
  { label: 'Kits', href: '/kits/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;

// Product categories we curate accessories within. Not a shop — these frame
// the concept and seed the guide topics.
export const categories = [
  {
    name: 'Filters',
    blurb:
      'ND, polarising and ND-PL sets matched to the exact camera model, so the thread and profile actually fit.',
  },
  {
    name: 'Mounts',
    blurb:
      'Helmet, chesty, bar, suction and adhesive mounts chosen for the activity — not a drawer of adapters you never use.',
  },
  {
    name: 'Power',
    blurb:
      'Batteries, multi-chargers and enduro packs sized for a full day of shooting away from the mains.',
  },
  {
    name: 'Cases & Storage',
    blurb:
      'Protective cases and fast microSD sized for the bitrate your camera actually records at.',
  },
  {
    name: 'Audio',
    blurb:
      'Wind muffs, external mics and adapters for usable sound when the built-in mic gives up.',
  },
] as const;

// Camera / platform families we speak to. Named to describe fitment, never to
// imply Everykit is the brand or an official channel.
export const platforms = ['GoPro', 'Insta360', 'DJI'] as const;
