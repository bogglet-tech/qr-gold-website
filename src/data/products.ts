import type { L } from '@/i18n';
import type { ImageMetadata } from 'astro';
import ttKiloBars from '@/assets/products/tt-kilo-bars.png';
import ttBars from '@/assets/products/tt-bars.jpg';
import goldCoin from '@/assets/products/gold-coin.jpg';
import goldCraft from '@/assets/products/gold-craft.jpg';
import showcasePamp from '@/assets/products/showcase/pamp.png';
import showcaseTt from '@/assets/products/showcase/tt-bar.png';
import showcaseKilo from '@/assets/products/showcase/kilo-bar.png';
import showcaseCoin from '@/assets/products/showcase/gold-coin.png';
import showcaseOrnaments from '@/assets/products/showcase/ornaments.png';
import pamp100 from '@/assets/products/pamp/100g.png';
import pamp50 from '@/assets/products/pamp/50g.png';
import pamp1oz from '@/assets/products/pamp/1oz.png';
import pamp20 from '@/assets/products/pamp/20g.png';
import pamp10 from '@/assets/products/pamp/10g.png';
import pamp5 from '@/assets/products/pamp/5g.png';
import pamp25 from '@/assets/products/pamp/2-5g.png';

/**
 * Product catalogue.
 *
 * Images: products/categories with an `image` show that photo; the rest fall back to a vector
 * illustration (components/ProductArt.astro). PAMP still needs real photos from the client.
 * Sources: tt-kilo-bars.png (client-supplied); tt-bars.jpg & gold-craft.jpg are crops of the
 * client's workshop image; gold-coin.jpg is a US Mint photo of the American Gold Buffalo
 * (US government work, public domain). To add a photo, drop it in src/assets/products/ and set `image`:
 *   import pamp100 from '@/assets/products/pamp-100g.jpg';
 *   { ..., image: pamp100 }
 * Astro then optimises it (AVIF/WebP, responsive sizes) automatically.
 */

export type ArtKind = 'pamp' | 'bar' | 'tt' | 'kilo' | 'coin' | 'ornament';

export interface Spec {
  label: L;
  value: L;
}

export interface Category {
  slug: string;
  name: L;
  short: L;
  description: L;
  art: ArtKind;
  artLabel?: string;
  highlights: L[];
  /** Shown with a "subject to availability" note */
  optional?: boolean;
  /** Real photo; when set it replaces the vector illustration */
  image?: ImageMetadata;
  /** Transparent cut-out used by the home page's Choose your gold list */
  showcase?: ImageMetadata;
  /** Default transparent cut-out photo standing in for the category illustration (PAMP uses the 20 g) */
  cutout?: ImageMetadata;
}

export interface Product {
  slug: string;
  category: Category['slug'];
  name: L;
  /** Human-readable weight, e.g. "100 g" */
  weight: L;
  /** Short label printed on the illustration */
  artLabel: string;
  purity: string;
  summary: L;
  description: L;
  investment: L[];
  specs: Spec[];
  image?: ImageMetadata;
  /** Transparent cut-out photo (floats on the page instead of filling a frame) */
  cutout?: ImageMetadata;
}

const fine: L = { ar: '999.9 (عيار 24)', en: '999.9 (24 karat)' };

