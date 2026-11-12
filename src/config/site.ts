/**
 * Single source of truth for business details.
 * Update here and every page, the footer, structured data and llms.txt follow.
 */
export const site = {
  name: { en: 'QR Gold', ar: 'كيو آر جولد' },
  legalName: 'QR GOLD for Bullion',
  tagline: { en: 'For Gold and Precious Metals', ar: 'للذهب والمعادن الثمينة' },

  phones: ['+974 5099 9313', '+974 7199 9313'],
  /** International format, digits only — used for wa.me and tel: links */
  whatsapp: '97450999313',
  email: 'qrgoldqatar@gmail.com',

  address: {
    en: 'Khalid Bin Al Waleed St, near Souq Waqif Metro Station, Doha, Qatar',
    ar: 'شارع خالد بن الوليد، بالقرب من محطة مترو سوق واقف، الدوحة، قطر',
    street: 'Khalid Bin Al Waleed St, near Souq Waqif Metro Station',
    locality: 'Doha',
    country: 'QA',
    plusCode: '7GPQ+85X Doha',
  },

  /** TODO(client): confirm opening hours (taken from the Google Business listing). */
  hours: {
    en: 'Daily · 10:00 AM – 10:00 PM',
    ar: 'يومياً · 10:00 صباحاً – 10:00 مساءً',
    schema: ['Mo-Su 10:00-22:00'],
  },

  /** Shop coordinates, decoded from the plus code 7GPQ+85X Doha. */
  geo: { lat: 25.28586, lng: 51.53798 },

  maps: {
    embed: 'https://www.google.com/maps?q=QR%20GOLD%20for%20Bullion%2C%207GPQ%2B85X%20Doha&output=embed',
    directions: 'https://www.google.com/maps/search/?api=1&query=QR%20GOLD%20for%20Bullion%2C%207GPQ%2B85X%20Doha',
  },

  social: {
    instagram: 'https://www.instagram.com/qrgoldqatar/',
    /** TODO(client): share the Facebook page URL ("QR GOLD QATAR"). */
    facebook: '',
  },
} as const;

export const telLink = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
