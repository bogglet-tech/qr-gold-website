import type { L } from '@/i18n';
import type { IconName } from '@/components/icons';

export interface Point {
  icon: IconName;
  title: L;
  body: L;
}

export const whyGold: Point[] = [
  {
    icon: 'bars',
    title: { ar: 'حفظ الثروة', en: 'Wealth Preservation' },
    body: {
      ar: 'حافظ الذهب على قيمته لقرون، ما يساعد على حماية الثروة عبر الأجيال حتى في أوقات عدم اليقين.',
      en: 'Gold has kept its value for centuries, helping preserve wealth across generations — even in uncertain times.',
    },
  },
  {
    icon: 'shield',
    title: { ar: 'التحوّط من التضخم', en: 'Inflation Protection' },
    body: {
      ar: 'غالباً ما يحتفظ الذهب بقوته الشرائية، ما يجعله وسيلة مجرّبة للتحوّط من التضخم وتراجع العملات.',
      en: 'Gold tends to retain its purchasing power, making it a proven hedge against inflation and currency depreciation.',
    },
  },
  {
    icon: 'globe',
    title: { ar: 'سيولة عالمية', en: 'Global Liquidity' },
    body: {
      ar: 'الذهب أصل معترف به عالمياً يمكن بيعه وشراؤه بسهولة في أي مكان، متى احتجت إليه.',
      en: 'Gold is recognised everywhere and can be bought or sold easily worldwide — whenever you need it.',
    },
  },
  {
    icon: 'pie',
    title: { ar: 'تنويع المحفظة', en: 'Diversification' },
    body: {
      ar: 'إضافة الذهب إلى محفظتك تساعد على خفض المخاطر الإجمالية وموازنة تقلبات الأصول الأخرى.',
      en: 'Adding gold to your portfolio can reduce overall risk and balance volatility in other asset classes.',
    },
  },
  {
    icon: 'diamond',
    title: { ar: 'ملكية ملموسة', en: 'Tangible Ownership' },
    body: {
      ar: 'على عكس الأصول الرقمية، الذهب أصل مادي حقيقي تمتلكه بيدك، يمنحك راحة البال والأمان طويل الأمد.',
      en: 'Unlike digital assets, gold is a real, physical asset you can hold — offering peace of mind and long-term security.',
    },
  },
];

export const whyChoose: Point[] = [
  {
    icon: 'badge',
    title: { ar: 'منتجات أصلية', en: 'Authentic Products' },
    body: {
      ar: 'سبائك أصلية بنقاء 999.9 من مصافٍ موثوقة، مع بطاقات فحص وأرقام تسلسلية.',
      en: 'Genuine 999.9 bars from trusted refiners, with assay cards and serial numbers.',
    },
  },
  {
    icon: 'tag',
    title: { ar: 'أسعار شفافة', en: 'Transparent Pricing' },
    body: {
      ar: 'أسعار تنافسية مرتبطة بسعر الذهب العالمي اليومي، نوضحها لك قبل الشراء.',
      en: 'Competitive prices linked to the daily global gold price, explained clearly before you buy.',
    },
  },
  {
    icon: 'user',
    title: { ar: 'استشارة متخصصة', en: 'Expert Guidance' },
    body: {
      ar: 'فريقنا يساعدك على اختيار الوزن والمنتج الأنسب لأهدافك الاستثمارية.',
      en: 'Our team helps you choose the right weight and product for your goals.',
    },
  },
  {
    icon: 'pin',
    title: { ar: 'موقع مركزي', en: 'Central Location' },
    body: {
      ar: 'متجرنا بالقرب من محطة مترو سوق واقف في قلب الدوحة، يسهل الوصول إليه.',
      en: 'Our store is beside Souq Waqif Metro Station in the heart of Doha — easy to reach.',
    },
  },
];

export const steps: Point[] = [
  {
    icon: 'chat',
    title: { ar: 'أرسل استفسارك', en: 'Send an Enquiry' },
    body: {
      ar: 'اختر المنتج والوزن وأرسل استفسارك عبر النموذج أو واتساب.',
      en: 'Choose the product and weight, then enquire through the form or WhatsApp.',
    },
  },
  {
    icon: 'tag',
    title: { ar: 'احصل على السعر', en: 'Get Today’s Price' },
    body: {
      ar: 'يرد فريقنا بأحدث سعر والتوفر وفق سعر السوق اليومي.',
      en: 'Our team replies with the latest price and availability based on the daily market.',
    },
  },
  {
    icon: 'store',
    title: { ar: 'استلم ذهبك', en: 'Collect Your Gold' },
    body: {
      ar: 'قم بزيارة متجرنا قرب سوق واقف لإتمام الشراء واستلام ذهبك بأمان.',
      en: 'Visit our store near Souq Waqif to complete your purchase and collect your gold securely.',
    },
  },
];

