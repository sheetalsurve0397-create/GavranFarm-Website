import { FARM_ADDRESS, FARM_OFFER, WHATSAPP_DISPLAY, SUPPORT_EMAIL } from "./site";
import type { T } from "./i18n";
export type LegalSection = { title: T; body: T; link?: { label: string; url: string } };
export const privacySections: LegalSection[] = [
  {
    title: { mr: "खाजगी फार्म नोंदी", hi: "निजी फार्म रिकॉर्ड", en: "Private farm records" },
    body: {
      mr: "बॅच, अंडी, इनक्युबेटर, खाद्य, विक्री, खर्च, लसीकरण आणि अर्ली अ‍ॅक्सेस नोंदणी सुरक्षित क्लाउड प्रणाली (GavRan Farm Cloud) मध्ये आपल्या खात्याशी सुरक्षित जतन होतात. इतर शेतकरी आपल्या नोंदी वाचू शकत नाहीत. नोंदणीतील नाव, ईमेल, फोन आणि निवडलेला प्लॅन लाँचविषयी संपर्कासाठी वापरतो. हटवण्याच्या विनंतीसाठी अधिकृत सहाय्य ईमेलवर संपर्क करा.",
      en: "Batches, eggs, incubation, feed, sales, expenses, vaccination and early-access registration are stored in secure cloud infrastructure (GavRan Farm Cloud) under your account. Other farmers cannot read your records. Registration name, email, phone and selected plan are used to contact you about the service. Contact the official support email to request deletion.",
    },
  },
  {
    title: { mr: "पेमेंट आणि डेटा सुरक्षा", hi: "भुगतान और डेटा सुरक्षा", en: "Payments and data security" },
    body: {
      mr: "आम्ही ग्राहकांचे नाव, मोबाईल नंबर आणि ईमेल फक्त ई-बुक पाठवण्यासाठी व ऑर्डर डिलिव्हरीसाठी वापरतो. सर्व ऑनलाइन पेमेंट्स सुरक्षित Razorpay पेमेंट गेटवेद्वारे होतात; GavRan Farm कोणतेही कार्ड किंवा बँक तपशील साठवत नाही. ग्राहकांची वैयक्तिक माहिती कोणत्याही त्रयस्थ कंपनीला विकली किंवा शेअर केली जाणार नाही.",
      en: "We use customer names, mobile numbers and email addresses solely to send the e-book and fulfil orders. All online payments are processed via the secure Razorpay payment gateway; GavRan Farm does not store any card or bank details. Customer personal information is never sold or shared with any third-party company.",
    },
  },
  {
    title: { mr: "माहिती आणि संपर्क", hi: "जानकारी और संपर्क", en: "Information and contact" },
    body: {
      mr: `GavRan Farm, ${FARM_ADDRESS.mr}. गोपनीयतेविषयी प्रश्न किंवा माहिती दुरुस्ती/हटवण्याची विनंती WhatsApp ${WHATSAPP_DISPLAY} किंवा ${SUPPORT_EMAIL} वर करा.`,
      en: `GavRan Farm, ${FARM_ADDRESS.en}. For privacy questions or requests to correct or delete your information, contact WhatsApp ${WHATSAPP_DISPLAY} or ${SUPPORT_EMAIL}.`,
    },
  },
  {
    title: { mr: "अभिप्राय आणि खाते", hi: "समीक्षा और खाता", en: "Reviews and accounts" },
    body: {
      mr: "अभिप्रायातील नाव, गाव/शहर, रेटिंग आणि मजकूर सुरक्षित क्लाउड प्रणाली (GavRan Farm Cloud) मध्ये साठवले जातात. मंजुरीपूर्वी ते सार्वजनिक होत नाहीत; मंजुरीनंतर हे सर्व तपशील वेबसाइटवर दिसतात. कृपया खाजगी माहिती लिहू नका. लॉगिनसाठी ईमेल आणि सुरक्षित खाते-माहिती वापरली जाते; लॉगिन सत्र तुमच्या ब्राउझरमध्ये जतन होते. Google लॉगिन निवडल्यास Google आणि सुरक्षित क्लाउड प्रणाली (GavRan Farm Cloud) संबंधित लॉगिन माहिती हाताळतात. अभिप्राय आणि खात्याची माहिती सेवा देण्यासाठी आवश्यक असेपर्यंत किंवा हटवण्याची विनंती हाताळेपर्यंत ठेवली जाते.",
      en: "Review names, village/city, ratings and comments are stored in secure cloud infrastructure (GavRan Farm Cloud). They remain private until approval; after approval all these details appear publicly. Please do not include private information. Sign-in uses your email and secure account information, with your session saved in your browser. If you choose Google sign-in, Google and secure cloud infrastructure (GavRan Farm Cloud) handle the relevant sign-in information. Review and account information is kept as needed to provide the service or until a deletion request is handled.",
    },
  },
  {
    title: { mr: "ब्राउझरमध्ये जतन होणारी माहिती", hi: "ब्राउज़र स्टोरेज", en: "Browser storage" },
    body: {
      mr: "भाषेची निवड आणि लॉगिन सत्र ब्राउझरमध्ये जतन होते. एकूण भेटी मोजण्यासाठी सध्याच्या ब्राउझर सत्रात भेट मोजल्याची खूण session storage मध्ये ठेवतो. हा एकूण भेटींचा आकडा आहे, वेगवेगळ्या व्यक्तींची अचूक संख्या नाही; नवीन सत्र पुन्हा मोजले जाऊ शकते.",
      en: "Your language choice and sign-in session are saved in your browser. The total visitor counter saves a visit-recorded flag in session storage for the current browser session. It counts visits, not an exact number of unique people; a new session may count again.",
    },
  },
  {
    title: { mr: "इतर सेवा", hi: "अन्य सेवाएं", en: "Other services" },
    body: {
      mr: "वेबसाइटच्या कामगिरीसाठी सुरक्षित क्लाउड प्रणाली (GavRan Farm Cloud) आणि कुकीजशिवाय विश्लेषण सेवा वापरल्या जातात. Google Fonts मुळे फॉन्ट मिळवताना तुमचा IP पत्ता आणि विनंतीची माहिती Google कडे जाते. WhatsApp चौकशी निवडल्यावर भरलेला संदेश WhatsApp मध्ये उघडतो; पाठवलेला संदेश, तुमचे नाव/क्रमांक WhatsApp आणि GavRan Farm कडे जातात. या सेवांना त्यांची स्वतःची गोपनीयता धोरणे लागू होतात.",
      en: "Site performance relies on secure cloud infrastructure (GavRan Farm Cloud) and cookie-free analytics. Google Fonts receives your IP address and request information when fonts are fetched. Selecting a WhatsApp enquiry opens the entered message in WhatsApp; when sent, your message and WhatsApp name/number are received by WhatsApp and GavRan Farm. These services have their own privacy policies.",
    },
  },
  {
    title: { mr: "सुरक्षा आणि बदल", hi: "सुरक्षा और बदलाव", en: "Security and changes" },
    body: {
      mr: "माहितीला मर्यादित प्रवेश आणि सुरक्षित क्लाउड प्रणाली (GavRan Farm Cloud) वापरतो; कोणतीही ऑनलाइन सेवा संपूर्ण सुरक्षिततेची हमी देऊ शकत नाही. लागू नियमांनुसार तुमच्या विनंत्या हाताळू. सेवांमध्ये बदल झाल्यास हे धोरण अद्ययावत केले जाईल.",
      en: "We use restricted access and secure cloud infrastructure (GavRan Farm Cloud); no online service can guarantee absolute security. We handle requests according to applicable rules and will update this policy when services change.",
    },
  },
];

