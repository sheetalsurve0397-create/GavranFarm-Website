import { FARM_ADDRESS, WHATSAPP_DISPLAY, SUPPORT_EMAIL } from "./site";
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
      mr: "उत्पादने सध्या लवकरच उपलब्ध होणार आहेत. WhatsApp चौकशी ही निश्चित ऑर्डर नाही. किंमत, उपलब्धता, वितरण आणि लागू अटी खरेदीपूर्वी थेट आमच्याकडून निश्चित करा. E-Book खरेदीसाठी बाहेरील Razorpay लिंक उघडते; पेमेंटपूर्वी उत्पादन व रक्कम तपासा. मराठी E-Book (PDF) हे डिजिटल उत्पादन असल्याने पेमेंट पूर्ण होऊन फाईल मिळाल्यानंतर पैसे परत (Refund) दिले जाणार नाहीत. तांत्रिक मदतीसाठी WhatsApp +91 9185266472 वर संपर्क साधा. ई-बुकमधील सर्व मजकूर GavRan Farm च्या मालकीचा असून त्याची PDF फॉरवर्ड करणे, कॉपी करणे किंवा पुनर्विक्री करणे कायदेशीर गुन्हा असेल.",
      en: "Products are currently coming soon. A WhatsApp enquiry is not a confirmed order. Confirm prices, availability, delivery and applicable purchase terms directly with us before buying. E-book purchases open an external Razorpay link; confirm the product and amount before paying. Since the Marathi E-Book (PDF) is a digital product, no refunds will be given once payment is completed and the file has been delivered. For technical support, contact WhatsApp +91 9185266472. All content in the e-book is owned by GavRan Farm; forwarding, copying or reselling the PDF is a legal offence.",
    },
  },
  {
    title: { mr: "स्मार्ट ॲप आणि प्लॅन", hi: "स्मार्ट ऐप और प्लान", en: "Smart app and plans" },
    body: {
      mr: "डेमोतील आकडे नमुना आहेत; ते प्रत्यक्ष फार्मचे आकडे नाहीत. ॲपची माहिती पशुवैद्यकीय किंवा आर्थिक सल्ल्याचा पर्याय नाही.",
      en: "Demo figures are samples, not actual farm records. App information is not a substitute for veterinary or financial advice.",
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
