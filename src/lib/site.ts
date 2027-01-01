import type { Lang, T } from "./i18n";

export const WHATSAPP_NUMBER = "919185266472";
export const WHATSAPP_DISPLAY = "+91 9185266472";
export const FARM_ADDRESS = {
  mr: "मु. पो. वाडीकोतावडे, ता. पाटण, जिल्हा सातारा",
  hi: "ग्राम व डाक वाडीकोतावडे, तहसील पाटण, जिला सातारा",
  en: "At & Post Wadikotawade, Tal. Patan, District Satara",
};

export const SITE_URL = "https://gavranfarm.in";
export const OG_IMAGE_URL = `${SITE_URL}/og-gavranfarm.jpg`;
export const SUPPORT_EMAIL = "support@gavranfarm.in";
export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Wadikotawade,+Patan,+Satara,+Maharashtra";
export const INSTAGRAM_URL = "https://www.instagram.com/gavranfarm_official/";
export const FACEBOOK_URL = "https://www.facebook.com/share/1GzKDmnXmq/";
export const APP_SITE_URL = "https://app.gavranfarm.in";
export const EBOOK_SITE_URL = "https://ebook.gavranfarm.in";
export const EBOOK_PAYMENT_URL = "https://rzp.io/rzp/MX0J38J";
export const MONTHLY_PLAN_PAYMENT_URL = "https://rzp.io/rzp/zVJKFZk";
export const YEARLY_PLAN_PAYMENT_URL = "https://rzp.io/rzp/BAm70719";
export const FARM_OFFER = {
  monthly: 99,
  yearly: 799,
  ebook: 99,
  ebookOriginal: 199,
  ebookChapters: 50,
  ebookPages: 150,
  yearlyIncludesEbook: true,
} as const;

export type PaymentPlanId = "ebook" | "monthly" | "yearly";

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length >= 12 && digits.startsWith("91")) {
    return digits.slice(2, 12);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1, 11);
  }
  return digits.slice(0, 10);
}

export function isValidIndianMobile(raw: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizeIndianMobile(raw));
}

export function getPlanPaymentBaseUrl(plan: PaymentPlanId): string {
  switch (plan) {
    case "ebook":
      return EBOOK_PAYMENT_URL;
    case "monthly":
      return MONTHLY_PLAN_PAYMENT_URL;
    case "yearly":
      return YEARLY_PLAN_PAYMENT_URL;
  }
}

export function getPlanRedirectBaseUrl(plan: PaymentPlanId): string {
  return plan === "ebook" ? EBOOK_SITE_URL : APP_SITE_URL;
}

export function buildRazorpayPaymentUrl(plan: PaymentPlanId, mobile: string): string {
  const clean = normalizeIndianMobile(mobile);
  const base = getPlanPaymentBaseUrl(plan);
  if (!isValidIndianMobile(clean)) return base;
  const url = new URL(base);
  url.searchParams.set("phone", clean);
  return url.toString();
}

export function getPlanRedirectUrl(plan: PaymentPlanId, mobile: string): string {
  const clean = normalizeIndianMobile(mobile);
  const url = new URL(getPlanRedirectBaseUrl(plan));
  if (isValidIndianMobile(clean)) {
    url.searchParams.set("phone", clean);
    url.searchParams.set("plan", plan);
  }
  return url.toString();
}

export type PurchaseLookupTarget = "ebook" | "pro";

export function buildPurchaseAccessUrl(target: PurchaseLookupTarget, mobile: string): string {
  const clean = normalizeIndianMobile(mobile);
  const base = target === "ebook" ? EBOOK_SITE_URL : APP_SITE_URL;
  const url = new URL(base);
  if (isValidIndianMobile(clean)) {
    url.searchParams.set("phone", clean);
  }
  return url.toString();
}

