// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Update this to the live domain once .co.uk is registered.
const SITE = 'https://everykit.co.uk';

export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
  build: {
    // Emit clean directory-style URLs (/guides/nd-filters/ instead of .html)
    format: 'directory',
  },
  trailingSlash: 'ignore',
});
