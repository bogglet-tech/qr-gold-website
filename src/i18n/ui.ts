import type { L } from './index';

/**
 * Interface copy. Arabic is the default language; English mirrors it.
 * NOTE: Arabic copy is a working draft — have the client review before launch.
 */
export const ui = {
  skip: { ar: 'تخطَّ إلى المحتوى', en: 'Skip to content' },

  nav: {
    home: { ar: 'الرئيسية', en: 'Home' },
    products: { ar: 'المنتجات', en: 'Products' },
    pamp: { ar: 'سبائك بامب', en: 'PAMP Bars' },
    whyGold: { ar: 'لماذا الذهب', en: 'Why Gold' },
    goldRate: { ar: 'سعر الذهب', en: 'Gold Rate' },
    about: { ar: 'من نحن', en: 'About Us' },
    contact: { ar: 'تواصل معنا', en: 'Contact' },
    menu: { ar: 'القائمة', en: 'Menu' },
    close: { ar: 'إغلاق', en: 'Close' },
    switchTo: { ar: 'English', en: 'العربية' },
    switchLabel: { ar: 'التبديل إلى الإنجليزية', en: 'Switch to Arabic' },
  },

  cta: {
    enquire: { ar: 'استفسر الآن', en: 'Enquire Now' },
    sendEnquiry: { ar: 'أرسل استفسارك', en: 'Send Enquiry' },
    whatsapp: { ar: 'واتساب', en: 'WhatsApp' },
    chatWhatsapp: { ar: 'تحدث معنا عبر واتساب', en: 'Chat on WhatsApp' },
    call: { ar: 'اتصل', en: 'Call' },
    callNow: { ar: 'اتصل الآن', en: 'Call Now' },
    explore: { ar: 'تصفح المنتجات', en: 'Explore Products' },
    viewCollection: { ar: 'عرض المجموعة', en: 'View Collection' },
    viewDetails: { ar: 'عرض التفاصيل', en: 'View Details' },
    directions: { ar: 'احصل على الاتجاهات', en: 'Get Directions' },
    latestPrice: { ar: 'اطلب أحدث سعر', en: 'Get Latest Price' },
    enquireAbout: { ar: 'استفسر عن', en: 'Enquire about' },
    allProducts: { ar: 'جميع المنتجات', en: 'All Products' },
    backToProducts: { ar: 'العودة إلى المنتجات', en: 'Back to Products' },
  },

  form: {
    title: { ar: 'أرسل استفسارك', en: 'Send Us an Enquiry' },
    subtitle: {
      ar: 'احصل على أحدث الأسعار والأوزان المتوفرة من فريقنا في الدوحة.',
      en: 'Get the latest prices and available weights from our team in Doha.',
    },
    quick: { ar: 'رد سريع', en: 'Quick response' },
    name: { ar: 'الاسم', en: 'Your name' },
    phone: { ar: 'رقم الهاتف / واتساب', en: 'Phone / WhatsApp' },
    email: { ar: 'البريد الإلكتروني (اختياري)', en: 'Email (optional)' },
    interest: { ar: 'أرغب في', en: "I'm interested in" },
    interestPlaceholder: { ar: 'اختر المنتج', en: 'Select a product' },
    general: { ar: 'استفسار عام', en: 'General enquiry' },
    quantity: { ar: 'الكمية', en: 'Quantity' },
    message: { ar: 'رسالتك', en: 'Your message' },
    messagePlaceholder: {
      ar: 'مثال: أرغب في سبيكة بامب 100 غرام، ما السعر الحالي والتوفر؟',
      en: 'e.g. I would like a PAMP 100g bar — what is the latest price and availability?',
    },
    submit: { ar: 'أرسل الاستفسار', en: 'Send Enquiry' },
    sending: { ar: 'جارٍ الإرسال…', en: 'Sending…' },
    orWhatsapp: { ar: 'أو أرسل عبر واتساب', en: 'or send via WhatsApp' },
    privacy: {
      ar: 'نستخدم بياناتك فقط للرد على استفسارك.',
      en: 'We only use your details to reply to your enquiry.',
    },
    success: { ar: 'شكراً لك! تم استلام استفسارك.', en: 'Thank you! Your enquiry has been received.' },
    successBody: {
      ar: 'سيتواصل معك فريقنا قريباً. للرد الأسرع، تابع المحادثة عبر واتساب.',
      en: 'Our team will contact you shortly. For the fastest reply, continue on WhatsApp.',
    },
    error: {
      ar: 'تعذّر إرسال الاستفسار. يرجى المحاولة مرة أخرى أو التواصل عبر واتساب.',
      en: 'We could not send your enquiry. Please try again or reach us on WhatsApp.',
    },
    required: { ar: 'يرجى إدخال الاسم ورقم الهاتف.', en: 'Please enter your name and phone number.' },
    invalidPhone: { ar: 'يرجى إدخال رقم هاتف صحيح.', en: 'Please enter a valid phone number.' },
    waGreeting: { ar: 'مرحباً كيو آر جولد، لدي استفسار:', en: 'Hello QR Gold, I have an enquiry:' },
    waName: { ar: 'الاسم', en: 'Name' },
    waPhone: { ar: 'الهاتف', en: 'Phone' },
    waProduct: { ar: 'المنتج', en: 'Product' },
    waMessage: { ar: 'الرسالة', en: 'Message' },
  },

  trust: {
    fine: { t: { ar: 'ذهب عيار 999.9', en: '999.9 Fine Gold' }, d: { ar: 'نقاء معتمد', en: 'Certified purity' } },
    pamp: { t: { ar: 'سبائك بامب السويسرية', en: 'PAMP Suisse Bars' }, d: { ar: 'علامة موثوقة عالمياً', en: 'Trusted worldwide' } },
    weights: { t: { ar: 'أوزان متعددة', en: 'Multiple Weights' }, d: { ar: 'من 2.5 غرام إلى 1 كيلو', en: 'From 2.5g to 1kg' } },
    local: { t: { ar: 'في قلب الدوحة', en: 'In the Heart of Doha' }, d: { ar: 'قرب سوق واقف', en: 'Near Souq Waqif' } },
  },

  sections: {
    productsEyebrow: { ar: 'مجموعتنا', en: 'Our Collection' },
    productsTitle: { ar: 'منتجات الذهب الاستثماري', en: 'Investment Gold Products' },
    productsLead: {
      ar: 'سبائك وعملات ذهبية بنقاء 999.9 من أوثق المصافي العالمية، متوفرة بأوزان متعددة لتناسب أهدافك.',
      en: 'Gold bars and coins of 999.9 purity from the world’s most trusted refiners, in weights to suit every goal.',
    },
    whyEyebrow: { ar: 'استثمار للمستقبل', en: 'A Stronger Tomorrow' },
    whyTitle: { ar: 'لماذا الاستثمار في الذهب؟', en: 'Why Invest in Gold?' },
    whyLead: {
      ar: 'صمد الذهب عبر الزمن كمخزن موثوق للقيمة، ويواصل في عالم متغير تقديم الاستقرار والحماية والفرص للأجيال.',
      en: 'Gold has stood the test of time as a trusted store of value. In a changing world it continues to offer stability, protection and opportunity for generations.',
    },
    chooseEyebrow: { ar: 'لماذا كيو آر جولد', en: 'Why QR Gold' },
    chooseTitle: { ar: 'شريكك الموثوق في الذهب', en: 'Your Trusted Gold Partner' },
    stepsEyebrow: { ar: 'خطوات بسيطة', en: 'Simple & Transparent' },
    stepsTitle: { ar: 'كيف تشتري الذهب معنا', en: 'How to Buy Gold With Us' },
    reviewsEyebrow: { ar: 'آراء العملاء', en: 'Testimonials' },
    reviewsTitle: { ar: 'ثقة عملائنا', en: 'Trusted by Our Customers' },
    faqEyebrow: { ar: 'أسئلة شائعة', en: 'FAQ' },
    faqTitle: { ar: 'إجابات على أسئلتك', en: 'Answers to Common Questions' },
    visitEyebrow: { ar: 'زورونا', en: 'Visit Us' },
    visitTitle: { ar: 'موقعنا في الدوحة', en: 'Our Location in Doha' },
    visitLead: {
      ar: 'تفضل بزيارة متجرنا بالقرب من محطة مترو سوق واقف للحصول على استشارة شخصية ومعاينة السبائك.',
      en: 'Visit our store near Souq Waqif Metro Station for personal assistance and to view our bars in person.',
    },
    ctaTitle: { ar: 'هل أنت مستعد للاستثمار في الذهب؟', en: 'Ready to Invest in Gold?' },
    ctaLead: {
      ar: 'أرسل استفسارك الآن واحصل على أحدث الأسعار والتوفر من فريقنا.',
      en: 'Send your enquiry now for the latest prices and availability from our team.',
    },
  },

  contact: {
    phone: { ar: 'الهاتف', en: 'Phone' },
    whatsapp: { ar: 'واتساب', en: 'WhatsApp' },
    email: { ar: 'البريد الإلكتروني', en: 'Email' },
    location: { ar: 'العنوان', en: 'Location' },
    hours: { ar: 'ساعات العمل', en: 'Business Hours' },
    mapTitle: { ar: 'خريطة موقع كيو آر جولد في الدوحة', en: 'Map of QR Gold location in Doha' },
    loadMap: { ar: 'عرض الخريطة', en: 'Show Map' },
  },

  product: {
    purity: { ar: 'النقاء', en: 'Purity' },
    weight: { ar: 'الوزن', en: 'Weight' },
    weights: { ar: 'الأوزان المتوفرة', en: 'Available Weights' },
    brand: { ar: 'العلامة', en: 'Brand' },
    origin: { ar: 'المنشأ', en: 'Origin' },
    form: { ar: 'الشكل', en: 'Form' },
    karat: { ar: 'العيار', en: 'Karat' },
    specs: { ar: 'المواصفات', en: 'Specifications' },
    about: { ar: 'عن المنتج', en: 'About this product' },
    investment: { ar: 'لماذا هذا المنتج للاستثمار', en: 'Why it suits investors' },
    priceNote: {
      ar: 'تتغير أسعار الذهب يومياً وفق السوق العالمية. تواصل معنا للحصول على السعر الحالي.',
      en: 'Gold prices move daily with the global market. Contact us for today’s price.',
    },
    related: { ar: 'منتجات أخرى قد تهمك', en: 'You may also be interested in' },
    priceOnRequest: { ar: 'السعر عند الطلب', en: 'Price on request' },
    optional: { ar: 'حسب التوفر', en: 'Subject to availability' },
  },

  footer: {
    about: {
      ar: 'كيو آر جولد شريكك الموثوق للذهب والمعادن الثمينة في قطر. سبائك بامب السويسرية وسبائك التولة والكيلو والعملات الذهبية.',
      en: 'QR Gold is your trusted partner for gold and precious metals in Qatar — PAMP Suisse bars, TT bars, kilo bars and gold coins.',
    },
    explore: { ar: 'روابط سريعة', en: 'Explore' },
    products: { ar: 'المنتجات', en: 'Products' },
    contact: { ar: 'تواصل معنا', en: 'Get in Touch' },
    privacy: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' },
    terms: { ar: 'الشروط والأحكام', en: 'Terms & Conditions' },
    rights: { ar: 'جميع الحقوق محفوظة.', en: 'All rights reserved.' },
    disclaimer: {
      ar: 'الأسعار متغيرة وفق السوق العالمية ولا تُعرض على الموقع. المحتوى لأغراض معلوماتية ولا يُعد نصيحة استثمارية.',
      en: 'Prices follow the global market and are not shown online. Content is for information only and is not investment advice.',
    },
  },

  notFound: {
    title: { ar: 'الصفحة غير موجودة', en: 'Page Not Found' },
    body: {
      ar: 'عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها.',
      en: 'Sorry, we could not find the page you were looking for.',
    },
    home: { ar: 'العودة إلى الرئيسية', en: 'Back to Home' },
  },
} satisfies Record<string, unknown>;

export type { L };
