import {
  APP_SITE_URL,
  FACEBOOK_URL,
  FARM_ADDRESS,
  FARM_OFFER,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  OG_IMAGE_URL,
  SITE_URL,
  SUPPORT_EMAIL,
  WHATSAPP_DISPLAY,
} from "./site";
import type { T } from "./i18n";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "GavRan Farm",
    alternateName: "गावरान फार्म सातारा",
    description:
      "शुद्ध आणि नैसर्गिक गावरान कुक्कुटपालन मार्गदर्शन, मराठी ई-बुक आणि स्मार्ट फार्म ट्रॅकर ॲप — वाडीकोतावडे, पाटण, सातारा.",
    url: `${SITE_URL}/`,
    image: OG_IMAGE_URL,
    logo: `${SITE_URL}/gavranfarm-logo.jpg`,
    telephone: WHATSAPP_DISPLAY,
    email: SUPPORT_EMAIL,
    hasMap: GOOGLE_MAPS_URL,
    priceRange: `₹${FARM_OFFER.monthly} - ₹${FARM_OFFER.yearly}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "At & Post Wadikotawade, Tal. Patan",
      addressLocality: "Satara",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "State",
      name: "Maharashtra",
    },
    sameAs: [INSTAGRAM_URL, FACEBOOK_URL, APP_SITE_URL],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: WHATSAPP_DISPLAY,
      availableLanguage: ["mr", "hi", "en"],
    },
    subjectOf: {
      "@type": "Article",
      name: FARM_ADDRESS.mr,
    },
  };
}

export function faqPageJsonLd(items: readonly (readonly [T, T])[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([question, answer]) => ({
      "@type": "Question",
      name: question.mr,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer.mr,
      },
    })),
  };
}