export const categories: Category[] = [
  {
    slug: 'pamp',
    name: { ar: 'سبائك بامب السويسرية', en: 'PAMP Suisse Gold Bars' },
    short: { ar: 'بامب', en: 'PAMP' },
    description: {
      ar: 'سبائك ذهب سويسرية مسكوكة بنقاء 999.9، مغلّفة في بطاقة فحص مختومة برقم تسلسلي. الخيار المفضّل للمستثمرين حول العالم.',
      en: 'Swiss-minted 999.9 fine gold bars sealed in an assay card with a unique serial number — the investor’s choice worldwide.',
    },
    showcase: showcasePamp,
    cutout: pamp20,
    art: 'pamp',
    artLabel: '100 g',
    highlights: [
      { ar: 'صناعة سويسرية', en: 'Swiss made' },
      { ar: 'بطاقة فحص مختومة', en: 'Sealed assay card' },
      { ar: 'من 2.5 إلى 100 غرام', en: '2.5g to 100g' },
    ],
  },
  {
    slug: 'tt-bar',
    name: { ar: 'سبائك التولة (TT Bar)', en: 'TT Bars (Ten Tola)' },
    short: { ar: 'سبائك التولة', en: 'TT Bars' },
    description: {
      ar: 'سبيكة العشر تولات الشهيرة في أسواق الخليج، بنقاء 999.9 ووزن 116.64 غرام. سهلة التداول وذات سيولة عالية.',
      en: 'The ten-tola bar favoured across Gulf markets — 116.64 g of 999.9 fine gold, highly liquid and easy to trade.',
    },
    showcase: showcaseTt,
    cutout: showcaseTt,
    art: 'tt',
    artLabel: '10 TOLA',
    image: ttBars,
    highlights: [
      { ar: 'الأكثر تداولاً في الخليج', en: 'Gulf market favourite' },
      { ar: '116.64 غرام', en: '116.64 g' },
      { ar: 'سيولة عالية', en: 'Highly liquid' },
    ],
  },
  {
    slug: '1-kilo-bar',
    name: { ar: 'سبيكة 1 كيلو', en: '1 Kilo Gold Bar' },
    short: { ar: 'سبيكة الكيلو', en: '1 Kilo Bar' },
    description: {
      ar: 'سبيكة ذهب مصبوبة وزن كيلوغرام واحد بنقاء 999.9 برقم تسلسلي، للمستثمرين الباحثين عن أقل تكلفة للغرام.',
      en: 'A cast one-kilogram bar of 999.9 fine gold with a serial number — for investors seeking the lowest cost per gram.',
    },
    showcase: showcaseKilo,
    cutout: showcaseKilo,
    art: 'kilo',
    artLabel: '1 KILO',
    image: ttKiloBars,
    highlights: [
      { ar: '1000 غرام', en: '1000 g' },
      { ar: 'رقم تسلسلي', en: 'Serial numbered' },
      { ar: 'أقل تكلفة للغرام', en: 'Lowest premium per gram' },
    ],
  },
  {
    slug: 'gold-coins',
    name: { ar: 'العملات الذهبية', en: 'Gold Coins' },
    short: { ar: 'عملات ذهبية', en: 'Gold Coins' },
    description: {
      ar: 'عملات ذهبية استثمارية من دور سك عالمية معروفة، مثالية للهدايا والادخار والاقتناء.',
      en: 'Bullion coins from renowned world mints — ideal for gifting, saving and collecting.',
    },
    showcase: showcaseCoin,
    cutout: showcaseCoin,
    art: 'coin',
    artLabel: '1 OZ',
    optional: true,
    image: goldCoin,
    highlights: [
      { ar: 'دور سك عالمية', en: 'World mints' },
      { ar: 'مثالية للهدايا', en: 'Ideal for gifting' },
      { ar: 'سيولة عالمية', en: 'Global liquidity' },
    ],
  },
  {
    slug: '24k-ornaments',
    name: { ar: 'مشغولات ذهب عيار 24', en: '24K Gold Ornaments' },
    short: { ar: 'مشغولات 24 قيراط', en: '24K Ornaments' },
    description: {
      ar: 'مشغولات ذهبية بعيار 24 قيراط تجمع بين جمال التصميم وقيمة الذهب الخالص.',
      en: 'Pure 24-karat gold ornaments that combine beautiful design with the lasting value of fine gold.',
    },
    showcase: showcaseOrnaments,
    cutout: showcaseOrnaments,
    art: 'ornament',
    image: goldCraft,
    highlights: [
      { ar: 'ذهب خالص عيار 24', en: 'Pure 24K gold' },
      { ar: 'تصاميم أنيقة', en: 'Elegant designs' },
      { ar: 'قيمة تدوم', en: 'Lasting value' },
    ],
  },
];

/* ---------- PAMP range ---------- */