/**
 * TESTIMONIALS — SAMPLE CONTENT ONLY.
 * Replace with real customer reviews supplied by the client before launch.
 * Do not publish these samples on the live site.
 */
export const testimonials: { quote: L; name: L; role: L }[] = [
  {
    quote: {
      ar: 'خدمة ممتازة وشرح واضح للأسعار. اشتريت سبيكة بامب 50 غرام وكانت التجربة سهلة وموثوقة.',
      en: 'Excellent service and clear pricing. I bought a PAMP 50g bar and the whole experience was simple and trustworthy.',
    },
    name: { ar: 'عميل', en: 'Customer' },
    role: { ar: 'الدوحة', en: 'Doha' },
  },
  {
    quote: {
      ar: 'فريق محترف ساعدني على اختيار الوزن المناسب لادخاري الشهري. أنصح بهم بشدة.',
      en: 'A professional team that helped me choose the right weight for my monthly savings. Highly recommended.',
    },
    name: { ar: 'عميل', en: 'Customer' },
    role: { ar: 'مستثمر', en: 'Investor' },
  },
  {
    quote: {
      ar: 'رد سريع عبر واتساب وموقع مميز بجانب سوق واقف. سبائك أصلية بأسعار منافسة.',
      en: 'Quick reply on WhatsApp and a great location next to Souq Waqif. Genuine bars at competitive prices.',
    },
    name: { ar: 'عميل', en: 'Customer' },
    role: { ar: 'الدوحة', en: 'Doha' },
  },
];

export const faqs: { q: L; a: L }[] = [
  {
    q: { ar: 'ما هي منتجات الذهب التي تقدمها كيو آر جولد؟', en: 'What gold products does QR Gold offer?' },
    a: {
      ar: 'نقدم سبائك بامب السويسرية بأوزان 2.5 و5 و10 و20 غرام وأونصة واحدة (31.103 غرام) و50 و100 غرام، إضافة إلى سبائك التولة (TT Bar)، وسبائك الكيلو، والعملات الذهبية، ومشغولات الذهب عيار 24.',
      en: 'We offer PAMP Suisse bars in 2.5g, 5g, 10g, 20g, 1oz (31.103g), 50g and 100g, plus TT (ten-tola) bars, 1 kilo bars, gold coins and 24K gold ornaments.',
    },
  },
  {
    q: { ar: 'كيف أعرف سعر الذهب اليوم؟', en: 'How do I get today’s gold price?' },
    a: {
      ar: 'تتغير أسعار الذهب يومياً وفق السوق العالمية، لذلك لا نعرض الأسعار على الموقع. أرسل استفسارك عبر النموذج أو واتساب وسيرد فريقنا بأحدث سعر.',
      en: 'Gold prices change daily with the global market, so we do not list prices online. Send an enquiry through the form or WhatsApp and our team will reply with the latest price.',
    },
  },
  {
    q: { ar: 'ما معنى نقاء 999.9؟', en: 'What does 999.9 purity mean?' },
    a: {
      ar: 'يعني أن السبيكة تحتوي على 99.99% ذهب خالص، وهو أعلى معيار نقاء للذهب الاستثماري ويعادل عيار 24.',
      en: 'It means the bar is 99.99% pure gold — the highest standard for investment gold, equivalent to 24 karat.',
    },
  },
  {
    q: { ar: 'أين يقع متجر كيو آر جولد؟', en: 'Where is QR Gold located?' },
    a: {
      ar: 'يقع متجرنا في شارع خالد بن الوليد بالقرب من محطة مترو سوق واقف في الدوحة، قطر.',
      en: 'Our store is on Khalid Bin Al Waleed Street, near Souq Waqif Metro Station in Doha, Qatar.',
    },
  },
  {
    q: { ar: 'ما الوزن الأنسب للمبتدئين؟', en: 'Which weight is best for beginners?' },
    a: {
      ar: 'تعد سبائك بامب 10 و20 غرام بداية مثالية، بينما يفضّل كثير من المستثمرين سبيكة 100 غرام أو سبيكة التولة لتكلفتها الأقل للغرام.',
      en: 'PAMP 10g and 20g bars are an ideal start, while many investors prefer the 100g bar or the TT bar for a lower cost per gram.',
    },
  },
];
