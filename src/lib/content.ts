import { FARM_ADDRESS, FARM_OFFER } from "./site";
import type { T } from "./i18n";
import hens from "@/assets/images/upcoming_desi_hens_1796891789191.webp";
import eggs from "@/assets/images/upcoming_pure_eggs_1796891788119.webp";
import chicks15 from "@/assets/images/upcoming_chicks_15day_1796891790322.webp";
import heroPhoto from "@/assets/hero-farm-sunrise.jpg";

export const nav: { to: "/" | "/about" | "/products" | "/demo" | "/contact"; label: T }[] = [
  { to: "/", label: { mr: "मुख्यपृष्ठ", en: "Home" } },
  { to: "/about", label: { mr: "आमच्याबद्दल", en: "About Us" } },
  { to: "/products", label: { mr: "उत्पादने", en: "Products" } },
  { to: "/demo", label: { mr: "डेमो डॅशबोर्ड", en: "App Demo" } },
  { to: "/contact", label: { mr: "संपर्क", en: "Contact" } },
];

export const ui = {
  tagline: { mr: "Desi • Fresh • Healthy", en: "Desi • Fresh • Healthy" },
  slogan: { mr: "मातीचा सुगंध, शुद्धतेची हमी!", en: "The scent of the soil, the promise of purity!" },
  farmLogin: { hi: "फार्म लॉगिन", mr: "फार्म लॉगिन", en: "Farm Login" },
  whatsappEnquiry: { mr: "WhatsApp वर चौकशी", en: "Enquire on WhatsApp" },
  comingSoon: { mr: "लवकरच येत आहे", en: "Coming Soon" },
  moreInfo: {
    hi: "WhatsApp पूछताछ",
    mr: "अधिक माहिती / WhatsApp चौकशी",
    en: "More Info / WhatsApp Enquiry",
  },
  viewProducts: { mr: "उत्पादने पहा", en: "View Products" },
  viewDemo: { mr: "डेमो डॅशबोर्ड पहा", en: "View Demo Dashboard" },
  address: FARM_ADDRESS,
  footerSlogan: {
    mr: "निरोगी कोंबड्या... समृद्ध शेतकरी...",
    en: "Healthy Chicken... Happy Life...",
  },
};

export const hero = {
  title: { mr: "शुद्ध आणि नैसर्गिक गावरान कुक्कुटपालन", en: "Pure & Natural Gavran Poultry Farming" },
  subtitle: { mr: "मातीचा सुगंध, शुद्धतेची हमी!", en: "The scent of the soil, the promise of purity!" },
  body: {
    mr: `${FARM_ADDRESS.mr} येथील आमच्या नैसर्गिक फार्मवर लवकरच उपलब्ध होत आहेत अस्सल देशी कोंबड्या, शुद्ध अंडी आणि निरोगी पिल्ले.`,
    en: `Authentic desi chickens, pure eggs and healthy chicks are coming soon from our natural farm at ${FARM_ADDRESS.en}.`,
  },
};

export type Product = { id: string; image: string; name: T; desc: T };

