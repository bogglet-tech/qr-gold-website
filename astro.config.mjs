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
      filter: (page) => !/\/404\/?$/.test(page),
      i18n: {
        defaultLocale: 'ar',
        locales: { ar: 'ar-QA', en: 'en-QA' },
      },
    }),
  ],
  image: {
    layout: 'constrained',
  },
});
