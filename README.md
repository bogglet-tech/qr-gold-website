# QR Gold — Website

Bilingual (Arabic default / English) marketing and enquiry website for **QR GOLD for Bullion**, Doha, Qatar.
Built with [Astro](https://astro.build) 7 as a fully static site. It can be hosted anywhere (Netlify, Vercel, Cloudflare Pages, or any static host).

## Commands

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + build to dist/
npm run preview   # serve the production build
```

## Configuration

Copy `.env.example` to `.env`:

| Variable | Purpose |
|---|---|
| `SITE_URL` | Final domain. Used for canonical URLs, hreflang, sitemap and robots.txt. |
| `PUBLIC_WEB3FORMS_KEY` | Free key from web3forms.com, registered with **qrgoldqatar@gmail.com**. Enquiries are then emailed to that inbox. Without a key, the form opens WhatsApp with the enquiry pre-filled. |

## Languages & URLs

- Arabic (RTL) is the default and lives at the root: `/`, `/products/`, `/contact/` …
- English (LTR) mirrors it under `/en/`: `/en/`, `/en/products/` …
- The header toggle (`عربي | EN`) switches to the same page in the other language. A visitor who chooses English is remembered and sent to English on later visits. Search engines always see Arabic by default.
- All layout uses CSS logical properties, so one stylesheet serves both directions.

## Where things live

| What | File |
|---|---|
| Phone, WhatsApp, email, address, hours, map, social links | `src/config/site.ts` |
| Products & categories (bilingual) | `src/data/products.ts` |
| Why gold, why us, steps, FAQ, **testimonials** | `src/data/content.ts` |
| Privacy / Terms (draft) | `src/data/legal.ts` |
| Interface text (buttons, form labels, headings) | `src/i18n/ui.ts` |
| Logos (extracted from `QR LOGO FINAL.pdf`) | `src/assets/brand/` |
| Page layouts | `src/views/` (routes in `src/pages/` are thin wrappers) |

## Adding real product photos

Products currently use vector illustrations. To use a photo, add it to `src/assets/products/` and set `image` on the product in `src/data/products.ts`:

```ts
import pamp100 from '@/assets/products/pamp-100g.jpg';
// ...
{ slug: 'pamp-100g', ..., image: pamp100 }
```

Astro converts it to responsive WebP/AVIF automatically.

## SEO / GEO / AI-answer setup

- Per-page title, description, canonical, `hreflang` (ar / en / x-default), Open Graph
- JSON-LD: `JewelryStore` (local business), `Product`, `BreadcrumbList`, `FAQPage`
- `sitemap-index.xml` with language alternates, `robots.txt`
- `llms.txt`, a plain-language business summary for AI assistants, generated from the same data

## Before launch (client to confirm)

- [ ] **Replace sample testimonials** in `src/data/content.ts` with real reviews (the current ones are placeholders)
- [ ] Opening hours (taken from the Google listing)
- [ ] TT bar and 1 kilo bar brands/refiners, coin types, ornament range
- [ ] Facebook page URL
- [ ] Arabic name of the business (currently "كيو آر جولد")
- [ ] Review of the Arabic copy, About text, and Privacy/Terms
- [ ] Product photography
- [ ] Domain → set `SITE_URL`; Web3Forms key → set `PUBLIC_WEB3FORMS_KEY`
