// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Final production domain. Override at build time with SITE_URL=https://example.com
const SITE = process.env.SITE_URL || 'https://www.qrgold.qa';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !/\/(404|tvcast)\/?$/.test(page),
      i18n: {
        defaultLocale: 'ar',
        locales: { ar: 'ar-QA', en: 'en-QA' },
      },
    }),
  ],
  vite: {
    // Pre-bundle the map library at dev start instead of on first visit to a page with a map
    optimizeDeps: { include: ['maplibre-gl'] },
  },
  image: {
    layout: 'constrained',
  },
});
