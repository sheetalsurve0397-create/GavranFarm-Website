import { ArrowRight, BookOpen, Check, Lock, ReceiptText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Interactive3DEbook } from "@/components/agri/Interactive3DEbook";
import { text } from "@/lib/agri-content";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { useT } from "@/lib/i18n";
import { EBOOK_SITE_URL, FARM_OFFER } from "@/lib/site";
import { usePaymentModal } from "@/components/agri/PaymentModalProvider";

const modules = [
  {
    range: "01–15",
    title: text("सुरुवात आणि पिल्लांची काळजी", "शुरुआत और चूज़ों की देखभाल", "Getting started & chick care"),
  },
  {
    range: "16–35",
    title: text("खाद्य, लसीकरण आणि बॅच", "फ़ीड, टीकाकरण और बैच", "Feed, vaccination & batches"),
  },
  {
    range: "36–50",
    title: text(
      "हिशोब, विक्री आणि ॲपचा वापर",
      "हिसाब, बिक्री और ऐप का इस्तेमाल",
      "Accounts, sales & using the app",
    ),
  },
];

export function EbookShowcase() {
  const t = useT();
  const { openPayment, openCheckPurchase } = usePaymentModal();

  return (
    <section
      id="ebook"
      className="warm-sand-canvas agri-section scroll-mt-24 overflow-x-clip border-b border-border"
    >
      <RevealOnScroll className="agri-wrap">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="flex justify-center">
            <Interactive3DEbook />
          </div>
          <div>
            <p className="agri-kicker">
              {t(
                text(
                  "फार्मच्या प्रत्येक टप्प्यासाठी ज्ञान",
                  "फार्म के हर चरण के लिए ज्ञान",
                  "KNOWLEDGE FOR EVERY FARM STAGE",
                ),
              )}
            </p>
            <h2 className="agri-title mt-2">
              {t(
                text(
                  "गावरान कुक्कुटपालन: शून्यापासून विक्रीपर्यंत",
                  "देशी पोल्ट्री: शुरुआत से बिक्री तक",
                  "Desi poultry: from zero to sales",
                ),
              )}
            </h2>
            <p className="mt-4 text-lg font-semibold text-primary">
              {t(
                text(
                  "50 धडे · 150+ पानांची संपूर्ण सखोल मार्गदर्शिका (PDF)",
                  "50 अध्याय · 150+ पेज की संपूर्ण विस्तृत गाइड (PDF)",
                  "50 chapters · a complete, in-depth 150+ page guide (PDF)",
                ),
              )}
            </p>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              {t(
                text(
                  "शेडपासून लसीकरण, खाद्य, विक्री आणि नफा-तोट्यापर्यंत व्यावहारिक मराठी मार्गदर्शन एकाच ठिकाणी.",
                  "शेड से टीकाकरण, फ़ीड, बिक्री और लाभ-हानि तक व्यावहारिक मार्गदर्शन एक जगह।",
                  "Practical guidance on housing, vaccination, feed, sales and profit or loss in one place.",
                ),
              )}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <s className="text-xl text-muted-foreground">₹{FARM_OFFER.ebookOriginal}</s>
              <span className="text-4xl font-bold text-primary">₹99</span>
              <span className="rounded bg-gold/20 px-2.5 py-1 text-sm font-bold text-primary">
                {t(text("(₹199 वर 50% OFF)", "(₹199 पर 50% OFF)", "(50% OFF on ₹199)"))}
              </span>
            </div>
            <p className="mt-3 flex items-start gap-2 text-sm font-semibold text-primary">
              <Check className="mt-0.5 size-4 shrink-0 text-gold" />
              {t(
                text(
                  "₹799 च्या वार्षिक प्लॅनसोबत हे ई-बुक पूर्णपणे मोफत!",
                  "₹799 के वार्षिक प्लान के साथ यह ई-बुक बिल्कुल मुफ़्त!",
                  "This e-book is completely free with the ₹799 annual plan!",
                ),
              )}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="pineOutline" size="xl">
                <a href={EBOOK_SITE_URL} target="_blank" rel="noopener noreferrer">
                  <BookOpen />
                  {t(
                    text(
                      "ई-बुकची झलक पहा (Free Demo)",
                      "ई-बुक की झलक देखें (Free Demo)",
                      "Preview the e-book (Free Demo)",
                    ),
                  )}
                </a>
              </Button>
              <Button type="button" variant="gold" size="xl" onClick={() => openPayment("ebook")}>
                {t(text("ई-बुक खरेदी करा — ₹99", "ई-बुक खरीदें — ₹99", "Buy E-book — ₹99"))}
                <ArrowRight />
              </Button>
            </div>
            <div className="mt-4">
              <button
                type="button"
                onClick={() => openCheckPurchase("ebook")}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-primary underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-[#16422D]"
              >
                <ReceiptText className="size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {t(
                    text(
                      "आधीच खरेदी केली आहे? माझी खरेदी तपासा",
                      "पहले ही खरीद चुके हैं? मेरी खरीद जाँचें",
                      "Already bought? Check my purchase",
                    ),
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {modules.map((module) => (
            <article
              key={module.range}
              className="card-lift-glow flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-5 text-primary shadow-soft"
            >
              <span>
                <span className="block text-xs font-bold text-gold tabular-nums">
                  {module.range}
                </span>
                <span className="mt-2 block font-semibold">{t(module.title)}</span>
              </span>
              <Lock className="size-4 shrink-0 text-gold" />
            </article>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