export const products: Product[] = [
  {
    id: "desi-hens",
    image: hens,
    name: { mr: "देशी कोंबड्या", hi: "देशी मुर्गियाँ", en: "Desi Chickens" },
    desc: {
      mr: "पूर्ण वाढ झालेल्या अस्सल देशी कोंबड्या व कोंबडे",
      en: "Fully grown authentic desi hens and roosters",
    },
  },
  {
    id: "desi-eggs",
    image: eggs,
    name: { mr: "शुद्ध देशी अंडी", hi: "शुद्ध देशी अंडे", en: "Pure Desi Eggs" },
    desc: {
      mr: "ताजी व पौष्टिक देशी अंडी - 6 व 12 चा बॉक्स",
      en: "Fresh, nutritious desi eggs - boxes of 6 & 12",
    },
  },
  {
    id: "chicks-1-day",
    image: "/assets/aistudio/IMG-20261210-WA0008_8edf1bef.jpg",
    name: { mr: "1 दिवसाची पिल्ले", hi: "1 दिन के चूज़े", en: "1-Day-Old Chicks" },
    desc: {
      mr: "निरोगी व चांगली पिल्ले - नवीन सुरुवातीसाठी",
      en: "Healthy, quality chicks - for a fresh start",
    },
  },
  {
    id: "chicks-15-day",
    image: chicks15,
    name: { mr: "15 दिवसांची पिल्ले", hi: "15 दिन के चूज़े", en: "15-Day-Old Chicks" },
    desc: {
      mr: "उत्तम वाढीसाठी लसीकरण झालेली पिल्ले",
      en: "Vaccinated chicks for better growth",
    },
  },
  {
    id: "chicks-1-month",
    image: "/assets/aistudio/IMG-20261210-WA0013_395d08dc.jpg",
    name: { mr: "1 महिन्याची पिल्ले", hi: "1 महीने के चूज़े", en: "1-Month-Old Chicks" },
    desc: {
      mr: "शेतासाठी व मुक्त संचारासाठी तयार पिल्ले",
      en: "Chicks ready for the farm and free-range life",
    },
  },
];

export const features: { icon: "leaf" | "shield" | "sun" | "heart"; title: T; desc: T }[] = [
  {
    icon: "leaf",
    title: { mr: "100% देशी आणि नैसर्गिक", en: "100% Desi & Natural" },
    desc: { mr: "अस्सल गावरान जाती, नैसर्गिक खाद्य.", en: "Authentic native breeds, natural feed." },
  },
  {
    icon: "shield",
    title: { mr: "रोगप्रतिकारक आणि निरोगी", en: "Strong Immunity & Healthy" },
    desc: { mr: "योग्य लसीकरण आणि काळजीपूर्वक संगोपन.", en: "Proper vaccination and careful rearing." },
  },
  {
    icon: "sun",
    title: { mr: "मुक्त संचारात वाढलेले", en: "Free Range Raised" },
    desc: { mr: "मोकळ्या शेतात, सूर्यप्रकाशात वाढ.", en: "Raised in open fields, under the sun." },
  },
  {
    icon: "heart",
    title: { mr: "ग्राहक समाधान आमची प्राथमिकता", en: "Customer Satisfaction First" },
    desc: { mr: "प्रामाणिक सेवा आणि थेट संपर्क.", en: "Honest service and direct contact." },
  },
];

export const about = {
  title: { mr: "मातीशी नातं. तंत्रज्ञानाची साथ.", en: "Rooted in the soil. Backed by technology." },
  intro: {
    mr: `${FARM_ADDRESS.mr} येथील आपल्या मातीशी जोडलेले राहून ग्राहकांना 100% शुद्ध, केमिकल-मुक्त व पौष्टिक गावरान उत्पादने उपलब्ध करून देण्याच्या ध्यासातून 'GavRan Farm' ची उभारणी केली आहे. पारंपरिक गावरान कुक्कुटपालनाला आधुनिक तंत्रज्ञानाची (GavRan Farm App) जोड देऊन स्वच्छ आणि निरोगी वातावरणात संगोपन करणे, हेच आमचे वैशिष्ट्य आहे.`,
    en: `GavRan Farm was built at ${FARM_ADDRESS.en}, staying connected to our soil, with one passion: to bring customers 100% pure, chemical-free and nutritious gavran (desi) products. What sets us apart is raising our birds in a clean, healthy environment by pairing traditional gavran poultry farming with modern technology (the GavRan Farm App).`,
  },
  purpose: {
    mr: `${FARM_ADDRESS.mr} येथील मुळाशी आणि गावरान कुक्कुटपालनाच्या आवडीशी जोडलेला 'GavRan Farm' हा उपक्रम आहे. ग्राहकांना 100% शुद्ध गावरान उत्पादने आणि शेतकऱ्यांना सोपी डिजिटल साधने उपलब्ध करून देणे हा आमचा उद्देश आहे.`,
    en: `GavRan Farm is rooted in ${FARM_ADDRESS.en}, and in a love for gavran poultry farming. Our purpose is to give customers 100% pure gavran products and give farmers simple digital tools.`,
  },
  founderQuote: {
    mr: "शेतकऱ्यांची मेहनत महत्त्वाची आहे; तंत्रज्ञानाने ती अधिक व्यवस्थित आणि समजायला सोपी व्हावी.",
    en: "A farmer's hard work matters; technology should make it more organised and easier to understand.",
  },
};

