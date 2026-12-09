import { ArrowRight, ArrowUpRight, BookOpen, Check, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { text } from '@/lib/agri-content';
import { RevealOnScroll } from '@/components/site/RevealOnScroll';
import { useT } from '@/lib/i18n';
import { EBOOK_SITE_URL, FARM_OFFER } from '@/lib/site';

const ebookChapters = [
  'गावरान कुक्कुटपालनाची ओळख व व्यवसायाची पूर्वतयारी',
  'कमी खर्चात आदर्श व हवेशीर शेड बांधणीचे नियोजन',
  'अस्सल गावरान कोंबड्या व पिल्लांची अचूक निवड कशी करावी?',
  'अंडी उबवणी व घरगुती/आधुनिक इनक्युबेटर व्यवस्थापन',
  '१ ते ३० दिवसांच्या पिल्लांची विशेष काळजी आणि ब्रूडिंग',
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

  return <section id="ebook" className="agri-section scroll-mt-24 border-b border-border bg-background">
    <RevealOnScroll className="agri-wrap">
      <div className="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div className="flex justify-center lg:justify-start">
          <img
            src="/file_0000000086908211a64ccbcdb0f72060.png"
            alt={t(text('गावरान कुक्कुटपालन ई-बुकचे 3D मुखपृष्ठ', 'देशी पोल्ट्री ई-बुक का 3D मुखपृष्ठ', 'Desi poultry e-book 3D cover'))}
            className="w-64 max-w-full rounded-2xl border border-border shadow-lift [transform:perspective(900px)_rotateY(-8deg)_rotateZ(-2deg)] sm:w-72"
            loading="lazy"
          />
        </div>
        <div>
          <p className="agri-kicker">{t(text('फार्मच्या प्रत्येक टप्प्यासाठी ज्ञान', 'फार्म के हर चरण के लिए ज्ञान', 'KNOWLEDGE FOR EVERY FARM STAGE'))}</p>
          <h2 className="agri-title mt-2">{t(text('गावरान कुक्कुटपालन: शून्यापासून विक्रीपर्यंत', 'देशी पोल्ट्री: शुरुआत से बिक्री तक', 'Desi poultry: from zero to sales'))}</h2>
          <p className="mt-4 text-lg font-semibold text-primary">{t(text('१५ धडे · ५० पानांची संपूर्ण सखोल मार्गदर्शिका (PDF)', '15 अध्याय · 50 पेज की संपूर्ण विस्तृत गाइड (PDF)', '15 chapters · a complete, in-depth 50-page guide (PDF)'))}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{t(text('शेडपासून लसीकरण, खाद्य, विक्री आणि नफा-तोट्यापर्यंत व्यावहारिक मराठी मार्गदर्शन एकाच ठिकाणी.', 'शेड से टीकाकरण, फ़ीड, बिक्री और लाभ-हानि तक व्यावहारिक मार्गदर्शन एक जगह।', 'Practical guidance on housing, vaccination, feed, sales and profit or loss in one place.'))}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <s className="text-xl text-muted-foreground">₹{FARM_OFFER.ebookOriginal}</s>
            <span className="text-4xl font-bold text-primary">₹९९</span>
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
                  <DialogDescription>{t(text('पहिले प्रकरण मोफत वाचा. प्रकरण २ ते १५ संपूर्ण ई-बुकमध्ये उपलब्ध आहेत.', 'पहला अध्याय मुफ़्त पढ़ें। अध्याय 2 से 15 पूरी ई-बुक में उपलब्ध हैं।', 'Read Chapter 1 free. Chapters 2–15 are available in the full e-book.'))}</DialogDescription>
                </DialogHeader>
                <div className="rounded-lg border border-gold/40 bg-secondary/40 p-4">
                  <p className="text-sm font-bold text-primary">{t(text('प्रकरण १ · मोफत वाचन', 'अध्याय 1 · मुफ़्त पढ़ें', 'CHAPTER 1 · FREE TO READ'))}</p>
                  <h3 className="mt-2 font-semibold text-primary">{ebookChapters[0]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground">{t(text('गावरान कुक्कुटपालनाची सुरुवात करताना उद्दिष्ट, उपलब्ध जागा, पिल्लांचा विश्वसनीय स्रोत आणि स्थानिक बाजाराची माहिती आधी स्पष्ट करा. योग्य नियोजन, संतुलित खाद्य, लसीकरण आणि रोजच्या नोंदी हे फार्म व्यवस्थापनाचे महत्त्वाचे पाये आहेत.', 'देशी पोल्ट्री शुरू करते समय लक्ष्य, उपलब्ध जगह, चूज़ों का विश्वसनीय स्रोत और स्थानीय बाज़ार की जानकारी पहले स्पष्ट करें। सही योजना, संतुलित फ़ीड, टीकाकरण और दैनिक रिकॉर्ड फार्म प्रबंधन के आधार हैं।', 'Before starting desi poultry, clarify your goals, available space, a reliable chick source and the local market. Planning, balanced feed, vaccination and daily records are the foundations of farm management.'))}</p>
                </div>
                <div>
                  <h3 className="font-bold text-primary">{t(text('अनुक्रमणिका · १५ प्रकरणे', 'अनुक्रमणिका · 15 अध्याय', 'CONTENTS · 15 CHAPTERS'))}</h3>
                  <ol className="mt-3 divide-y divide-border rounded-lg border border-border bg-background text-sm">
                    {ebookChapters.map((chapter, index) => <li key={chapter} className="flex items-center justify-between gap-3 px-4 py-3">
                      <span className={index === 0 ? 'font-semibold text-primary' : 'text-muted-foreground'}>{index + 1}. {chapter}</span>
                      {index === 0
                        ? <span className="shrink-0 rounded bg-primary/10 px-2 py-1 text-xs font-bold text-primary">{t(text('मोफत', 'मुफ़्त', 'FREE'))}</span>
                        : <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-gold"><Lock className="size-4" />{t(text('लॉक', 'लॉक', 'Locked'))}</span>}
                    </li>)}
                  </ol>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-2">
                  <p className="text-sm text-muted-foreground">{t(text('१५ धडे · ५० पाने (PDF)', '15 अध्याय · 50 पेज (PDF)', '15 chapters · 50 pages (PDF)'))}</p>
                  <Button asChild variant="gold"><a href={EBOOK_SITE_URL} target="_blank" rel="noopener noreferrer">{t(text('संपूर्ण ई-बुक खरेदी करा — ₹९९', 'पूरी ई-बुक खरीदें — ₹99', 'Buy the full e-book — ₹99'))}<ArrowUpRight /></a></Button>
                </div>
              </DialogContent>
            </Dialog>
            <Button asChild variant="gold" size="xl"><a href={EBOOK_SITE_URL} target="_blank" rel="noopener noreferrer">{t(text('ई-बुक खरेदी करा — ₹९९', 'ई-बुक खरीदें — ₹99', 'Buy E-book — ₹99'))}<ArrowRight /></a></Button>
          </div>
        </div>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {modules.map((module) => <article key={module.range} className="card-lift-glow flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-5 text-primary shadow-soft">
          <span><span className="block text-xs font-bold text-gold tabular-nums">{module.range}</span><span className="mt-2 block font-semibold">{t(module.title)}</span></span>
          <Lock className="size-4 shrink-0 text-gold" />
        </article>)}
      </div>
    </RevealOnScroll>
  </section>;
}
