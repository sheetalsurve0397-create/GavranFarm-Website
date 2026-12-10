import { ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, ChevronUp, Lock } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Interactive3DEbook } from '@/components/agri/Interactive3DEbook';
import { text } from '@/lib/agri-content';
import { RevealOnScroll } from '@/components/site/RevealOnScroll';
import { useT } from '@/lib/i18n';
import { EBOOK_SITE_URL, FARM_OFFER } from '@/lib/site';

const ebookChapters = [
  'गावरान कुक्कुटपालनाची ओळख व व्यवसायाची पूर्वतयारी',
  'कमी खर्चात आदर्श व हवेशीर शेड बांधणीचे नियोजन',
  'अस्सल गावरान कोंबड्या व पिल्लांची अचूक निवड कशी करावी?',
  'अंडी उबवणी व घरगुती/आधुनिक इनक्युबेटर व्यवस्थापन',
  '1 ते 30 दिवसांच्या पिल्लांची विशेष काळजी आणि ब्रूडिंग',
  'पिल्लांपासून मोठ्या कोंबड्यांपर्यंतचे संतुलित खाद्य व्यवस्थापन',
  'खाद्य खर्च कमी करण्यासाठी घरगुती व नैसर्गिक चारा पर्याय',
  'संपूर्ण लसीकरण वेळापत्रक (रोग प्रतिबंध)',
  'ऋतूमानानुसार कोंबड्यांची विशेष काळजी',
  'बॅच व्यवस्थापन आणि रोजच्या नोंदी ठेवण्याचे महत्त्व',
  'जैवसुरक्षा (Biosecurity) आणि फार्म स्वच्छतेचे नियम',
  'शुद्ध गावरान अंडी व कोंबड्यांची थेट विक्री आणि मार्केटिंग',
  'दैनंदिन खर्च, विक्री आणि नफा-तोट्याचा अचूक हिशोब',
  'GavRan Farm स्मार्ट ट्रॅकर ॲपचा प्रभावी वापर कसा करावा?',
  'लहान सुरुवातीपासून मोठ्या यशस्वी गावरान फार्मकडे वाटचाल',
];

const modules = [
  { range: '01–05', title: text('सुरुवात आणि पिल्लांची काळजी', 'शुरुआत और चूज़ों की देखभाल', 'Getting started & chick care') },
  { range: '06–10', title: text('खाद्य, लसीकरण आणि बॅच', 'फ़ीड, टीकाकरण और बैच', 'Feed, vaccination & batches') },
  { range: '11–15', title: text('हिशोब आणि ॲपचा वापर', 'हिसाब और ऐप का इस्तेमाल', 'Accounts & using the app') },
];

