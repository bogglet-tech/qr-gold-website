import type { APIRoute } from 'astro';
import { site as biz } from '@/config/site';
import { categories, categoryHref, products } from '@/data/products';
import { faqs } from '@/data/content';

/**
 * llms.txt — a plain-language summary of the business for AI assistants and answer engines
 * (GEO / AI answer optimisation, quotation §9). Generated from the same data as the site
 */
export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const body = `# ${biz.legalName} (${biz.name.en} / ${biz.name.ar})

> Gold bullion and precious metals dealer in Doha, Qatar. Sells 999.9 fine gold: PAMP Suisse gold bars (2.5g, 5g, 10g, 20g, 1oz/31.103g, 50g, 100g), TT (ten-tola, 116.64g) bars, 1 kilo gold bars, gold bullion coins and 24K gold ornaments. Prices follow the daily global gold price and are given on enquiry (phone, WhatsApp or the website form). The website is available in Arabic (default) and English.

## Contact
- Phone: ${biz.phones.join(', ')}
- WhatsApp: +${biz.whatsapp}
- Email: ${biz.email}
- Address: ${biz.address.en}
- Opening hours: ${biz.hours.en}
- Map: ${biz.maps.directions}
- Instagram: ${biz.social.instagram}

## Product categories
${categories.map((c) => `- [${c.name.en}](${u('/en' + categoryHref(c.slug))}): ${c.description.en}`).join('\n')}

## Products
${products.map((p) => `- [${p.name.en}](${u(`/en/products/${p.slug}/`)}): ${p.weight.en}, purity ${p.purity}. ${p.summary.en}.`).join('\n')}

## Pages
- [Home (Arabic)](${u('/')}) · [Home (English)](${u('/en/')})
- [Products](${u('/en/products/')})
- [Live gold rate in Qatar (QAR)](${u('/en/gold-rate/')})
- [Why invest in gold](${u('/en/why-gold/')})
- [About](${u('/en/about/')})
- [Contact & enquiries](${u('/en/contact/')})

## FAQ
${faqs.map((f) => `### ${f.q.en}\n${f.a.en}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