const pampSpecs = (weight: L): Spec[] => [
  { label: { ar: 'العلامة', en: 'Brand' }, value: { ar: 'بامب سويسرا (PAMP Suisse)', en: 'PAMP Suisse' } },
  { label: { ar: 'الوزن', en: 'Weight' }, value: weight },
  { label: { ar: 'النقاء', en: 'Purity' }, value: fine },
  { label: { ar: 'المنشأ', en: 'Origin' }, value: { ar: 'سويسرا', en: 'Switzerland' } },
  { label: { ar: 'الشكل', en: 'Form' }, value: { ar: 'سبيكة مسكوكة', en: 'Minted bar' } },
  {
    label: { ar: 'التغليف', en: 'Packaging' },
    value: { ar: 'بطاقة فحص مختومة مع رقم تسلسلي', en: 'Sealed assay card with serial number' },
  },
];

const pampInvestment: L[] = [
  { ar: 'علامة سويسرية معترف بها عالمياً وسهلة إعادة البيع', en: 'Globally recognised Swiss brand — easy to resell' },
  { ar: 'بطاقة الفحص المختومة تضمن الوزن والنقاء', en: 'Sealed assay card guarantees weight and purity' },
  { ar: 'وزن مناسب لبناء محفظتك تدريجياً', en: 'A practical size to build your holdings step by step' },
];

/** Per-weight PAMP photos (transparent cut-outs). Replace a file to change a photo. */
const pampCutouts: Record<string, ImageMetadata> = {
  'pamp-100g': pamp100,
  'pamp-50g': pamp50,
  'pamp-1oz': pamp1oz,
  'pamp-20g': pamp20,
  'pamp-10g': pamp10,
  'pamp-5g': pamp5,
  'pamp-2-5g': pamp25,
};

const pamp = (
  slug: string,
  w: string,
  wAr: string,
  artLabel: string,
  summary: L,
): Product => {
  const weight: L = { ar: wAr, en: w };
  return {
    slug,
    category: 'pamp',
    name: { ar: `سبيكة بامب ${wAr}`, en: `PAMP Suisse ${w} Gold Bar` },
    weight,
    artLabel,
    purity: '999.9',
    summary,
    description: {
      ar: `سبيكة ذهب بامب السويسرية وزن ${wAr} بنقاء 999.9، مسكوكة بدقة سويسرية ومختومة في بطاقة فحص تحمل رقماً تسلسلياً فريداً. تعد بامب من أشهر مصافي الذهب في العالم، ما يجعل سبائكها من أسهل الأصول تداولاً وإعادة بيع.`,
      en: `A ${w} PAMP Suisse bar of 999.9 fine gold, minted with Swiss precision and sealed in an assay card bearing a unique serial number. PAMP is one of the world’s best-known refiners, which makes its bars among the easiest gold assets to trade and resell.`,
    },
    investment: pampInvestment,
    specs: pampSpecs(weight),
    cutout: pampCutouts[slug],
  };
};