export const missionVision: { no: string; title: T; desc: T }[] = [
  {
    no: "01",
    title: { mr: "आमचे ध्येय", en: "Our Mission" },
    desc: {
      mr: "ग्राहकांना शुद्ध, नैसर्गिक गावरान उत्पादने देणे आणि शेतकऱ्यांना मराठीत समजणारी सोपी डिजिटल साधने उपलब्ध करून देणे.",
      en: "To give customers pure, natural gavran products and give farmers simple digital tools they understand in Marathi.",
    },
  },
  {
    no: "02",
    title: { mr: "आमची दूरदृष्टी", en: "Our Vision" },
    desc: {
      mr: "लहान असो वा मोठा फार्म, प्रत्येक शेतकऱ्याला स्वतःच्या नोंदी समजून प्रगती करण्यासाठी एक विश्वासार्ह डिजिटल साथीदार मिळावा.",
      en: "Whether a farm is small or large, every farmer should have a trusted digital companion to understand their own records and grow.",
    },
  },
];

export const approach: { icon: "simple" | "clear" | "trust"; title: T; desc: T }[] = [
  {
    icon: "simple",
    title: { mr: "सोपेपणा", en: "Simplicity" },
    desc: {
      mr: "शेतकऱ्यांच्या भाषेत स्पष्ट व सोपा वापर.",
      en: "Clear, easy use in the farmer's own language.",
    },
  },
  {
    icon: "clear",
    title: { mr: "पारदर्शकता", en: "Transparency" },
    desc: { mr: "शुद्ध दर्जा आणि स्पष्ट माहिती.", en: "Pure quality and clear information." },
  },
  {
    icon: "trust",
    title: { mr: "विश्वास व सुरक्षितता", en: "Trust & Safety" },
    desc: {
      mr: "डेटा आणि व्यवहारांची पूर्ण सुरक्षितता.",
      en: "Complete safety for your data and transactions.",
    },
  },
];

export const gallery: { image: string; caption: T; hd?: boolean }[] = [
  {
    image: "/assets/aistudio/IMG-20261210-WA0006_fca6aea9.jpg",
    caption: {
      mr: "ब्रूडरमधील उबदार वातावरणातील गावरान पिल्ले",
      en: "Desi chicks in our warm, well-lit brooder",
    },
    hd: true,
  },
  {
    image: "/assets/aistudio/IMG-20261210-WA0007_7221f5fa.jpg",
    caption: {
      mr: "काठीवर बसलेली चपळ सोनेरी व काळी पिल्ले",
      en: "Alert golden and black chicks perched on wood",
    },
    hd: true,
  },
  {
    image: "/assets/aistudio/IMG-20261210-WA0017_4b3726b4.jpg",
    caption: {
      mr: "हॅचरीमधील नवजात गावरान पिल्ले व अंडी",
      en: "Newly hatched desi chicks in the hatcher",
    },
    hd: true,
  },
  {
    image: "/assets/aistudio/IMG-20261210-WA0009_6431b42e.jpg",
    caption: {
      mr: "स्वच्छ बेडिंग, खाद्य व पाण्यासह पिल्लांची काळजी",
      en: "Clean litter, starter feed and water care",
    },
    hd: true,
  },
  {
    image: "/assets/aistudio/IMG-20261207-WA0012_0efaf0da.jpg",
    caption: {
      mr: "घरगुती इनक्युबेटरमधील पिल्लांची जोडी (प्रत्यक्ष फोटो)",
      en: "Newly hatched desi chick pair from our incubator",
    },
    hd: true,
  },
  {
    image: "/assets/aistudio/IMG-20261207-WA0016_636248e0.jpg",
    caption: { mr: "ताजे उबवलेले निरोगी गावरान पिल्लू", en: "Freshly hatched healthy desi chick" },
    hd: true,
  },
  {
    image: heroPhoto,
    caption: { mr: "पहाटेच्या उन्हात मुक्त संचार", en: "Free roaming in the morning sun" },
  },
];