export function EbookShowcase() {
  const t = useT();
  const [chapter1Open, setChapter1Open] = useState(false);

  return <section id="ebook" className="agri-section scroll-mt-24 overflow-x-clip border-b border-border bg-background">
    <RevealOnScroll className="agri-wrap">
      <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="flex justify-center">
          <Interactive3DEbook />
        </div>
        <div>
          <p className="agri-kicker">{t(text('फार्मच्या प्रत्येक टप्प्यासाठी ज्ञान', 'फार्म के हर चरण के लिए ज्ञान', 'KNOWLEDGE FOR EVERY FARM STAGE'))}</p>
          <h2 className="agri-title mt-2">{t(text('गावरान कुक्कुटपालन: शून्यापासून विक्रीपर्यंत', 'देशी पोल्ट्री: शुरुआत से बिक्री तक', 'Desi poultry: from zero to sales'))}</h2>
          <p className="mt-4 text-lg font-semibold text-primary">{t(text('15 धडे · 50 पानांची संपूर्ण सखोल मार्गदर्शिका (PDF)', '15 अध्याय · 50 पेज की संपूर्ण विस्तृत गाइड (PDF)', '15 chapters · a complete, in-depth 50-page guide (PDF)'))}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{t(text('शेडपासून लसीकरण, खाद्य, विक्री आणि नफा-तोट्यापर्यंत व्यावहारिक मराठी मार्गदर्शन एकाच ठिकाणी.', 'शेड से टीकाकरण, फ़ीड, बिक्री और लाभ-हानि तक व्यावहारिक मार्गदर्शन एक जगह।', 'Practical guidance on housing, vaccination, feed, sales and profit or loss in one place.'))}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <s className="text-xl text-muted-foreground">₹{FARM_OFFER.ebookOriginal}</s>
            <span className="text-4xl font-bold text-primary">₹99</span>
            <span className="rounded bg-gold/20 px-2.5 py-1 text-sm font-bold text-primary">{t(text('(₹199 वर 50% OFF)', '(₹199 पर 50% OFF)', '(50% OFF on ₹199)'))}</span>
          </div>
          <p className="mt-3 flex items-start gap-2 text-sm font-semibold text-primary"><Check className="mt-0.5 size-4 shrink-0 text-gold" />{t(text('₹799 च्या वार्षिक प्लॅनसोबत हे ई-बुक पूर्णपणे मोफत!', '₹799 के वार्षिक प्लान के साथ यह ई-बुक बिल्कुल मुफ़्त!', 'This e-book is completely free with the ₹799 annual plan!'))}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="pineOutline" size="xl"><BookOpen />{t(text('ई-बुकची झलक पहा (Free Demo)', 'ई-बुक की झलक देखें (Free Demo)', 'Preview the e-book (Free Demo)'))}</Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto rounded-xl border-border bg-card">
                <DialogHeader className="pr-8">
                  <span className="w-fit rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-primary">{t(text('ई-बुक मोफत झलक', 'ई-बुक मुफ़्त झलक', 'FREE E-BOOK PREVIEW'))}</span>
                  <DialogTitle className="pt-2 text-xl leading-snug text-primary">{t(text('गावरान कुक्कुटपालन: शून्यापासून विक्रीपर्यंत', 'देशी पोल्ट्री: शुरुआत से बिक्री तक', 'Desi poultry: from zero to sales'))}</DialogTitle>
                  <DialogDescription>{t(text('पहिले प्रकरण मोफत वाचा. प्रकरण 2 ते 15 संपूर्ण ई-बुकमध्ये उपलब्ध आहेत.', 'पहला अध्याय मुफ़्त पढ़ें। अध्याय 2 से 15 पूरी ई-बुक में उपलब्ध हैं।', 'Read Chapter 1 free. Chapters 2–15 are available in the full e-book.'))}</DialogDescription>
                </DialogHeader>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gold/40 bg-secondary/40 p-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-primary">{t(text('प्रकरण 1 · मोफत वाचन', 'अध्याय 1 · मुफ़्त पढ़ें', 'CHAPTER 1 · FREE TO READ'))}</p>
                    <h3 className="mt-1 font-semibold text-primary">{ebookChapters[0]}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{t(text('खालील अनुक्रमणिकेतील पहिल्या धड्यावर किंवा "मोफत" बटणावर क्लिक करून संपूर्ण धडा १ वाचा.', 'नीचे अनुक्रमणिका में पहले अध्याय या "मुफ़्त" बटन पर क्लिक करके पूरा अध्याय 1 पढ़ें।', 'Click Chapter 1 or the Free button below to open and read the full chapter.'))}</p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setChapter1Open((prev) => !prev)}
                    className="shrink-0 border-primary/30 bg-card text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    {chapter1Open ? t(text('धडा बंद करा', 'बंद करें', 'Hide Chapter 1')) : t(text('संपूर्ण धडा १ वाचा', 'पूरा अध्याय 1 पढ़ें', 'Read Full Chapter 1'))}
                  </Button>
                </div>
                <div>
                  <h3 className="font-bold text-primary">{t(text('अनुक्रमणिका · 15 प्रकरणे', 'अनुक्रमणिका · 15 अध्याय', 'CONTENTS · 15 CHAPTERS'))}</h3>
                  <ol className="mt-3 divide-y divide-border rounded-lg border border-border bg-background text-sm">
                    {ebookChapters.map((chapter, index) => (
                      <li key={chapter} className={index === 0 ? 'bg-secondary/20' : ''}>
                        {index === 0 ? (
                          <>
                            <button
                              type="button"
                              aria-expanded={chapter1Open}
                              onClick={() => setChapter1Open((prev) => !prev)}
                              className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <span className="font-semibold text-primary">{index + 1}. {chapter}</span>
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-primary px-2.5 py-1 text-xs font-bold text-primary-foreground shadow-xs">
                                <span>{t(text('मोफत', 'मुफ़्त', 'FREE'))}</span>
                                {chapter1Open ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
                              </span>
                            </button>
                            {chapter1Open && (
                              <div className="space-y-3 border-t border-gold/30 bg-card px-4 py-4 text-sm leading-relaxed text-foreground">
                                <p className="font-bold text-primary">
                                  {t(text('धडा १ (संपूर्ण वाचन): गावरान कुक्कुटपालनाची ओळख व व्यवसायाची पूर्वतयारी', 'अध्याय 1 (पूर्ण पाठ): देशी पोल्ट्री का परिचय और पूर्व तैयारी', 'Chapter 1 (Full Read): Introduction & Preparation for Desi Poultry'))}
                                </p>
                                <p>
                                  {t(text(
                                    'गावरान कुक्कुटपालन हा ग्रामीण आणि अर्ध-शहरी भागात कमी भांडवलात सुरू करता येणारा शाश्वत जोडधंदा आहे. मात्र घाईने मोठी गुंतवणूक करण्याऐवजी लहान सुरुवात, स्पष्ट उद्दिष्ट आणि अचूक दैनंदिन नोंदी ठेवणे ही यशाची पहिली पायरी आहे.',
                                    'देशी पोल्ट्री ग्रामीण और अर्ध-शहरी क्षेत्रों में कम पूंजी से शुरू किया जा सकने वाला टिकाऊ व्यवसाय है। लेकिन जल्दबाज़ी में बड़े निवेश के बजाय छोटी शुरुआत, स्पष्ट लक्ष्य और सटीक दैनिक रिकॉर्ड सफलता की पहली सीढ़ी हैं।',
                                    'Desi poultry farming is a sustainable enterprise that can start with modest capital. Rather than rushing into large investments, starting small with clear goals and daily record keeping is the first step to steady growth.',
                                  ))}
                                </p>
                                <div className="space-y-2 rounded-lg border border-[#E5DEC9] bg-[#FAF7F2] p-3.5 text-xs sm:text-sm">
                                  <p className="font-bold text-primary">{t(text('१. व्यवसायाचे उद्दिष्ट व बजेट ठरवा:', '1. व्यवसाय का लक्ष्य व बजट तय करें:', '1. Define your goal & realistic budget:'))}</p>
                                  <p>{t(text('सुरुवातीला अंडी विक्री, अस्सल गावरान कोंबड्या (मांस विक्री) की पिल्ले उत्पादन — यापैकी एक मुख्य लक्ष्य निवडा. पहिल्या बॅचसाठी 50 ते 100 पक्ष्यांपासून सुरुवात करा आणि पिल्ले, खाद्य, पाणी भांडी, लाइटिंग व लसीकरणाचा स्वतंत्र खर्च लिहून ठेवा.', 'शुरुआत में अंडे बिक्री, देशी मुर्गी बिक्री या चूज़े उत्पादन में से मुख्य लक्ष्य चुनें। पहले बैच में 50–100 पक्षियों से शुरुआत करें और चूज़े, फ़ीड, बर्तन, लाइटिंग व टीकाकरण का अलग बजट लिखें।', 'Start with 50–100 birds and decide whether your primary focus is eggs, table birds, or chicks. Track chicks, feed, equipment, electricity, and vaccine budgets separately.'))}</p>
                                  <p className="pt-1 font-bold text-primary">{t(text('२. हवेशीर, कोरडी व सुरक्षित जागा (शेड नियोजन):', '2. हवादार, सूखा व सुरक्षित शेड:', '2. Dry, ventilated & predator-safe shelter:'))}</p>
                                  <p>{t(text('शेड पूर्व-पश्चिम दिशेला असावे जेणेकरून उन्हाचा त्रास कमी होईल व शुद्ध हवा खेळती राहील. पावसाचे पाणी आत येणार नाही अशी उंच जमीन निवडा. साप, मुंगूस, उंदीर व कुत्र्यांपासून संरक्षणासाठी बारीक जाळी लावा आणि तळाशी कोरडा भाताचा तूस किंवा लाकडी भुसा अंथरा.', 'शेड पूर्व-पश्चिम दिशा में बनाएं ताकि सीधी धूप कम हो और हवा चलती रहे। जलभराव से बचने के लिए ऊंची जगह चुनें। शिकारियों से बचाव के लिए जाली और सूखा बिछावन (भूसी) रखें।', 'Orient housing east-west for airflow and shade, on elevated ground with predator-proof mesh and dry litter bedding.'))}</p>
                                  <p className="pt-1 font-bold text-primary">{t(text('३. निरोगी पक्षी निवड व विलगीकरण (Quarantine):', '3. स्वस्थ पक्षी चयन व संगरोध:', '3. Healthy sourcing & quarantine:'))}</p>
                                  <p>{t(text('नेहमी खात्रीशीर फार्म किंवा हॅचरीमधून चपळ, चमकदार डोळे आणि स्वच्छ नाभी असलेली पिल्ले घ्या. जुन्या कोंबड्यांमध्ये नवीन पक्षी थेट सोडू नका — किमान 7 ते 14 दिवस वेगळे ठेवून निरीक्षण करा आणि पशुवैद्याच्या सल्ल्याने लसीकरण पूर्ण करा.', 'हमेशा विश्वसनीय फार्म या हैचरी से सक्रिय और स्वस्थ चूज़े लें। नए पक्षियों को सीधे पुराने झुंड में न मिलाएं — कम से कम 7–14 दिन अलग रखकर जांचें और पशुचिकित्सक से टीकाकरण कराएं।', 'Source lively chicks from trusted breeders and quarantine newcomers for 7–14 days with veterinary vaccination guidance.'))}</p>
                                  <p className="pt-1 font-bold text-primary">{t(text('४. पहिल्या दिवसाचे व्यवस्थापन व दैनंदिन नोंद:', '4. पहले दिन की देखभाल व दैनिक रिकॉर्ड:', '4. Day-one care & daily tracking:'))}</p>
                                  <p>{t(text('पिल्ले आल्यानंतर पहिल्या 2–3 तासांत स्वच्छ पिण्याचे पाणी (थोड्या गुळासह) द्या आणि नंतर स्टार्टर खाद्य द्या. रोज सकाळ-संध्याकाळ पाण्याची उपलब्धता, तापमान, खाद्य वापर (kg) आणि मृत्यू किंवा आजारपणाची लक्षणे GavRan Farm स्मार्ट ट्रॅकरमध्ये नोंदवा.', 'चूज़ों के आने पर पहले 2–3 घंटों में साफ़ पानी (हल्का गुड़ मिलाकर) दें और फिर स्टार्टर फ़ीड दें। रोज़ पानी, तापमान, फ़ीड (kg) और स्वास्थ्य स्थिति ऐप में दर्ज करें।', 'Provide clean water first, then starter feed, and log daily temperature, feed (kg), and flock health inside the GavRan Farm Smart Tracker.'))}</p>
                                </div>
                                <div className="rounded-lg border border-primary/25 bg-primary/5 px-3.5 py-2.5 text-xs font-semibold text-primary">
                                  ✓ {t(text('आजचा पहिला टास्क: पहिल्या बॅचचे नाव, तारीख, पक्षी संख्या आणि सुरुवातीचा खरेदी खर्च लिहून ठेवा.', 'आज का पहला कार्य: पहले बैच का नाम, तारीख, पक्षी संख्या और शुरुआती खर्च नोट करें।', 'First action step: Write down your batch name, start date, bird count, and initial purchase cost.'))}
                                </div>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="flex items-center justify-between gap-3 px-4 py-3">
                            <span className="text-muted-foreground">{index + 1}. {chapter}</span>
                            <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-gold">
                              <Lock className="size-4" />
                              {t(text('लॉक', 'लॉक', 'Locked'))}
                            </span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-2">
                  <p className="text-sm text-muted-foreground">{t(text('15 धडे · 50 पाने (PDF)', '15 अध्याय · 50 पेज (PDF)', '15 chapters · 50 pages (PDF)'))}</p>
                  <Button asChild variant="gold"><a href={EBOOK_SITE_URL} target="_blank" rel="noopener noreferrer">{t(text('संपूर्ण ई-बुक खरेदी करा — ₹99', 'पूरी ई-बुक खरीदें — ₹99', 'Buy the full e-book — ₹99'))}<ArrowUpRight /></a></Button>
                </div>
              </DialogContent>
            </Dialog>
            <Button asChild variant="gold" size="xl"><a href={EBOOK_SITE_URL} target="_blank" rel="noopener noreferrer">{t(text('ई-बुक खरेदी करा — ₹99', 'ई-बुक खरीदें — ₹99', 'Buy E-book — ₹99'))}<ArrowRight /></a></Button>
          </div>
        </div>
      </div>
      <div className="mt-7 grid gap-4 md:grid-cols-3">
        {modules.map((module) => <article key={module.range} className="card-lift-glow flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-5 text-primary shadow-soft">
          <span><span className="block text-xs font-bold text-gold tabular-nums">{module.range}</span><span className="mt-2 block font-semibold">{t(module.title)}</span></span>
          <Lock className="size-4 shrink-0 text-gold" />
        </article>)}
      </div>
    </RevealOnScroll>
  </section>;
}
