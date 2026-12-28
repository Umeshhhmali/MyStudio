import { defineConfig } from 'astro/config';

// Set `site` to your real domain before deploying (used for canonical URLs and sitemaps).
export default defineConfig({
  site: 'https://zenvostudio.vercel.app',
  // The game was renamed from Pourix to Pourit; keep the old legal links working.
  redirects: {
    '/products/pourix/terms': '/products/pourit/terms',
    '/products/pourix/privacy': '/products/pourit/privacy',
  },
});
