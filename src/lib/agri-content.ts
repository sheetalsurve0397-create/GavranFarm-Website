import { FARM_OFFER, OG_IMAGE_URL, SITE_URL } from "./site";
import type { T } from "./i18n";
export const text = (mr: string, hi: string, en: string): T => ({ mr, hi, en });
export const agriNav = [
  { to: "/tracker", label: text("स्मार्ट ट्रॅकर", "स्मार्ट ट्रैकर", "Smart Tracker") },
  { to: "/demo", label: text("इंटरॲक्टिव्ह डेमो", "इंटरैक्टिव डेमो", "Interactive Demo") },
  { to: "/guide", label: text("पोल्ट्री मार्गदर्शिका", "पोल्ट्री मार्गदर्शिका", "Poultry Guide") },
  { to: "/lab", label: text("फार्म लॅब (प्रवास)", "फार्म लैब (यात्रा)", "Farm Lab") },
  { to: "/products", label: text("आगामी उत्पादने", "आगामी उत्पाद", "Upcoming Products") },
  { to: "/faq", label: text("सामान्य प्रश्न", "सामान्य प्रश्न", "FAQs") },
] as const;
export const featureItems = [
  [
    text("बॅच व पक्षी व्यवस्थापन", "बैच और पक्षी प्रबंधन", "Batch & bird management"),
    text(
      "प्रत्येक बॅचचे वय, संख्या आणि वाढ — एकत्र नोंदवा.",
      "हर बैच की उम्र, संख्या और वृद्धि एक जगह दर्ज करें।",
      "Keep age, bird counts and growth together for every batch.",
    ),
  ],
  [
    text("अंडी व इनक्युबेटर नोंद", "अंडे और इनक्यूबेटर रिकॉर्ड", "Eggs & incubation records"),
    text(
      "रोजचे उत्पादन आणि उबवणीचा प्रवास समजून घ्या.",
      "रोज का उत्पादन और अंडों की हैचिंग यात्रा समझें।",
      "Understand daily production and every stage of hatching.",
    ),
  ],
  [
    text("खाद्य साठा", "फ़ीड स्टॉक", "Feed inventory"),
    text(
      "आवक, वापर आणि शिल्लक kg मध्ये स्पष्ट ठेवा.",
      "आवक, खपत और बचा स्टॉक kg में देखें।",
      "Track purchases, consumption and remaining stock in kg.",
    ),
  ],
  [
    text("विक्री आणि खर्च", "बिक्री और खर्च", "Sales & expenses"),
    text(
      "अंडी, पक्षी विक्री आणि रोजच्या खर्चाचा हिशोब.",
      "अंडे, पक्षी बिक्री और रोज के खर्च का हिसाब।",
      "Record egg and bird sales alongside daily expenses.",
    ),
  ],
  [
    text("लसीकरण आठवणी", "टीकाकरण अनुस्मारक", "Vaccination reminders"),
    text(
      "पशुवैद्याच्या सल्ल्यानुसार बॅचनिहाय आठवणी.",
      "पशुचिकित्सक की सलाह के अनुसार बैचवार अनुस्मारक।",
      "Batch reminders based on your veterinarian’s schedule.",
    ),
  ],
  [
    text("स्मार्ट डॅशबोर्ड", "स्मार्ट डैशबोर्ड", "Smart dashboard"),
    text(
      "उत्पादन, साठा आणि हिशोब — एका नजरेत.",
      "उत्पादन, स्टॉक और हिसाब एक नज़र में।",
      "Production, inventory and accounts at a glance.",
    ),
  ],
] as const;
export const demoSteps = [
  text("नवीन बॅच नोंद", "नया बैच दर्ज करें", "Register a batch"),
  text("इनक्युबेटर व अंडी नोंद", "इनक्यूबेटर और अंडे", "Incubator & eggs"),
  text("रोजचे खाद्य", "रोज का फ़ीड", "Daily feed"),
  text("लसीकरण अलर्ट", "टीकाकरण अलर्ट", "Vaccination alert"),
  text("विक्री व खर्च", "बिक्री और खर्च", "Sales & expenses"),
  text("नफा-तोटा रिपोर्ट", "लाभ-हानि रिपोर्ट", "Profit & loss report"),
];
export const faqs = [
  [
    text(
      "डेमोसाठी लॉगिन आवश्यक आहे का?",
      "क्या डेमो के लिए लॉगिन ज़रूरी है?",
      "Do I need to log in for the demo?",
    ),
    text(
      "नाही. सहा टप्प्यांचा डेमो मोफत आणि सार्वजनिक आहे. त्यातील नोंदी फक्त नमुना आहेत; तुमच्या खऱ्या फार्ममध्ये जतन होत नाहीत.",
      "नहीं। छह चरणों का डेमो मुफ़्त है। उसके रिकॉर्ड नमूने हैं और आपके असली फार्म में सहेजे नहीं जाते।",
      "No. The six-step demo is free and public. Its sample records are not saved to your real farm.",
    ),
  ],
  [
    text("ॲप कोणत्या भाषेत आहे?", "ऐप किन भाषाओं में है?", "Which languages are available?"),
    text(
      "मराठी ही मूळ भाषा आहे. वरून हिंदी किंवा English निवडता येते.",
      "मराठी डिफ़ॉल्ट भाषा है। ऊपर हिंदी या English चुन सकते हैं।",
      "Marathi is the default. Hindi and English can be selected in the header.",
    ),
  ],
  [
    text("प्लॅन्सची किंमत किती आहे?", "प्लान की कीमत क्या है?", "How much do the plans cost?"),
    text(
      `मोफत बेसिक प्लॅन कायमस्वरूपी उपलब्ध आहे. अमर्यादित सुविधांसाठी PRO प्लॅन्स ₹${FARM_OFFER.monthly}/महिना किंवा ₹${FARM_OFFER.yearly}/वर्ष (₹${FARM_OFFER.ebook} चे ई-बुक मोफत) उपलब्ध आहेत.`,
      `मुफ़्त बेसिक प्लान हमेशा उपलब्ध है। असीमित सुविधाओं के लिए PRO प्लान ₹${FARM_OFFER.monthly}/महीना या ₹${FARM_OFFER.yearly}/वर्ष (₹${FARM_OFFER.ebook} की ई-बुक मुफ़्त) उपलब्ध हैं।`,
      `The free basic plan is available forever. For unlimited features, PRO plans are ₹${FARM_OFFER.monthly}/month or ₹${FARM_OFFER.yearly}/year (includes the ₹${FARM_OFFER.ebook} e-book free).`,
    ),
  ],
  [
    text(
      "फार्म उत्पादने आत्ता खरेदी करता येतील का?",
      "क्या अभी फार्म उत्पाद खरीद सकते हैं?",
      "Can I buy farm products now?",
    ),
    text(
      "होय! सोनाली, कावेरी व प्युअर गावरान पिल्लांची (१ दिवस, १५ दिवस व १ महिना) प्री-बुकिंग (किमान ५० पिल्ले) तसेच थर्माकोल इंक्युबेटर (६० व १२० अंडी क्षमता) यांची ऑर्डर सुरू आहे. देशी कोंबड्या व शुद्ध देशी अंडी लवकरच उपलब्ध होतील. अधिक माहिती व नोंदणीसाठी 'पिल्ली व उत्पादने' पान पहा किंवा थेट WhatsApp वर संपर्क साधा.",
      "हाँ! सोनाली, कावेरी और प्योर गावरान चूज़ों (१ दिन, १५ दिन व १ महीना) की प्री-बुकिंग (न्यूनतम ५० चूज़े) तथा थर्माकोल इनक्यूबेटर (६० व १२० अंडा क्षमता) के ऑर्डर शुरू हैं। देशी मुर्गियाँ और शुद्ध देशी अंडे जल्द उपलब्ध होंगे। अधिक जानकारी और बुकिंग के लिए 'चूज़े व उत्पाद' पेज देखें या सीधे WhatsApp पर संपर्क करें।",
      "Yes! Pre-booking is open for Sonali, Kaveri, and Pure Gavran chicks (1 day, 15 days, and 1 month old; min. 50 chicks), and orders are open for 60 & 120 egg thermocol incubators. Desi chickens and pure desi eggs are coming soon. Visit the Products page or contact us directly on WhatsApp.",
    ),
  ],
  [
    text(
      "मार्गदर्शिका पशुवैद्यकीय सल्ल्याची जागा घेते का?",
      "क्या मार्गदर्शिका पशुचिकित्सक की सलाह का विकल्प है?",
      "Does the guide replace veterinary advice?",
    ),
    text(
      "नाही. ही शैक्षणिक माहिती आहे. लस, औषध, आजार किंवा खाद्य बदलासाठी स्थानिक पशुवैद्याचा सल्ला घ्या. नफ्याची हमी दिली जात नाही.",
      "नहीं। यह शैक्षिक जानकारी है। टीके, दवा, बीमारी या फ़ीड बदलाव के लिए स्थानीय पशुचिकित्सक से सलाह लें। लाभ की गारंटी नहीं है।",
      "No. This is educational information. Consult a local veterinarian about vaccines, medicines, illness or feed changes. Profit is not guaranteed.",
    ),
  ],
] as const;
export const chapters: { title: T; intro: T; points: T[]; task: T }[] = [
  {
    title: text("गावरान कुक्कुटपालन सुरुवात", "देशी पोल्ट्री की शुरुआत", "Starting desi poultry"),
    intro: text(
      "लहान सुरुवात, स्पष्ट उद्दिष्ट आणि स्थानिक बाजाराची माहिती ही चांगल्या नियोजनाची पायरी आहे.",
      "छोटी शुरुआत, स्पष्ट लक्ष्य और स्थानीय बाज़ार की जानकारी से योजना बनाएं।",
      "Start small, define your goal and understand your local market.",
    ),
    points: [
      text(
        "अंडी, मांस की पिल्ले विक्री — उद्दिष्ट ठरवा आणि खर्चाचे बजेट लिहा.",
        "अंडे, मांस या चूज़े बेचने का लक्ष्य और बजट तय करें।",
        "Choose eggs, meat or chick sales and write a realistic budget.",
      ),
      text(
        "हवेशीर, कोरडी, भक्षकांपासून सुरक्षित जागा व स्वच्छ पाणी तयार ठेवा.",
        "हवादार, सूखी, सुरक्षित जगह और साफ़ पानी तैयार रखें।",
        "Prepare dry, ventilated housing, predator protection and clean water.",
      ),
      text(
        "विश्वसनीय स्रोताकडून निरोगी पक्षी घ्या; नवीन पक्षी वेगळे ठेवण्याबाबत पशुवैद्याचा सल्ला घ्या.",
        "विश्वसनीय स्रोत से स्वस्थ पक्षी लें; नए पक्षियों को अलग रखने पर सलाह लें।",
        "Source healthy birds; ask a veterinarian about quarantining newcomers.",
      ),
    ],
    task: text(
      "पहिल्या बॅचचे नाव, तारीख, पक्षी संख्या व खरेदी खर्च नोंदवा.",
      "पहले बैच का नाम, तारीख, संख्या और खरीद खर्च दर्ज करें।",
      "Record the first batch name, date, bird count and purchase cost.",
    ),
  },
  {
    title: text(
      "घरगुती व व्यावसायिक इनक्युबेटर तंत्र",
      "घरेलू और व्यावसायिक इनक्यूबेटर",
      "Home & commercial incubation",
    ),
    intro: text(
      "तापमान, आर्द्रता, वायुवीजन आणि अंडी फिरवणे सातत्याने नियंत्रित असणे आवश्यक आहे.",
      "तापमान, नमी, वेंटिलेशन और अंडे घुमाने में स्थिरता ज़रूरी है।",
      "Stable temperature, humidity, ventilation and turning are essential.",
    ),
    points: [
      text(
        "घरगुती यंत्रात प्रमाणित थर्मामीटर, सुरक्षित वायरिंग आणि वीज खंडित झाल्यास पर्याय ठेवा.",
        "घरेलू मशीन में सही थर्मामीटर, सुरक्षित वायरिंग और बिजली बैकअप रखें।",
        "Use a calibrated thermometer, safe wiring and a power backup for homemade units.",
      ),
      text(
        "कोंबडीची अंडी साधारण 21 दिवसात उबतात. यंत्रनिर्मात्याच्या सूचनांनुसार सेटिंग आणि शेवटच्या दिवसांत फिरवणे थांबवा.",
        "मुर्गी के अंडे लगभग 21 दिनों में फूटते हैं। निर्माता के अनुसार सेटिंग और अंतिम दिनों में टर्निंग बंद करें।",
        "Chicken eggs usually hatch around day 21. Follow the manufacturer’s settings and final-stage turning instructions.",
      ),
      text(
        "फलित अंडी, फुटलेली अंडी आणि निरोगी पिल्ले स्वतंत्र मोजा; यशाचे प्रमाण कोणत्या आधारावर आहे ते स्पष्ट करा.",
        "उपजाऊ अंडे, हैचिंग और स्वस्थ चूज़े अलग गिनें; सफलता का आधार स्पष्ट रखें।",
        "Count fertile eggs, hatchlings and healthy chicks separately; state the denominator of any success rate.",
      ),
    ],
    task: text(
      "सेट केलेली अंडी, सुरुवात तारीख आणि अपेक्षित हॅचिंग तारीख नोंदवा.",
      "सेट अंडे, शुरुआत और अपेक्षित हैचिंग तारीख दर्ज करें।",
      "Record eggs set, start date and expected hatch date.",
    ),
  },
  {
    title: text("पिल्लांचे ब्रूडिंग व काळजी", "चूज़ों की ब्रूडिंग और देखभाल", "Brooding & chick care"),
    intro: text(
      "पहिल्या आठवड्यांतील उब, पाणी आणि स्वच्छता पिल्लांच्या वाढीस महत्त्वाची आहे.",
      "पहले हफ़्तों में गर्मी, पानी और सफ़ाई ज़रूरी हैं।",
      "Warmth, water and hygiene matter most in the first weeks.",
    ),
    points: [
      text(
        "पिल्ले येण्यापूर्वी ब्रूडर उबदार करा; उष्णतेपासून दूर जाण्यास जागा ठेवा.",
        "चूज़ों से पहले ब्रूडर गर्म करें; गर्मी से दूर जाने की जगह रखें।",
        "Warm the brooder before arrival and allow chicks to move away from heat.",
      ),
      text(
        "पिल्ले एकत्र गर्दी करणे किंवा धाप लागणे पाहून उष्णता तपासा; वय व जातीप्रमाणे सल्ला घ्या.",
        "भीड़ लगाने या हांफने पर तापमान जांचें; उम्र और नस्ल के अनुसार सलाह लें।",
        "Huddling or panting can indicate temperature problems; adjust for age and breed with advice.",
      ),
      text(
        "कोरडे लिटर, सहज मिळणारे पाणी व योग्य स्टार्टर खाद्य द्या; रोज मृत्यू आणि वजनाची नोंद ठेवा.",
        "सूखा लिटर, पानी और सही स्टार्टर फ़ीड दें; मृत्यु और वजन दर्ज करें।",
        "Keep litter dry, provide accessible water and suitable starter feed; record losses and weights.",
      ),
    ],
    task: text(
      "बॅचच्या रोजच्या आरोग्य निरीक्षणात पाणी, खाद्य व मृत्यू नोंदवा.",
      "रोज के स्वास्थ्य रिकॉर्ड में पानी, फ़ीड और मृत्यु लिखें।",
      "Record water, feed and losses in daily batch observations.",
    ),
  },
  {
    title: text("लसीकरण वेळापत्रक", "टीकाकरण कार्यक्रम", "Vaccination planning"),
    intro: text(
      "एकच वेळापत्रक सर्व फार्मसाठी योग्य नसते. स्थानिक रोगस्थिती आणि पशुवैद्याचा सल्ला महत्त्वाचा आहे.",
      "एक कार्यक्रम हर फार्म के लिए सही नहीं होता। स्थानीय रोग और चिकित्सक की सलाह देखें।",
      "There is no universal schedule; local disease risks and veterinary advice matter.",
    ),
    points: [
      text(
        "रानीखेत/न्यूकॅसल, गंबोरो व फाऊल पॉक्ससाठी गरज आणि वेळ पशुवैद्याकडून ठरवा.",
        "रानीखेत, गंबोरो और फाउल पॉक्स का समय चिकित्सक से तय करें।",
        "Ask your veterinarian about Newcastle, infectious bursal disease and fowl pox vaccination.",
      ),
      text(
        "कोल्ड चेन, मात्रा व देण्याची पद्धत उत्पादन लेबल आणि तज्ज्ञांच्या सूचनेनुसार ठेवा.",
        "कोल्ड चेन, मात्रा और विधि लेबल और विशेषज्ञ के अनुसार रखें।",
        "Follow the product label and professional advice for storage, dose and administration.",
      ),
      text(
        "लसीचे नाव, बॅच, तारीख, लॉट नंबर आणि पुढची आठवण नोंदवा.",
        "टीके का नाम, बैच, तारीख, लॉट और अगला अनुस्मारक दर्ज करें।",
        "Record vaccine name, bird batch, date, lot number and next reminder.",
      ),
    ],
    task: text(
      "पशुवैद्याने दिलेली पुढची लसीकरण तारीख अ‍ॅपमध्ये जोडा.",
      "चिकित्सक की दी हुई अगली तारीख ऐप में जोड़ें।",
      "Add the next veterinarian-approved vaccination date.",
    ),
  },
  {
    title: text("नैसर्गिक व संतुलित खाद्य", "प्राकृतिक और संतुलित फ़ीड", "Natural & balanced feed"),
    intro: text(
      "मुक्त संचार उपयोगी आहे, पण तो संतुलित आहाराचा पर्याय नाही.",
      "खुला घूमना उपयोगी है, पर संतुलित आहार का विकल्प नहीं।",
      "Free ranging complements, but does not replace, a balanced diet.",
    ),
    points: [
      text(
        "वयानुसार स्टार्टर, ग्रोवर किंवा लेयर खाद्य निवडा; प्रथिने व खनिजांची गरज तज्ज्ञाकडून तपासा.",
        "उम्र के अनुसार स्टार्टर, ग्रोवर या लेयर फ़ीड और पोषण जांचें।",
        "Choose age-appropriate starter, grower or layer feed and check nutritional needs with a specialist.",
      ),
      text(
        "बुरशीचे, ओले किंवा कुजलेले खाद्य टाळा; कोरड्या जागेत तारीखनिहाय साठा ठेवा.",
        "फफूंद लगा या गीला फ़ीड न दें; सूखी जगह तारीखवार स्टॉक रखें।",
        "Reject mouldy or spoiled feed; store it dry and use oldest suitable stock first.",
      ),
      text(
        "खाद्य बदल हळूहळू करा; रोजचा वापर kg आणि खर्च स्वतंत्र लिहा.",
        "फ़ीड धीरे बदलें; दैनिक खपत kg और लागत अलग लिखें।",
        "Change diets gradually; record consumption in kg and costs separately.",
      ),
    ],
    task: text(
      "खाद्य आवक आणि आजचा वापर नोंदवून शिल्लक तपासा.",
      "आवक और आज की खपत दर्ज कर शेष जांचें।",
      "Enter purchases and today’s consumption to check remaining stock.",
    ),
  },
  {
    title: text("बॅच व्यवस्थापन", "बैच प्रबंधन", "Batch management"),
    intro: text(
      "प्रत्येक बॅचला स्वतंत्र ओळख दिल्याने वाढ आणि खर्च तुलना करता येतो.",
      "हर बैच की अलग पहचान से वृद्धि और खर्च की तुलना होती है।",
      "Separate batch identities make growth and costs comparable.",
    ),
    points: [
      text(
        "जन्म/खरेदी तारीख, स्रोत, जात व सुरुवातीची संख्या नोंदवा.",
        "जन्म या खरीद तारीख, स्रोत, नस्ल और शुरुआती संख्या लिखें।",
        "Record hatch or purchase date, source, breed and initial count.",
      ),
      text(
        "विक्री, मृत्यू किंवा दुसऱ्या बॅचमध्ये हस्तांतरण करताना संख्या अद्ययावत करा.",
        "बिक्री, मृत्यु या स्थानांतरण पर संख्या अपडेट करें।",
        "Update counts for sales, losses and transfers.",
      ),
      text(
        "वेगवेगळ्या वयाचे पक्षी शक्यतो वेगळे ठेवा; उपकरणे आणि आरोग्य नोंदी स्पष्ट ठेवा.",
        "अलग उम्र के पक्षी अलग रखें; उपकरण और स्वास्थ्य रिकॉर्ड स्पष्ट रखें।",
        "Separate ages where possible and maintain clear equipment and health records.",
      ),
    ],
    task: text(
      "प्रत्येक बदलाचे कारण आणि पक्षी संख्या बॅचमध्ये लिहा.",
      "हर बदलाव का कारण और संख्या बैच में लिखें।",
      "Record the reason and count for every batch change.",
    ),
  },
  {
    title: text("अंडी उत्पादन नोंद", "अंडा उत्पादन रिकॉर्ड", "Egg production records"),
    intro: text(
      "एकूण अंडी आणि विक्रीयोग्य अंडी वेगळी मोजल्याने वास्तविक उत्पादन कळते.",
      "कुल और बिक्री योग्य अंडे अलग गिनें।",
      "Separate total eggs from saleable eggs to understand actual output.",
    ),
    points: [
      text(
        "रोज एकाच वेळी अंडी मोजा; फुटलेली, खराब व इनक्युबेटरसाठी ठेवलेली अंडी वेगळी लिहा.",
        "रोज समान समय पर गिनें; टूटे, खराब और हैचिंग के अंडे अलग लिखें।",
        "Count consistently; separate broken, rejected and incubation eggs.",
      ),
      text(
        "उत्पादन दरासाठी त्या दिवसातील अंडी देणाऱ्या कोंबड्यांची संख्या वापरा.",
        "उत्पादन दर में उसी दिन की लेयर मुर्गियों की संख्या लें।",
        "Use that day’s laying-hen count when calculating production rate.",
      ),
      text(
        "अचानक घट दिसल्यास पाणी, खाद्य, उष्णता आणि आरोग्य तपासा; गरजेनुसार पशुवैद्याशी संपर्क करा.",
        "अचानक गिरावट पर पानी, फ़ीड, गर्मी और स्वास्थ्य जांचें।",
        "Investigate sudden drops in output, including water, feed, heat and health.",
      ),
    ],
    task: text(
      "आजची एकूण व फुटलेली अंडी नोंदवा; सात दिवसांची तुलना करा.",
      "आज के कुल और टूटे अंडे लिखें; सात दिनों की तुलना करें।",
      "Log total and broken eggs; compare the last seven days.",
    ),
  },
  {
    title: text("रोग प्रतिबंधक उपाय", "रोग की रोकथाम", "Disease prevention"),
    intro: text(
      "जैवसुरक्षा म्हणजे रोगांचा फार्ममध्ये प्रवेश आणि प्रसार कमी करण्याची शिस्त.",
      "जैवसुरक्षा बीमारी का प्रवेश और फैलाव कम करने की व्यवस्था है।",
      "Biosecurity reduces the risk of introducing and spreading disease.",
    ),
    points: [
      text(
        "पाहुणे आणि बाहेरील उपकरणे मर्यादित ठेवा; स्वच्छ पादत्राणे व हातांची स्वच्छता पाळा.",
        "आगंतुक और बाहरी उपकरण सीमित रखें; जूते और हाथ साफ़ रखें।",
        "Limit visitors and outside equipment; keep footwear and hands clean.",
      ),
      text(
        "आजारी पक्षी वेगळा ठेवा; स्वतःहून प्रतिजैविके किंवा औषधे देऊ नका.",
        "बीमार पक्षी अलग रखें; बिना सलाह एंटीबायोटिक या दवा न दें।",
        "Isolate sick birds and avoid unsupervised antibiotics or medicines.",
      ),
      text(
        "अचानक जास्त मृत्यू, श्वासाचा त्रास किंवा मज्जासंस्थेची लक्षणे दिसल्यास त्वरित पशुवैद्याला कळवा.",
        "अचानक मौत, सांस या तंत्रिका लक्षण पर तुरंत चिकित्सक को बताएं।",
        "Contact a veterinarian promptly for sudden losses, breathing difficulty or neurological signs.",
      ),
    ],
    task: text(
      "आरोग्य निरीक्षण आणि पशुवैद्याच्या भेटीची तारीख नोंदवा.",
      "स्वास्थ्य निरीक्षण और चिकित्सक की तारीख लिखें।",
      "Record health observations and veterinary visits.",
    ),
  },
  {
    title: text("हिशोब व नफा-तोटा", "हिसाब और लाभ-हानि", "Accounts & profit or loss"),
    intro: text(
      "उत्पन्नातून सर्व खर्च वजा केल्याशिवाय नफ्याचा अचूक अंदाज येत नाही.",
      "सभी खर्च घटाने के बाद ही लाभ का अंदाज़ा मिलता है।",
      "Profit estimates need all costs, not only feed costs.",
    ),
    points: [
      text(
        "पिल्ले, खाद्य, वीज, मजुरी, वाहतूक व औषधांचा खर्च लिहा.",
        "चूज़े, फ़ीड, बिजली, श्रम, परिवहन और दवा खर्च लिखें।",
        "Record chicks, feed, electricity, labour, transport and veterinary costs.",
      ),
      text(
        "उधारीची विक्री आणि मिळालेले पैसे वेगळे ठेवा; नफा आणि रोख शिल्लक एकसारखे नसतात.",
        "उधार बिक्री और मिले पैसे अलग रखें; लाभ और नकदी अलग हैं।",
        "Separate credit sales from cash received; profit is not the same as cash balance.",
      ),
      text(
        "उपकरणांची झीज, पक्षी नुकसान व न विकलेला साठा विचारात घ्या.",
        "उपकरण घिसावट, पक्षी हानि और बचा स्टॉक भी देखें।",
        "Account for depreciation, bird losses and unsold inventory.",
      ),
    ],
    task: text(
      "महिन्याचे उत्पन्न, खर्च व बाकी रक्कम वेगळी तपासा.",
      "महीने की आय, खर्च और बकाया अलग देखें।",
      "Review monthly revenue, expenses and outstanding dues separately.",
    ),
  },
  {
    title: text("मार्केटिंग व थेट विक्री", "मार्केटिंग और सीधी बिक्री", "Marketing & direct sales"),
    intro: text(
      "विश्वासार्ह माहिती आणि नियमित संवाद दीर्घकालीन ग्राहक निर्माण करतात.",
      "सच्ची जानकारी और नियमित संपर्क ग्राहक बनाते हैं।",
      "Accurate information and consistent communication build customer trust.",
    ),
    points: [
      text(
        "खरी उपलब्धता, आकार, किंमत आणि वितरण अटी स्पष्ट सांगा.",
        "उपलब्धता, आकार, कीमत और डिलीवरी शर्तें साफ़ बताएं।",
        "State actual availability, size, price and delivery terms clearly.",
      ),
      text(
        "पुरावा नसलेले आरोग्य दावे किंवा प्रमाणित नसताना सेंद्रिय असा दावा टाळा.",
        "बिना प्रमाण स्वास्थ्य या ऑर्गेनिक दावे न करें।",
        "Avoid unsupported health claims or unverified organic claims.",
      ),
      text(
        "WhatsApp चौकशी, ऑर्डर आणि पैसे मिळाल्याची नोंद ठेवा; स्थानिक विक्री नियम तपासा.",
        "WhatsApp पूछताछ, ऑर्डर और भुगतान दर्ज करें; स्थानीय नियम देखें।",
        "Keep enquiry, order and payment records and check local food-sale requirements.",
      ),
    ],
    task: text(
      "ग्राहक नाव, विक्री तारीख आणि पेमेंट स्थिती लिहा.",
      "ग्राहक, बिक्री तारीख और भुगतान स्थिति लिखें।",
      "Record customer, sale date and payment status.",
    ),
  },
  {
    title: text("डेटा बॅकअप", "डेटा बैकअप", "Data backup"),
    intro: text(
      "महत्त्वाच्या नोंदींची सुरक्षित प्रत ठेवणे हे व्यवस्थापनाचा भाग आहे.",
      "महत्वपूर्ण रिकॉर्ड की सुरक्षित प्रति रखें।",
      "Keeping a safe copy of essential records is part of good management.",
    ),
    points: [
      text(
        "उपलब्ध असल्यास नोंदी निर्यात करा आणि तारीख असलेली प्रत सुरक्षित ठेवा.",
        "विकल्प होने पर रिकॉर्ड एक्सपोर्ट कर तारीख वाली प्रति रखें।",
        "When export is available, save dated copies in a secure location.",
      ),
      text(
        "तुमचा नोंदणीकृत 10-अंकी मोबाईल नंबर सुरक्षित ठेवा; Single Device Lock मुळे एका वेळी एकाच डिव्हाइसवर खाते चालते.",
        "अपना पंजीकृत 10-अंकों का मोबाइल नंबर सुरक्षित रखें; Single Device Lock से एक समय में एक ही डिवाइस पर खाता चलता है।",
        "Keep your registered 10-digit mobile number private; Single Device Lock keeps your account on one device at a time.",
      ),
      text(
        "नवीन फोन वापरण्यापूर्वी जुने रेकॉर्ड उपलब्ध आहेत का तपासा; डेमो डेटा हा बॅकअप नाही.",
        "नए फोन पर पुराने रिकॉर्ड जांचें; डेमो डेटा बैकअप नहीं है।",
        "Check records before changing devices; demo data is not a backup.",
      ),
    ],
    task: text(
      "आठवड्यातून एकदा महत्त्वाच्या नोंदी तपासा आणि सुरक्षित प्रत ठेवा.",
      "हर हफ़्ते रिकॉर्ड जांचें और सुरक्षित प्रति रखें।",
      "Review essential records weekly and keep a safe copy.",
    ),
  },
  {
    title: text("अ‍ॅप वापरण्याच्या टिप्स", "ऐप इस्तेमाल के सुझाव", "App usage tips"),
    intro: text(
      "कमी वेळात अचूक नोंदी करण्यासाठी रोजची छोटी सवय तयार करा.",
      "कम समय में सही रिकॉर्ड के लिए रोज की आदत बनाएं।",
      "Make accurate record keeping a short daily habit.",
    ),
    points: [
      text(
        "नाव देताना एकच पद्धत वापरा — उदा. तारीख आणि बॅच क्रमांक.",
        "नाम के लिए एक तरीका रखें, जैसे तारीख और बैच नंबर।",
        "Use a consistent naming scheme, such as date plus batch number.",
      ),
      text(
        "kg आणि g गोंधळू नका; जतन करण्यापूर्वी तारीख आणि संख्या तपासा.",
        "kg और g में भ्रम न करें; सेव से पहले तारीख और संख्या जांचें।",
        "Check units, dates and quantities before saving.",
      ),
      text(
        "मोफत डेमोमध्ये आधी प्रयोग करा; खऱ्या फार्मच्या नोंदींसाठी Farm Login वापरा.",
        "पहले मुफ़्त डेमो आज़माएं; असली रिकॉर्ड के लिए Farm Login लें।",
        "Try the free demo first; use Farm Login for real farm records.",
      ),
    ],
    task: text(
      "रोज संध्याकाळी उत्पादन, खाद्य आणि खर्चाचा आढावा घ्या.",
      "हर शाम उत्पादन, फ़ीड और खर्च देखें।",
      "Review production, feed and expenses each evening.",
    ),
  },
  {
    title: text("नेहमीच्या चुका टाळा", "आम गलतियों से बचें", "Avoid common mistakes"),
    intro: text(
      "घाईने विस्तार करण्याऐवजी निरीक्षण आणि नोंदींवर निर्णय घ्या.",
      "जल्द विस्तार करने की जगह निरीक्षण और रिकॉर्ड से निर्णय लें।",
      "Scale from evidence and records rather than rushing.",
    ),
    points: [
      text(
        "घराची क्षमता ओलांडू नका; गर्दीमुळे ताण आणि रोग वाढू शकतात.",
        "क्षमता से ज़्यादा पक्षी न रखें; भीड़ से तनाव और रोग बढ़ते हैं।",
        "Avoid overcrowding; it can increase stress and disease risk.",
      ),
      text(
        "हॅचिंगचे नमुना टक्के हे हमी नाहीत; प्रत्येक बॅचच्या खऱ्या निकालाची तुलना करा.",
        "नमूना हैचिंग दर गारंटी नहीं; हर बैच का असली परिणाम देखें।",
        "Sample hatch percentages are not guarantees; compare real batch outcomes.",
      ),
      text(
        "मृत्यू, फुटलेली अंडी, उधारी आणि लहान खर्च लपवू नका; ते निर्णय बदलतात.",
        "मृत्यु, टूटे अंडे, उधार और छोटे खर्च न छोड़ें।",
        "Do not omit losses, broken eggs, credit sales or small expenses.",
      ),
    ],
    task: text(
      "विस्तारापूर्वी एका पूर्ण बॅचचा खर्च आणि आरोग्य आढावा घ्या.",
      "विस्तार से पहले पूरे बैच की लागत और स्वास्थ्य देखें।",
      "Review one complete batch’s costs and health before expanding.",
    ),
  },
  {
    title: text("फार्म विस्ताराचे नियोजन", "फार्म विस्तार की योजना", "Planning farm expansion"),
    intro: text(
      "पूर्ण बॅचच्या नोंदींवर आधारित क्षमता वाढवा.",
      "पूरे बैच के रिकॉर्ड के आधार पर क्षमता बढ़ाएं।",
      "Use a complete batch of records before increasing capacity.",
    ),
    points: [
      text(
        "जागा, पाणी, खाद्य आणि मनुष्यबळाची क्षमता तपासा.",
        "जगह, पानी, फ़ीड और श्रम की क्षमता जांचें।",
        "Check housing, water, feed and labour capacity.",
      ),
      text(
        "नवीन गुंतवणुकीपूर्वी प्रत्यक्ष खर्च आणि बाजारातील मागणी मोजा.",
        "निवेश से पहले वास्तविक लागत और मांग मापें।",
        "Measure real costs and market demand before investing.",
      ),
    ],
    task: text(
      "पुढील बॅचचे बजेट आणि जोखमी लिहा.",
      "अगले बैच का बजट और जोखिम लिखें।",
      "Write a budget and risk review for the next batch.",
    ),
  },
  {
    title: text(
      "सुरक्षित डिजिटल नोंदी आणि समुदाय",
      "सुरक्षित डिजिटल रिकॉर्ड और समुदाय",
      "Secure records & farming community",
    ),
    intro: text(
      "स्वतःच्या नोंदी सुरक्षित ठेवा आणि अनुभव जबाबदारीने शेअर करा.",
      "अपने रिकॉर्ड सुरक्षित रखें और अनुभव ज़िम्मेदारी से साझा करें।",
      "Protect your records and share experience responsibly.",
    ),
    points: [
      text(
        "Farm Login मधील खऱ्या नोंदी आणि सार्वजनिक डेमो वेगळे आहेत.",
        "Farm Login के वास्तविक रिकॉर्ड और सार्वजनिक डेमो अलग हैं।",
        "Farm Login stores real records separately from the public demo.",
      ),
      text(
        "ग्राहकांची खाजगी माहिती सार्वजनिक पोस्टमध्ये टाकू नका.",
        "ग्राहकों की निजी जानकारी सार्वजनिक पोस्ट में न डालें।",
        "Never post customer private information publicly.",
      ),
      text(
        "मदतीसाठी अधिकृत ईमेल किंवा WhatsApp वापरा.",
        "मदद के लिए आधिकारिक ईमेल या WhatsApp लें।",
        "Use official email or WhatsApp for support.",
      ),
    ],
    task: text(
      "लॉगआउट करून पुन्हा लॉगिन केल्यावर आपल्या नोंदी तपासा.",
      "लॉगआउट और फिर लॉगिन के बाद रिकॉर्ड जांचें।",
      "Sign out, sign back in and check your records.",
    ),
  },
];
export function pageHead(
  title: string,
  description: string,
  path?: string,
  scripts?: { type: string; children: string }[],
) {
  const fullTitle = title.includes("GavRan Farm") ? title : `${title} | GavRan Farm`;
  const canonical = path ? `${SITE_URL}${path}` : undefined;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      ...(canonical ? [{ property: "og:url", content: canonical }] : []),
      { property: "og:image", content: OG_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    ...(canonical ? { links: [{ rel: "canonical", href: canonical }] } : {}),
    ...(scripts && scripts.length > 0 ? { scripts } : {}),
  };
}