export function whatsappPurchaseHelpMessage(
  lang: Lang,
  target: PurchaseLookupTarget,
  mobile: string,
): string {
  const clean = normalizeIndianMobile(mobile);
  const phoneText = isValidIndianMobile(clean) ? `+91 ${clean}` : "";
  const itemMr = target === "ebook" ? "मराठी ई-बुक" : "स्मार्ट ट्रॅकर PRO प्लॅन";
  const itemHi = target === "ebook" ? "मराठी ई-बुक" : "स्मार्ट ट्रैकर PRO प्लान";
  const itemEn = target === "ebook" ? "Marathi E-Book" : "Smart Tracker PRO plan";

  switch (lang) {
    case "mr":
      return phoneText
        ? `नमस्कार GavRan Farm, मला माझ्या ${itemMr} खरेदीबद्दल मदत हवी आहे. माझा मोबाईल नंबर: ${phoneText}. कृपया तपासून अ‍ॅक्सेस द्यावा.`
        : `नमस्कार GavRan Farm, मला माझ्या ${itemMr} खरेदीबद्दल मदत हवी आहे. कृपया तपासून अ‍ॅक्सेस द्यावा.`;
    case "hi":
      return phoneText
        ? `नमस्ते GavRan Farm, मुझे मेरी ${itemHi} खरीद के बारे में मदद चाहिए। मेरा मोबाइल नंबर: ${phoneText}। कृपया जाँचकर एक्सेस दें।`
        : `नमस्ते GavRan Farm, मुझे मेरी ${itemHi} खरीद के बारे में मदद चाहिए। कृपया जाँचकर एक्सेस दें।`;
    case "en":
      return phoneText
        ? `Hello GavRan Farm, I need help accessing my ${itemEn} purchase. My mobile number is ${phoneText}. Please verify and help.`
        : `Hello GavRan Farm, I need help accessing my ${itemEn} purchase. Please verify and help.`;
  }
}

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function whatsappSupportMessage(lang: Lang, topic: "general" | "pro" = "general"): string {
  if (topic === "pro") {
    switch (lang) {
      case "mr":
        return "नमस्कार GavRan Farm, मला स्मार्ट ट्रॅकर PRO प्लॅनबद्दल मदत हवी आहे.";
      case "hi":
        return "नमस्ते GavRan Farm, मुझे स्मार्ट ट्रैकर PRO प्लान के बारे में मदद चाहिए।";
      case "en":
        return "Hello GavRan Farm, I need help with the Smart Tracker PRO plan.";
    }
  }
  switch (lang) {
    case "mr":
      return "नमस्कार GavRan Farm, मला गावरान कुक्कुटपालन मार्गदर्शन / स्मार्ट ट्रॅकर ॲपबद्दल माहिती हवी आहे.";
    case "hi":
      return "नमस्ते GavRan Farm, मुझे देशी कुक्कुटपालन मार्गदर्शन / स्मार्ट ट्रैकर ऐप की जानकारी चाहिए।";
    case "en":
      return "Hello GavRan Farm, I would like information about your poultry guidance / Smart Tracker app.";
  }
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

export type ChickPreBookingPayload = {
  fullName: string;
  mobile: string;
  breedLabel: string;
  ageLabel: string;
  quantity: number;
  location: string;
};

export function chicksPreBookingMessage(booking: ChickPreBookingPayload): string {
  return [
    "नमस्कार GavRan Farm! मला पिल्लांची प्री-बुकिंग नोंदणी करायची आहे.",
    "",
    `👤 शेतकऱ्याचे नाव: ${booking.fullName}`,
    `📱 मोबाईल नंबर: +91 ${booking.mobile}`,
    `🐣 पिल्लांची जात: ${booking.breedLabel}`,
    `📅 पिल्लांचे वय: ${booking.ageLabel}`,
    `🔢 पिल्लांची संख्या: ${booking.quantity} पिल्ले`,
    `📍 गाव / तालुका / जिल्हा: ${booking.location}`,
    "",
    "कृपया पुढील बॅच उपलब्धता व दर कळवावेत. धन्यवाद!",
  ].join("\n");
}

export type IncubatorOrderPayload = {
  fullName: string;
  mobile: string;
  modelLabel: string;
  quantity: number;
  location: string;
};

export function incubatorOrderMessage(order: IncubatorOrderPayload): string {
  return [
    "नमस्कार GavRan Farm! मला थर्माकोल अंडी उबवणी यंत्र (Thermocol Egg Incubator) ऑर्डर / चौकशी करायची आहे.",
    "",
    `👤 ग्राहकाचे नाव: ${order.fullName}`,
    `📱 मोबाईल नंबर: +91 ${order.mobile}`,
    `📦 इंक्युबेटर मॉडेल: ${order.modelLabel}`,
    `🔢 नग संख्या: ${order.quantity} नग`,
    `📍 गाव / तालुका / जिल्हा: ${order.location}`,
    "",
    "कृपया किंमत, डिलिव्हरी आणि उपलब्धता कळवावी. धन्यवाद!",
  ].join("\n");
}
