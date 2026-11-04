import type { L } from '@/i18n';

/**
 * DRAFT legal copy — a starting point only. The client must review and approve
 * (or replace with their own legal text) before launch. See quotation §15.
 */
export interface LegalDoc {
  title: L;
  description: L;
  updated: string;
  sections: { h: L; p: L }[];
}

export const privacy: LegalDoc = {
  title: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' },
  description: {
    ar: 'كيف تجمع كيو آر جولد بياناتك وتستخدمها وتحميها عند استخدام موقعنا.',
    en: 'How QR Gold collects, uses and protects your information when you use our website.',
  },
  updated: '2026-11-05',
  sections: [
    {
      h: { ar: 'المعلومات التي نجمعها', en: 'Information we collect' },
      p: {
        ar: 'عند إرسال استفسار نجمع فقط المعلومات التي تقدمها: الاسم، رقم الهاتف، البريد الإلكتروني (اختياري)، المنتج الذي تهتم به ورسالتك.',
        en: 'When you send an enquiry we collect only the information you provide: your name, phone number, email (optional), the product you are interested in and your message.',
      },
    },
    {
      h: { ar: 'كيف نستخدم معلوماتك', en: 'How we use your information' },
      p: {
        ar: 'نستخدم معلوماتك فقط للرد على استفسارك وتزويدك بالأسعار والتوفر. لا نبيع بياناتك ولا نشاركها مع أطراف ثالثة لأغراض تسويقية.',
        en: 'We use your information only to reply to your enquiry and provide prices and availability. We do not sell your data or share it with third parties for marketing.',
      },
    },
    {
      h: { ar: 'خدمات الطرف الثالث', en: 'Third-party services' },
      p: {
        ar: 'يتم إرسال نماذج الاستفسار عبر خدمة نماذج آمنة إلى بريدنا الإلكتروني، وقد تنتقل إلى واتساب إذا اخترت ذلك. تعرض الخريطة من خرائط Google وتخضع لسياسة خصوصية Google.',
        en: 'Enquiry forms are delivered to our inbox through a secure form service, and you may choose to continue on WhatsApp. The map is provided by Google Maps and is subject to Google’s privacy policy.',
      },
    },
    {
      h: { ar: 'الاحتفاظ بالبيانات', en: 'Data retention' },
      p: {
        ar: 'نحتفظ بمعلومات الاستفسار طالما كان ذلك ضرورياً لخدمتك أو وفق ما يتطلبه القانون.',
        en: 'We keep enquiry information only as long as needed to serve you or as required by law.',
      },
    },
    {
      h: { ar: 'تواصل معنا', en: 'Contact us' },
      p: {
        ar: 'لأي استفسار حول خصوصيتك أو لطلب حذف بياناتك، راسلنا على qrgoldqatar@gmail.com.',
        en: 'For any privacy question or to request deletion of your data, email us at qrgoldqatar@gmail.com.',
      },
    },
  ],
};

export const terms: LegalDoc = {
  title: { ar: 'الشروط والأحكام', en: 'Terms & Conditions' },
  description: {
    ar: 'شروط استخدام موقع كيو آر جولد.',
    en: 'Terms governing the use of the QR Gold website.',
  },
  updated: '2026-11-05',
  sections: [
    {
      h: { ar: 'استخدام الموقع', en: 'Use of this website' },
      p: {
        ar: 'يهدف هذا الموقع إلى تقديم معلومات عن منتجات كيو آر جولد وتسهيل الاستفسارات. لا يتم البيع أو الدفع عبر الإنترنت.',
        en: 'This website provides information about QR Gold’s products and makes it easy to send enquiries. No sales or payments take place online.',
      },
    },
    {
      h: { ar: 'الأسعار والتوفر', en: 'Prices and availability' },
      p: {
        ar: 'تتغير أسعار الذهب باستمرار وفق السوق العالمية. أي سعر يقدَّم رداً على استفسار هو سعر إرشادي حتى تأكيد عملية الشراء في المتجر، والمنتجات حسب التوفر.',
        en: 'Gold prices change continuously with the global market. Any price given in reply to an enquiry is indicative until the purchase is confirmed in store, and all products are subject to availability.',
      },
    },
    {
      h: { ar: 'المحتوى المعلوماتي', en: 'Informational content' },
      p: {
        ar: 'المحتوى المتعلق بالاستثمار في الذهب لأغراض معلوماتية عامة فقط ولا يُعد نصيحة مالية أو استثمارية.',
        en: 'Content about gold investment is general information only and does not constitute financial or investment advice.',
      },
    },
    {
      h: { ar: 'العلامات التجارية', en: 'Trademarks' },
      p: {
        ar: 'بامب (PAMP) وأي علامات تجارية أخرى مذكورة هي ملك لأصحابها، وتُستخدم فقط لوصف المنتجات المتوفرة.',
        en: 'PAMP and any other trademarks mentioned belong to their respective owners and are used only to describe the products we offer.',
      },
    },
    {
      h: { ar: 'القانون المعمول به', en: 'Governing law' },
      p: {
        ar: 'تخضع هذه الشروط لقوانين دولة قطر.',
        en: 'These terms are governed by the laws of the State of Qatar.',
      },
    },
  ],
};
