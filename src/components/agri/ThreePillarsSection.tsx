import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, LayoutDashboard, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

export function ThreePillarsSection() {
  const t = useT();
  const { lang } = useLang();

  const productEnquiryMsg =
    lang === "hi"
      ? "नमस्ते GavRan Farm, मुझे देशी मुर्गियाँ, शुद्ध अंडे और चूज़ों के बारे में जानकारी चाहिए।"
      : lang === "en"
        ? "Hello GavRan Farm, I would like to enquire about desi hens, pure eggs, and chicks."
        : "नमस्कार GavRan Farm, मला देशी कोंबड्या, शुद्ध अंडी व पिल्ले या फार्म उत्पादनांबद्दल चौकशी करायची आहे.";

  return (
    <section
      id="pillars"
      className="agri-section scroll-mt-24 border-b border-border bg-secondary/40"
    >
      <RevealOnScroll className="agri-wrap">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="agri-kicker">
            {t(text("संपूर्ण कुक्कुटपालन परिसंस्था", "संपूर्ण पोल्ट्री इकोसिस्टम", "COMPLETE POULTRY ECOSYSTEM"))}
          </p>
          <h2 className="agri-title mt-2 [text-wrap:balance]">
            {t(text("एक ब्रँड · तीन आधारस्तंभ", "एक ब्रांड · तीन आधारस्तंभ", "One Brand · Three Core Pillars"))}
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            {t(
              text(
                "तंत्रज्ञान, व्यावहारिक ज्ञान आणि अस्सल फार्म उत्पादने — एकाच छताखाली.",
                "तकनीक, व्यावहारिक ज्ञान और शुद्ध फार्म उत्पाद — एक ही छत के नीचे।",
                "Technology, practical knowledge, and authentic farm produce under one roof.",
              ),
            )}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Pillar 1: Farm Smart Tracker App */}
          <article className="card-lift-glow flex flex-col rounded-xl border border-border bg-card p-7 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
                <LayoutDashboard className="size-6" />
              </span>
              <span className="text-xs font-bold text-gold tabular-nums">
                01 · {t(text("स्मार्ट ॲप", "स्मार्ट ऐप", "SMART APP"))}
              </span>
            </div>

            <h3 className="mt-5 text-xl leading-snug text-primary">
              {t(
                text(
                  "फार्म स्मार्ट ट्रॅकर ॲप",
                  "फार्म स्मार्ट ट्रैकर ऐप",
                  "Farm Smart Tracker App",
                ),
              )}
            </h3>
            <p className="mt-1.5 text-sm font-bold text-gold tabular-nums">
              {t(text("Free · PRO ₹99/महिना", "Free · PRO ₹99/महीना", "Free · PRO ₹99/month"))}
            </p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {t(
                text(
                  "बॅच व्यवस्थापन, रोजचे अंडी उत्पादन, खाद्य साठा, लसीकरण वेळापत्रक आणि नफा-तोट्याचा अचूक हिशोब.",
                  "बैच प्रबंधन, दैनिक अंडा उत्पादन, फ़ीड स्टॉक, टीकाकरण और लाभ-हानि का सटीक हिसाब।",
                  "Track batches, daily eggs, feed inventory, vaccinations, and profit or loss effortlessly.",
                ),
              )}
            </p>

            <div className="mt-6 border-t border-border pt-5">
              <Button asChild variant="farm" size="lg" className="w-full justify-between">
                <Link to="/demo">
                  <span>{t(text("६-पायऱ्यांचा मोफत डेमो पहा", "6-चरणों का मुफ़्त डेमो देखें", "Explore 6-Step Free Demo"))}</span>
                  <ArrowRight className="size-4 shrink-0" />
                </Link>
              </Button>
            </div>
          </article>

          {/* Pillar 2: E-book */}
          <article className="card-lift-glow flex flex-col rounded-xl border border-gold/55 bg-card p-7 shadow-lift">
            <div className="flex items-center justify-between gap-3">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <BookOpen className="size-6" />
              </span>
              <span className="text-xs font-bold text-gold tabular-nums">
                02 · {t(text("ई-बुक", "ई-बुक", "E-BOOK"))}
              </span>
            </div>

            <h3 className="mt-5 text-xl leading-snug text-primary">
              {t(
                text(
                  "गावरान कुक्कुटपालन ई-बुक (₹99)",
                  "देशी कुक्कुटपालन ई-बुक (₹99)",
                  "Gavran Poultry E-book (₹99)",
                ),
              )}
            </h3>
            <p className="mt-1.5 text-sm font-bold text-gold tabular-nums">
              {t(text("१५ धडे · ५० पाने (मराठी PDF)", "15 अध्याय · 50 पेज (PDF)", "15 Chapters · 50 Pages (PDF)"))}
            </p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {t(
                text(
                  "कमी खर्चात शेड बांधणीपासून लसीकरण, खाद्य व्यवस्थापन आणि थेट मार्केटिंगपर्यंत संपूर्ण मार्गदर्शन.",
                  "कम लागत शेड से लेकर टीकाकरण, फ़ीड प्रबंधन और सीधी मार्केटिंग तक संपूर्ण मार्गदर्शन।",
                  "Complete step-by-step guidance from low-cost housing to vaccination, feed, and direct sales.",
                ),
              )}
            </p>

            <div className="mt-6 border-t border-border pt-5">
              <Button asChild variant="gold" size="lg" className="w-full justify-between font-bold">
                <a
                  href="https://ebook.gavranfarm.in"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{t(text("धडा १ मोफत वाचा / खरेदी करा", "अध्याय 1 मुफ़्त पढ़ें / खरीदें", "Read Ch. 1 Free / Buy"))}</span>
                  <ArrowRight className="size-4 shrink-0" />
                </a>
              </Button>
            </div>
          </article>

          {/* Pillar 3: Real Farm Products */}
          <article className="card-lift-glow flex flex-col rounded-xl border border-border bg-card p-7 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
                <Sprout className="size-6" />
              </span>
              <span className="text-xs font-bold text-gold tabular-nums">
                03 · {t(text("फार्म उत्पादने", "फार्म उत्पाद", "FARM PRODUCE"))}
              </span>
            </div>

            <h3 className="mt-5 text-xl leading-snug text-primary">
              {t(
                text(
                  "प्रत्यक्ष फार्म उत्पादने",
                  "प्रत्यक्ष फार्म उत्पाद",
                  "Authentic Farm Products",
                ),
              )}
            </h3>
            <p className="mt-1.5 text-sm font-bold text-gold">
              {t(text("लवकरच येत आहे · थेट चौकशी सुरू", "जल्द आ रहा है · सीधी पूछताछ शुरू", "Coming soon · Enquiries open"))}
            </p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {t(
                text(
                  "अस्सल देशी कोंबड्या, शुद्ध पौष्टिक अंडी व निरोगी पिल्ले यांच्या उपलब्धतेसाठी थेट WhatsApp वर संपर्क साधा.",
                  "शुद्ध देशी मुर्गियाँ, ताज़ा अंडे और स्वस्थ चूज़ों की उपलब्धता के लिए सीधे WhatsApp पर पूछें।",
                  "Enquire directly on WhatsApp for authentic desi chickens, fresh eggs, and healthy chicks.",
                ),
              )}
            </p>

            <div className="mt-6 border-t border-border pt-5">
              <Button asChild variant="whatsapp" size="lg" className="w-full justify-between">
                <a
                  href={whatsappLink(productEnquiryMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="size-4 shrink-0" />
                    <span className="tabular-nums">WhatsApp ({WHATSAPP_DISPLAY})</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0" />
                </a>
              </Button>
            </div>
          </article>
        </div>
      </RevealOnScroll>
    </section>
  );
}