export const termsSections: LegalSection[] = [
  {
    title: { mr: "वेबसाइटचा वापर", hi: "वेबसाइट का उपयोग", en: "Using this website" },
    body: {
      mr: "ही वेबसाइट GavRan Farm ची उत्पादने, चौकशी आणि स्मार्ट अ‍ॅपची माहिती देते. वापर करताना अचूक माहिती द्या आणि इतरांच्या हक्कांचा आदर करा. गैरवापर, खोटे अभिप्राय किंवा अनधिकृत प्रवेश मान्य नाही.",
      en: "This website provides GavRan Farm product information, enquiries and smart-app information. Supply accurate information and respect others' rights. Misuse, fake reviews and unauthorised access are not permitted.",
    },
  },
  {
    title: { mr: "उत्पादने आणि चौकशी", hi: "उत्पाद और पूछताछ", en: "Products and enquiries" },
    body: {
      mr: "पिल्ली प्री-बुकिंग (सोनाली, कावेरी, प्युअर गावरान) आणि थर्माकोल अंडी उबवणी यंत्र (६० व १२० अंडी क्षमता) यांची ऑर्डर / चौकशी सुरू आहे; देशी कोंबड्या व शुद्ध देशी अंडी लवकरच उपलब्ध होणार आहेत. WhatsApp चौकशी किंवा प्री-बुकिंग नोंदणी ही आमच्या टीमकडून पुष्टी मिळेपर्यंत अंतिम ऑर्डर मानली जात नाही. किंमत, उपलब्धता व वितरण खरेदीपूर्वी थेट आमच्याकडून निश्चित करा. E-Book खरेदीसाठी बाहेरील Razorpay लिंक उघडते; पेमेंटपूर्वी उत्पादन व रक्कम तपासा. मराठी E-Book (PDF) हे डिजिटल उत्पादन असल्याने पेमेंट पूर्ण होऊन फाईल मिळाल्यानंतर पैसे परत (Refund) दिले जाणार नाहीत. तांत्रिक मदतीसाठी WhatsApp +91 9185266472 वर संपर्क साधा. ई-बुकमधील सर्व मजकूर GavRan Farm च्या मालकीचा असून त्याची PDF फॉरवर्ड करणे, कॉपी करणे किंवा पुनर्विक्री करणे कायदेशीर गुन्हा असेल.",
      hi: "चूज़े प्री-बुकिंग (सोनाली, कावेरी, प्योर गावरान) और थर्माकोल अंडा इनक्यूबेटर (६० व १२० अंडा क्षमता) के ऑर्डर / पूछताछ शुरू हैं; देशी मुर्गियाँ और शुद्ध देशी अंडे जल्द उपलब्ध होंगे। WhatsApp पूछताछ या प्री-बुकिंग पंजीकरण हमारी टीम की पुष्टि तक अंतिम ऑर्डर नहीं माना जाता। कीमत, उपलब्धता व डिलीवरी खरीद से पहले सीधे हमसे निश्चित करें।",
      en: "Chicks pre-booking (Sonali, Kaveri, Pure Gavran) and Thermocol Egg Incubators (60 & 120 egg capacity) are open for booking and enquiry; desi chickens and pure desi eggs are coming soon. A WhatsApp enquiry or pre-booking submission is not a final order until confirmed by our team. Confirm prices, availability, and delivery terms directly with us before buying. E-book purchases open an external Razorpay link; confirm the product and amount before paying. Since the Marathi E-Book (PDF) is a digital product, no refunds will be given once payment is completed and the file has been delivered. For technical support, contact WhatsApp +91 9185266472. All content in the e-book is owned by GavRan Farm; forwarding, copying or reselling the PDF is a legal offence.",
    },
  },
  {
    title: { mr: "स्मार्ट ॲप आणि प्लॅन", hi: "स्मार्ट ऐप और प्लान", en: "Smart app and plans" },
    body: {
      mr: `डेमोतील आकडे नमुना आहेत; ते प्रत्यक्ष फार्मचे आकडे नाहीत. ॲपची माहिती पशुवैद्यकीय किंवा आर्थिक सल्ल्याचा पर्याय नाही. मोफत बेसिक प्लॅन कायमस्वरूपी उपलब्ध आहे; मासिक PRO (₹${FARM_OFFER.monthly}) व वार्षिक PRO (₹${FARM_OFFER.yearly}, ₹${FARM_OFFER.ebook} चे ई-बुक मोफत) यांचे पेमेंट Razorpay द्वारे होते आणि पेमेंट पूर्ण होताच अनलॉक लिंक उघडते. रद्दीकरण व परताव्याबाबत आमचे Refund & Cancellation धोरण लागू होते.`,
      hi: `डेमो के आंकड़े नमूना हैं; ये वास्तविक फार्म रिकॉर्ड नहीं हैं। ऐप की जानकारी पशुचिकित्सकीय या वित्तीय सलाह का विकल्प नहीं है। मुफ़्त बेसिक प्लान हमेशा उपलब्ध है; मासिक PRO (₹${FARM_OFFER.monthly}) व वार्षिक PRO (₹${FARM_OFFER.yearly}, ₹${FARM_OFFER.ebook} की ई-बुक मुफ़्त) का भुगतान Razorpay द्वारा होता है और भुगतान होते ही अनलॉक लिंक खुलता है। रद्दीकरण व रिफंड के लिए हमारी Refund & Cancellation नीति लागू होती है।`,
      en: `Demo figures are samples, not actual farm records. App information is not a substitute for veterinary or financial advice. The free basic plan remains available; Monthly PRO (₹${FARM_OFFER.monthly}) and Annual PRO (₹${FARM_OFFER.yearly}, includes the ₹${FARM_OFFER.ebook} e-book free) are billed via Razorpay and open their unlock link immediately upon payment. Refunds and cancellations follow our Refund & Cancellation Policy.`,
    },
  },
  {
    title: { mr: "अभिप्राय आणि मंजुरी", hi: "समीक्षा और अनुमोदन", en: "Reviews and moderation" },
    body: {
      mr: "अभिप्राय प्रामाणिक आणि सभ्य असावा. नवीन अभिप्राय तपासणीसाठी प्रलंबित राहतो; मंजुरीनंतरच नाव, गाव/शहर, रेटिंग व मजकूर सार्वजनिक होतात. खाजगी, अपमानास्पद, दिशाभूल करणारा किंवा असंबंधित मजकूर मंजूर न करण्याचा किंवा हटवण्याचा अधिकार आम्ही राखतो.",
      en: "Reviews must be genuine and respectful. New submissions remain pending; names, village/city, ratings and comments become public only after approval. We may decline or remove private, abusive, misleading or unrelated content.",
    },
  },
  {
    title: { mr: "खाते आणि जबाबदारी", hi: "खाता और जिम्मेदारी", en: "Accounts and responsibility" },
    body: {
      mr: "लॉगिनची माहिती सुरक्षित ठेवा; व्यवस्थापनाच्या सुविधा फक्त अधिकृत खात्यांना मिळतात. बाहेरील सेवांचा वापर त्यांच्या अटींनुसार होतो. वेबसाइट उपलब्ध व अचूक ठेवण्याचा प्रयत्न करतो, पण अखंड सेवा किंवा सर्व माहितीची अचूकता हमी देता येत नाही. लागू ग्राहक हक्कांवर या अटींचा परिणाम होत नाही.",
      en: "Keep your sign-in details secure; management tools are available only to authorised accounts. External services operate under their own terms. We aim to keep the site available and accurate but cannot guarantee uninterrupted service or perfect accuracy. These terms do not override applicable consumer rights.",
    },
  },
  {
    title: { mr: "संपर्क आणि अद्यतने", hi: "संपर्क और अपडेट", en: "Contact and updates" },
    body: {
      mr: `प्रश्न किंवा तक्रारींसाठी WhatsApp ${WHATSAPP_DISPLAY} वर संपर्क करा. पत्ता: ${FARM_ADDRESS.mr}. सेवा बदलल्यास अटी अद्ययावत करू; व्यवहारापूर्वी लागू अटी तपासा. सर्व व्यवहार व संभाव्य वाद वाडीकोतावडे, ता. पाटण, जि. सातारा (महाराष्ट्र) न्यायक्षेत्राच्या अधीन राहतील.`,
      en: `For questions or complaints, contact WhatsApp ${WHATSAPP_DISPLAY} or ${SUPPORT_EMAIL}. Address: ${FARM_ADDRESS.en}. Terms may be updated as services change; check the applicable terms before a transaction. All transactions and any disputes shall be subject to the jurisdiction of Wadikotawade, Tal. Patan, Dist. Satara (Maharashtra).`,
    },
  },
];

