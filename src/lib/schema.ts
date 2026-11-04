import type { Lang } from '@/i18n';
import { faqs } from '@/data/content';
import { getCategory, type Product } from '@/data/products';

/** FAQPage structured data — helps search engines and AI answer engines quote our answers. */
export const faqSchema = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q[lang],
    acceptedAnswer: { '@type': 'Answer', text: f.a[lang] },
  })),
});

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: it.url,
  })),
});

/** Product schema without price (prices are given on enquiry). */
export const productSchema = (lang: Lang, p: Product, url: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: p.name[lang],
  description: p.description[lang],
  category: getCategory(p.category)?.name[lang],
  url,
  ...(p.category === 'pamp' ? { brand: { '@type': 'Brand', name: 'PAMP Suisse' } } : {}),
  material: lang === 'ar' ? 'ذهب' : 'Gold',
  additionalProperty: p.specs.map((s) => ({
    '@type': 'PropertyValue',
    name: s.label[lang],
    value: s.value[lang],
  })),
});
