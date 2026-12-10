import type { Lang, T } from "./i18n";

export const WHATSAPP_NUMBER = "919185266472";
export const WHATSAPP_DISPLAY = "+91 9185266472";
export const FARM_ADDRESS = {
  mr: "मु. पो. वाडीकोतावडे, ता. पाटण, जिल्हा सातारा",
  hi: "ग्राम व डाक वाडीकोतावडे, तहसील पाटण, जिला सातारा",
  en: "At & Post Wadikotawade, Tal. Patan, District Satara",
};

export const SUPPORT_EMAIL = 'support@gavranfarm.in';
export const INSTAGRAM_URL = 'https://instagram.com';
// The official page URL has not been supplied; search by the supplied page name.
export const FACEBOOK_URL = 'https://www.facebook.com/search/pages/?q=GavRan%20Farm';
export const EBOOK_SITE_URL = 'https://ebook.gavranfarm.in';
export const EBOOK_PAYMENT_URL = 'https://rzp.io/rzp/gavranfarm-ebook';
export const MONTHLY_PLAN_PAYMENT_URL = 'https://rzp.io/rzp/rhcmLpYi';
export const YEARLY_PLAN_PAYMENT_URL = 'https://rzp.io/rzp/jdTDRnC5';
export const FARM_OFFER = { launchDate: '2027-01-01', monthly: 99, yearly: 799, trialDays: 15, ebook: 99, ebookOriginal: 199, ebookPages: 50, yearlyIncludesEbook: true } as const;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function productInquiryMessage(name: T, lang: Lang): string {
  const productName = name[lang] ?? name.en;
  switch (lang) {
    case "mr":
      return `नमस्कार GavRan Farm, मला "${productName}" बद्दल चौकशी करायची आहे. कृपया या उत्पादनाची किंमत, सविस्तर माहिती आणि सध्याची उपलब्धता कळवाल का? धन्यवाद!`;
    case "hi":
      return `नमस्ते GavRan Farm, मुझे "${productName}" के बारे में पूछताछ करनी है। कृपया इस उत्पाद की कीमत, विस्तृत जानकारी और वर्तमान उपलब्धता बताएं। धन्यवाद!`;
    case "en":
      return `Hello GavRan Farm, I would like to enquire about "${productName}". Could you please share its price, details, and current availability? Thank you!`;
  }
}

export type FreshOrderPack = {
  id: "eggs-6" | "eggs-12" | "eggs-30" | "desi-hen";
  label: T;
  detail: T;
};

export const FRESH_ORDER_PACKS: readonly FreshOrderPack[] = [
  {
    id: "eggs-6",
    label: { mr: "6 अंडी", hi: "6 अंडे", en: "6 Eggs" },
    detail: { mr: "चाचणी पॅक", hi: "ट्रायल पैक", en: "Starter pack" },
  },
  {
    id: "eggs-12",
    label: { mr: "12 अंडी", hi: "12 अंडे", en: "12 Eggs" },
    detail: { mr: "कुटुंब पॅक", hi: "फैमिली पैक", en: "Family pack" },
  },
  {
    id: "eggs-30",
    label: { mr: "30 अंडी", hi: "30 अंडे", en: "30 Eggs" },
    detail: { mr: "संपूर्ण ट्रे", hi: "पूरा ट्रे", en: "Full tray" },
  },
  {
    id: "desi-hen",
    label: { mr: "गावरान कोंबडी", hi: "देशी मुर्गी", en: "Desi Hen" },
    detail: { mr: "मुक्त संचार", hi: "मुक्त पालन", en: "Free-range" },
  },
] as const;

export function freshEggsOrderMessage(packLabel: T, village: string, lang: Lang): string {
  const chosen = packLabel[lang] ?? packLabel.en;
  const place = village.trim();
  switch (lang) {
    case "mr":
      return `नमस्कार GavRan Farm, मला ताज्या गावरान उत्पादनाची ऑर्डर / चौकशी करायची आहे.\n• पॅक: ${chosen}\n• गाव / परिसर: ${place}\nकृपया किंमत, उपलब्धता आणि डिलिव्हरी/पिकअप वेळ कळवा. धन्यवाद!`;
    case "hi":
      return `नमस्ते GavRan Farm, मुझे ताज़ा देशी उत्पाद का ऑर्डर / पूछताछ करनी है।\n• पैक: ${chosen}\n• गाँव / क्षेत्र: ${place}\nकृपया कीमत, उपलब्धता और डिलीवरी/पिकअप का समय बताएं। धन्यवाद!`;
    case "en":
      return `Hello GavRan Farm, I would like to place an order / enquiry.\n• Pack: ${chosen}\n• Village / Area: ${place}\nPlease share price, availability, and delivery/pickup details. Thank you!`;
  }
}