export const products: Product[] = [
  pamp('pamp-100g', '100 g', '100 غرام', '100 g', {
    ar: 'الوزن الأكثر طلباً لدى المستثمرين',
    en: 'The most popular size among investors',
  }),
  pamp('pamp-50g', '50 g', '50 غرام', '50 g', {
    ar: 'توازن مثالي بين القيمة والمرونة',
    en: 'A balance of value and flexibility',
  }),
  pamp('pamp-1oz', '1 oz (31.103 g)', '1 أونصة (31.103 غرام)', '1 oz', {
    ar: 'أونصة تروي — المعيار العالمي للذهب',
    en: 'One troy ounce — the global gold standard',
  }),
  pamp('pamp-20g', '20 g', '20 غرام', '20 g', {
    ar: 'خيار مرن للادخار المنتظم',
    en: 'A flexible choice for regular saving',
  }),
  pamp('pamp-10g', '10 g', '10 غرام', '10 g', {
    ar: 'بداية مثالية للاستثمار في الذهب',
    en: 'An ideal first step into gold',
  }),
  pamp('pamp-5g', '5 g', '5 غرام', '5 g', {
    ar: 'سبيكة صغيرة مثالية للهدايا والادخار',
    en: 'A small bar, perfect for gifting and saving',
  }),
  pamp('pamp-2-5g', '2.5 g', '2.5 غرام', '2.5 g', {
    ar: 'هدية ذهبية أنيقة بقيمة حقيقية',
    en: 'An elegant gift with real value',
  }),
  {
    slug: 'tt-bar',
    category: 'tt-bar',
    image: ttBars,
    cutout: showcaseTt,
    name: { ar: 'سبيكة التولة (10 تولات)', en: 'TT Bar — Ten Tola' },
    weight: { ar: '10 تولات (116.64 غرام)', en: '10 tola (116.64 g)' },
    artLabel: '10 TOLA',
    purity: '999.9',
    summary: { ar: 'السبيكة الأكثر تداولاً في أسواق الخليج', en: 'The Gulf market’s favourite bar' },
    description: {
      ar: 'سبيكة العشر تولات (TT Bar) هي الوحدة التقليدية لتداول الذهب في الخليج وجنوب آسيا. تزن 116.64 غرام بنقاء 999.9، وتتميز بسيولة عالية وسهولة في البيع والشراء.',
      en: 'The ten-tola (TT) bar is the traditional unit of gold trading across the Gulf and South Asia. At 116.64 g of 999.9 fine gold it is highly liquid and simple to buy and sell.',
    },
    investment: [
      { ar: 'وحدة تداول معروفة في أسواق الذهب الخليجية', en: 'A recognised trading unit in Gulf gold markets' },
      { ar: 'سيولة عالية عند البيع', en: 'Highly liquid when you sell' },
      { ar: 'تكلفة تصنيع أقل للغرام مقارنة بالأوزان الصغيرة', en: 'Lower premium per gram than small bars' },
    ],
    specs: [
      { label: { ar: 'الوزن', en: 'Weight' }, value: { ar: '116.64 غرام (10 تولات)', en: '116.64 g (10 tola)' } },
      { label: { ar: 'النقاء', en: 'Purity' }, value: fine },
      { label: { ar: 'الشكل', en: 'Form' }, value: { ar: 'سبيكة مصبوبة', en: 'Cast bar' } },
      { label: { ar: 'العلامة', en: 'Brand' }, value: { ar: 'مصافٍ معتمدة — استفسر عن المتوفر', en: 'Accredited refiners — ask for availability' } },
    ],
  },
  {
    slug: '1-kilo-bar',
    category: '1-kilo-bar',
    image: ttKiloBars,
    cutout: showcaseKilo,
    name: { ar: 'سبيكة ذهب 1 كيلو', en: '1 Kilo Gold Bar' },
    weight: { ar: '1 كيلوغرام (1000 غرام)', en: '1 kg (1000 g)' },
    artLabel: '1 KILO',
    purity: '999.9',
    summary: { ar: 'أقل تكلفة للغرام للمستثمرين الكبار', en: 'The lowest cost per gram for serious investors' },
    description: {
      ar: 'سبيكة ذهب مصبوبة وزن كيلوغرام واحد بنقاء 999.9، تحمل رقماً تسلسلياً وختم المصفاة. الخيار الأمثل لحفظ الثروة بكميات كبيرة وبأقل علاوة على سعر السوق.',
      en: 'A cast one-kilogram bar of 999.9 fine gold, stamped with the refiner’s hallmark and a serial number — the most efficient way to preserve wealth in size, at the lowest premium over the market price.',
    },
    investment: [
      { ar: 'أقل علاوة على سعر الذهب العالمي', en: 'The lowest premium over the spot price' },
      { ar: 'مثالية لحفظ الثروة على المدى الطويل', en: 'Ideal for long-term wealth preservation' },
      { ar: 'رقم تسلسلي وختم مصفاة للتحقق', en: 'Serial number and refiner hallmark for verification' },
    ],
    specs: [
      { label: { ar: 'الوزن', en: 'Weight' }, value: { ar: '1000 غرام', en: '1000 g' } },
      { label: { ar: 'النقاء', en: 'Purity' }, value: fine },
      { label: { ar: 'الشكل', en: 'Form' }, value: { ar: 'سبيكة مصبوبة برقم تسلسلي', en: 'Cast bar, serial numbered' } },
      { label: { ar: 'العلامة', en: 'Brand' }, value: { ar: 'مصافٍ معتمدة — استفسر عن المتوفر', en: 'Accredited refiners — ask for availability' } },
    ],
  },
  {
    slug: 'gold-coins',
    category: 'gold-coins',
    image: goldCoin,
    cutout: showcaseCoin,
    name: { ar: 'عملات ذهبية استثمارية', en: 'Gold Bullion Coins' },
    weight: { ar: 'أوزان متعددة', en: 'Various weights' },
    artLabel: '1 OZ',
    purity: '999.9',
    summary: { ar: 'عملات من دور سك عالمية — حسب التوفر', en: 'Coins from world mints — subject to availability' },
    description: {
      ar: 'عملات ذهبية استثمارية من دور سك عالمية معروفة، تجمع بين قيمة الذهب وجمال التصميم. مثالية للهدايا والادخار والاقتناء. تواصل معنا لمعرفة العملات المتوفرة حالياً.',
      en: 'Gold bullion coins from renowned world mints, combining the value of gold with beautiful design. Ideal for gifting, saving and collecting — contact us for the coins currently in stock.',
    },
    investment: [
      { ar: 'معترف بها عالمياً', en: 'Recognised around the world' },
      { ar: 'أوزان صغيرة مناسبة للادخار والهدايا', en: 'Small sizes suited to saving and gifting' },
      { ar: 'قيمة فنية إضافية للمقتنين', en: 'Added appeal for collectors' },
    ],
    specs: [
      { label: { ar: 'النقاء', en: 'Purity' }, value: { ar: 'حسب نوع العملة (حتى 999.9)', en: 'Depends on the coin (up to 999.9)' } },
      { label: { ar: 'الوزن', en: 'Weight' }, value: { ar: 'أوزان متعددة', en: 'Various weights' } },
      { label: { ar: 'التوفر', en: 'Availability' }, value: { ar: 'حسب المخزون — استفسر', en: 'Subject to stock — please enquire' } },
    ],
  },
  {
    slug: '24k-ornaments',
    category: '24k-ornaments',
    image: goldCraft,
    cutout: showcaseOrnaments,
    name: { ar: 'مشغولات ذهب عيار 24', en: '24K Gold Ornaments' },
    weight: { ar: 'أوزان متعددة', en: 'Various weights' },
    artLabel: '24K',
    purity: '999',
    summary: { ar: 'جمال التصميم وقيمة الذهب الخالص', en: 'Beautiful design, pure gold value' },
    description: {
      ar: 'مشغولات ذهبية بعيار 24 قيراط تجمع بين الأناقة وقيمة الذهب الخالص، لتكون زينة تدوم واستثماراً يحتفظ بقيمته. تواصل معنا لمعرفة التصاميم المتوفرة.',
      en: 'Ornaments crafted in pure 24-karat gold — adornment that lasts and an asset that holds its value. Contact us for the designs currently available.',
    },
    investment: [
      { ar: 'ذهب خالص عيار 24 يحتفظ بقيمته', en: 'Pure 24K gold that holds its value' },
      { ar: 'يجمع بين الزينة والادخار', en: 'Combines adornment with saving' },
      { ar: 'هدية ذات قيمة حقيقية', en: 'A gift of real value' },
    ],
    specs: [
      { label: { ar: 'العيار', en: 'Karat' }, value: { ar: '24 قيراط', en: '24 karat' } },
      { label: { ar: 'الوزن', en: 'Weight' }, value: { ar: 'أوزان متعددة', en: 'Various weights' } },
      { label: { ar: 'التصاميم', en: 'Designs' }, value: { ar: 'حسب التوفر — استفسر', en: 'Subject to stock — please enquire' } },
    ],
  },
];

/* ---------- Helpers ---------- */

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (category: string) => products.filter((p) => p.category === category);

/** Categories with several products get a collection page; single-product categories link straight to the product. */
export const isCollection = (category: string) => productsIn(category).length > 1;

export const categoryHref = (category: string) =>
  isCollection(category) ? `/products/${category}/` : `/products/${productsIn(category)[0].slug}/`;

export const pampProducts = productsIn('pamp');
