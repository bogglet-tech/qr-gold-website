export const languages = { ar: 'العربية', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'ar';
export const langs = Object.keys(languages) as Lang[];

/** Bilingual string. Every piece of visible copy is stored in this shape. */
export type L = { ar: string; en: string };

export const dir = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');

/**
 * Build a localized path. Arabic (default) lives at the root, English under /en/.
 *   path('ar', '/products/') -> '/products/'
 *   path('en', '/products/') -> '/en/products/'
 */
export function path(lang: Lang, p = '/'): string {
  const clean = '/' + p.replace(/^\/+/, '');
  if (lang === defaultLang) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** Strip the locale prefix from a URL pathname, giving the language-neutral route. */
export function routeOf(pathname: string): string {
  const m = pathname.match(/^\/(en)(\/.*)?$/);
  return m ? m[2] || '/' : pathname;
}

export function langOf(pathname: string): Lang {
  return /^\/en(\/|$)/.test(pathname) ? 'en' : 'ar';
}