export const refundSections: LegalSection[] = [
  {
    title: {
      mr: "डिजिटल उत्पादने व डिलिव्हरी",
      hi: "डिजिटल उत्पाद व डिलीवरी",
      en: "Digital products & delivery",
    },
    body: {
      mr: `मराठी ई-बुक (PDF, ₹${FARM_OFFER.ebook}) आणि GavRan Farm स्मार्ट ट्रॅकर PRO प्लॅन्स (मासिक ₹${FARM_OFFER.monthly} / वार्षिक ₹${FARM_OFFER.yearly}) ही डिजिटल उत्पादने आहेत. Razorpay वर पेमेंट पूर्ण होताच app.gavranfarm.in किंवा ebook.gavranfarm.in वर तुमचा 10-अंकी मोबाईल नंबर व्हेरिफाय होऊन प्लॅन आपोआप अ‍ॅक्टिव्ह होतो. कोणतीही भौतिक वस्तू कुरिअरने पाठवली जात नाही.`,
      hi: `मराठी ई-बुक (PDF, ₹${FARM_OFFER.ebook}) और GavRan Farm स्मार्ट ट्रैकर PRO प्लान (मासिक ₹${FARM_OFFER.monthly} / वार्षिक ₹${FARM_OFFER.yearly}) डिजिटल उत्पाद हैं। Razorpay पर भुगतान पूरा होते ही app.gavranfarm.in या ebook.gavranfarm.in पर आपका 10-अंकों का मोबाइल नंबर सत्यापित होकर प्लान अपने आप एक्टिव हो जाता है। कोई भौतिक उत्पाद कुरियर से नहीं भेजा जाता।`,
      en: `The Marathi E-Book (PDF, ₹${FARM_OFFER.ebook}) and GavRan Farm Smart Tracker PRO plans (Monthly ₹${FARM_OFFER.monthly} / Annual ₹${FARM_OFFER.yearly}) are digital products. After Razorpay payment completes, your 10-digit mobile number is verified on app.gavranfarm.in or ebook.gavranfarm.in and access activates automatically. No physical item is shipped.`,
    },
  },
  {
    title: {
      mr: "मराठी ई-बुक (₹99 PDF) परतावा धोरण",
      hi: "मराठी ई-बुक (₹99 PDF) रिफंड नीति",
      en: "Marathi E-Book (₹99 PDF) refund policy",
    },
    body: {
      mr: `ई-बुक हे डाउनलोड करण्यायोग्य डिजिटल PDF उत्पादन असल्याने, पेमेंट पूर्ण होऊन ई-बुकची लिंक/फाईल मिळाल्यानंतर पैसे परत (Refund) दिले जात नाहीत. खरेदीपूर्वी ई-बुकचा 1 मोफत नमुना भाग अवश्य तपासा.`,
      hi: `चूंकि ई-बुक डाउनलोड करने योग्य डिजिटल PDF उत्पाद है, इसलिए भुगतान पूरा होकर फ़ाइल/लिंक मिलने के बाद रिफंड नहीं दिया जाता। खरीदने से पहले 1 मुफ़्त नमूना पृष्ठ ज़रूर देखें।`,
      en: `Because the e-book is a downloadable digital PDF, refunds are not issued once payment is complete and the file/link has been delivered. Please review the free preview page before purchasing.`,
    },
  },
  {
    title: {
      mr: "PRO प्लॅन्स (₹99 / ₹799) रद्दीकरण व परतावा",
      hi: "PRO प्लान (₹99 / ₹799) रद्दीकरण व रिफंड",
      en: "PRO Plans (₹99 / ₹799) cancellation & refunds",
    },
    body: {
      mr: `मासिक (₹${FARM_OFFER.monthly}) व वार्षिक (₹${FARM_OFFER.yearly}) PRO प्लॅन्ससाठी अ‍ॅक्सेस त्वरित सुरू होत असल्याने चालू कालावधीसाठी साधारणपणे पैसे परत केले जात नाहीत. तुम्ही पुढील नूतनीकरणापूर्वी कधीही प्लॅन नूतनीकरण थांबवू/रद्द करू शकता (संपूर्ण पेड कालावधीपर्यंत तुमचा अ‍ॅक्सेस सुरू राहतो). वार्षिक प्लॅनसोबत मिळणारे ई-बुक डिजिटल बोनस असल्याने ते मिळाल्यानंतर परतावा लागू होत नाही.`,
      hi: `मासिक (₹${FARM_OFFER.monthly}) और वार्षिक (₹${FARM_OFFER.yearly}) PRO प्लान का एक्सेस तुरंत शुरू हो जाता है, इसलिए चालू अवधि के लिए सामान्यतः रिफंड नहीं होता। आप अगले नवीनीकरण से पहले कभी भी रिन्यूअल रद्द कर सकते हैं (भुगतान की गई अवधि तक एक्सेस चालू रहेगा)। वार्षिक प्लान के साथ मिलने वाली ई-बुक डिजिटल बोनस है।`,
      en: `Since access for Monthly (₹${FARM_OFFER.monthly}) and Annual (₹${FARM_OFFER.yearly}) PRO plans activates immediately, fees for an active billing period are generally non-refundable. You may cancel future renewal before the next billing cycle (access continues until the end of the paid period). The complimentary e-book included with the annual plan is non-refundable once delivered.`,
    },
  },
  {
    title: {
      mr: "दुहेरी पेमेंट किंवा तांत्रिक अडचण",
      hi: "दोहरा भुगतान या तकनीकी समस्या",
      en: "Duplicate payments or technical issues",
    },
    body: {
      mr: `तांत्रिक बिघाडामुळे एकाच ऑर्डरचे पैसे दोनदा कट झाले किंवा पेमेंट पूर्ण होऊनही अनलॉक लिंक उघडली नाही, तर 7 दिवसांच्या आत पेमेंट तपशिलासह WhatsApp ${WHATSAPP_DISPLAY} किंवा ${SUPPORT_EMAIL} वर संदेश पाठवा. पडताळणीनंतर त्वरित अ‍ॅक्सेस दिला जाईल किंवा दुहेरी पेमेंट मूळ पद्धतीने (5–7 कामकाजाचे दिवस) परत केले जाईल.`,
      hi: `यदि तकनीकी समस्या के कारण एक ही ऑर्डर का भुगतान दो बार कट गया हो या भुगतान के बाद भी अनलॉक लिंक न खुला हो, तो 7 दिनों के भीतर भुगतान विवरण सहित WhatsApp ${WHATSAPP_DISPLAY} या ${SUPPORT_EMAIL} पर संदेश भेजें। सत्यापन के बाद तुरंत एक्सेस दिया जाएगा या अतिरिक्त राशि 5–7 कार्यदिवसों में मूल भुगतान माध्यम से वापस की जाएगी।`,
      en: `If a duplicate charge occurs or your unlock link does not open after a completed payment, please message WhatsApp ${WHATSAPP_DISPLAY} or email ${SUPPORT_EMAIL} within 7 days with your payment details. After verification, we will restore access promptly or refund any verified duplicate charge to the original payment method within 5–7 business days.`,
    },
  },
  {
    title: {
      mr: "फार्म उत्पादने, पिल्ली प्री-बुकिंग व चौकशी",
      hi: "फार्म उत्पाद, चूज़े प्री-बुकिंग और पूछताछ",
      en: "Farm products, chicks pre-booking & enquiries",
    },
    body: {
      mr: `पिल्ली प्री-बुकिंग व थर्माकोल इंक्युबेटर (६० / १२० अंडी क्षमता) साठी ऑर्डर व चौकशी सुरू आहे; देशी कोंबड्या व शुद्ध देशी अंडी लवकरच उपलब्ध होतील. WhatsApp वरील चौकशी किंवा प्री-बुकिंग ही आमच्या टीमकडून पुष्टी मिळेपर्यंत निश्चित ऑर्डर मानली जात नाही. पत्ता: ${FARM_ADDRESS.mr}.`,
      hi: `चूज़े प्री-बुकिंग व थर्माकोल इनक्यूबेटर (६० / १२० अंडा क्षमता) के लिए ऑर्डर और पूछताछ शुरू है; देशी मुर्गियाँ व शुद्ध देशी अंडे जल्द उपलब्ध होंगे। WhatsApp पूछताछ या प्री-बुकिंग हमारी टीम की पुष्टि तक पक्का ऑर्डर नहीं माना जाता। पता: ${FARM_ADDRESS.hi}.`,
      en: `Chicks pre-booking and Thermocol Egg Incubator (60 / 120 egg capacity) enquiries are open; desi chickens and pure desi eggs are coming soon. A WhatsApp enquiry or pre-booking is not a confirmed order until verified by our team. Address: ${FARM_ADDRESS.en}.`,
    },
  },
];