export const smartApp = {
  title: {
    mr: "शेतकऱ्यांसाठी डिजिटल क्रांती — GavRan Farm स्मार्ट अ‍ॅप",
    en: "A Digital Revolution for Farmers — GavRan Farm Smart App",
  },
  body: {
    mr: "आपल्या फार्मच्या सर्व नोंदी एका ठिकाणी — मराठीत, सोप्या पद्धतीने.",
    en: "All your farm records in one place — simple, and in Marathi.",
  },
  features: [
    {
      icon: "batch",
      title: { mr: "बॅच व्यवस्थापन", en: "Batch Management" },
      desc: { mr: "प्रत्येक बॅचची वाढ व नोंदी.", en: "Growth and records for every batch." },
    },
    {
      icon: "ledger",
      title: { mr: "अंडी व खाद्य हिशोब", en: "Egg & Feed Accounts" },
      desc: { mr: "रोजचे उत्पादन व खाद्य खर्च.", en: "Daily production and feed costs." },
    },
    {
      icon: "vaccine",
      title: { mr: "लसीकरण आठवण", en: "Vaccination Reminders" },
      desc: { mr: "वेळेवर लसीकरणाची सूचना.", en: "Timely reminders for every vaccine." },
    },
    {
      icon: "report",
      title: { mr: "नफा-तोटा रिपोर्ट", en: "Profit & Loss Report" },
      desc: { mr: "महिन्याचा स्पष्ट हिशोब.", en: "A clear monthly picture." },
    },
  ] as { icon: "batch" | "ledger" | "vaccine" | "report"; title: T; desc: T }[],
  plansTitle: {
    mr: "मोफत बेसिक प्लॅन कायमस्वरूपी उपलब्ध",
    hi: "मुफ़्त बेसिक प्लान हमेशा उपलब्ध",
    en: "Free basic plan available forever",
  },
  plansBadge: {
    mr: "मोफत बेसिक प्लॅन उपलब्ध",
    hi: "मुफ़्त बेसिक प्लान उपलब्ध",
    en: "Free basic plan available",
  },
  plansBody: {
    mr: `₹${FARM_OFFER.monthly}/महिना किंवा ₹${FARM_OFFER.yearly}/वर्ष — स्पष्ट, परवडणारे प्लॅन्स.`,
    hi: `₹${FARM_OFFER.monthly}/महीना या ₹${FARM_OFFER.yearly}/वर्ष।`,
    en: `₹${FARM_OFFER.monthly}/month or ₹${FARM_OFFER.yearly}/year — transparent, affordable plans.`,
  },
  whatsapp: { mr: "अधिक माहितीसाठी WhatsApp करा", en: "WhatsApp for more info" },
  demo: { mr: "अ‍ॅप डेमो पहा", en: "View App Demo" },
};

export const appPromo = {
  title: { mr: "GavRan Farm स्मार्ट अ‍ॅप", en: "GavRan Farm Smart App" },
  body: {
    mr: "शेतकऱ्यांसाठी अंडी उत्पादन, खाद्य साठा आणि बॅच व्यवस्थापनाचे स्मार्ट अ‍ॅप.",
    en: "A smart app for farmers to manage egg production, feed stock and batches.",
  },
  points: [
    { mr: "रोजचे अंडी उत्पादन", en: "Daily egg production" },
    { mr: "खाद्य साठा व खर्च", en: "Feed stock & costs" },
    { mr: "बॅच व लसीकरण नोंदी", en: "Batch & vaccination records" },
  ] as T[],
};
