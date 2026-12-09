import { ArrowRight, Headphones, Leaf, MonitorSmartphone, Play, ShieldCheck, Sprout, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";
import farmPhoto from "@/assets/hero-desi-poultry.jpg";

const trustItems = [
  { icon: ShieldCheck, label: text("सुरक्षित डेटा व्यवस्थापन", "सुरक्षित और भरोसेमंद डेटा प्रबंधन", "Secure and reliable data management") },
  { icon: TrendingUp, label: text("वाढती प्रगती", "खेती के व्यवसाय में बढ़ती प्रगति", "Growing progress in your farm business") },
  { icon: Headphones, label: text("24x7 सपोर्ट (WhatsApp + Call)", "24x7 सपोर्ट (WhatsApp + Call)", "24x7 support (WhatsApp + Call)") },
  { icon: MonitorSmartphone, label: text("मोबाईल व डेस्कटॉप", "मोबाइल और डेस्कटॉप दोनों पर उपलब्ध", "Available on mobile and desktop") },
  { icon: Leaf, label: text("नैसर्गिक पालन", "प्राकृतिक और स्वस्थ पालन", "Natural and healthy poultry care") },
];

const glanceItems = [
  {
    label: text("ठिकाण", "स्थान", "Location"),
    value: text("वाडीकोतावडे, ता. पाटण, जि. सातारा", "वाडीकोतावडे, तह. पाटण, जि. सातारा", "Wadikotawade, Tal. Patan, Dist. Satara"),
  },
  {
    label: text("मुख्य सेवा", "मुख्य सेवा", "Core service"),
    value: text("स्मार्ट पोल्ट्री ट्रॅकर ॲप व मराठी मार्गदर्शन", "स्मार्ट पोल्ट्री ट्रैकर ऐप व हिंदी/मराठी गाइड", "Smart poultry tracker app & local guidance"),
  },
  {
    label: text("मोफत सुविधा", "मुफ़्त सुविधा", "Free demo"),
    value: text("६-पायऱ्यांचा इंटरॲक्टिव्ह ॲप डेमो (लॉगिनशिवाय)", "6-चरणों का इंटरैक्टिव ऐप डेमो (बिना लॉगिन)", "6-step interactive app demo (no login)"),
  },
  {
    label: text("संपूर्ण ई-बुक", "संपूर्ण ई-बुक", "Complete e-book"),
    value: text("१५ धड्यांची व्यावहारिक मार्गदर्शिका (फक्त ₹९९)", "15 अध्यायों की व्यावहारिक गाइड (सिर्फ ₹99)", "15-chapter practical guide (only ₹99)"),
  },
  {
    label: text("फार्म उत्पादने", "फार्म उत्पाद", "Farm products"),
    value: text("देशी पिल्ले, कोंबड्या व अंडी (लवकरच येत आहे)", "देशी चूज़े, मुर्गियाँ व अंडे (जल्द आ रहा है)", "Desi chicks, hens & eggs (coming soon)"),
  },
] as const;

export function HeroShowcase() {
  const t = useT();
  const { lang } = useLang();

  return (
    <>
      <section className="premium-hero farm-hero bg-forest text-forest-foreground">
        <div className="agri-wrap farm-hero-copy">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
            <div className="animate-rise">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-gold">
                <Sprout className="size-4" /> GavRan Farm · {t(text("स्मार्ट कुक्कुटपालन", "स्मार्ट पोल्ट्री", "Smart poultry"))}
              </p>
              <h1 className="mt-4 max-w-3xl [text-wrap:balance]">
                {lang === "mr" ? (
                  <>
                    गावरान कुक्कुटपालनाचा <em className="not-italic text-gold">आधुनिक आणि पारदर्शक प्रवास.</em>
                  </>
                ) : lang === "hi" ? (
                  <>
                    देशी कुक्कुटपालन की <em className="not-italic text-gold">आधुनिक और पारदर्शी यात्रा।</em>
                  </>
                ) : (
                  <>
                    An honest, <em className="font-accent not-italic text-gold">modern</em> journey in desi poultry.
                  </>
                )}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-forest-foreground/85">
                {t(
                  text(
                    "प्रगत तंत्रज्ञानाच्या मदतीने आपल्या गावरान फार्मचे स्मार्ट व्यवस्थापन करा आणि शुद्ध गावरान उत्पादने थेट ग्राहकांपर्यंत पोहोचवा.",
                    "आधुनिक तकनीक की मदद से अपने देशी फार्म का स्मार्ट प्रबंधन करें और शुद्ध देशी उत्पाद सीधे ग्राहकों तक पहुंचाएं।",
                    "Manage your desi farm smartly with modern technology and bring pure gavran produce directly to customers.",
                  ),
                )}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="gold" size="xl">
                  <a href="#fresh-eggs">
                    {t(text("ताजी अंडी ऑर्डर करा", "ताज़ा अंडे ऑर्डर करें", "Order Fresh Eggs"))}
                    <ArrowRight />
                  </a>
                </Button>
                <Button asChild variant="pineOutline" size="xl">
                  <a href="#dashboard">
                    <Play fill="currentColor" />
                    {t(text("डेमो पहा", "डेमो देखें", "Watch the demo"))}
                  </a>
                </Button>
              </div>
              <p className="mt-5 text-sm text-forest-foreground/75">
                {t(
                  text(
                    "मोफत इंटरॲक्टिव्ह डेमो · थेट WhatsApp वर अंडी व कोंबडी चौकशी",
                    "मुफ़्त इंटरैक्टिव डेमो · सीधे WhatsApp पर अंडे और मुर्गी पूछताछ",
                    "Free interactive demo · Direct WhatsApp enquiry for eggs & hens",
                  ),
                )}
              </p>
            </div>

            <aside
              aria-label={t(text("GavRan Farm — एका नजरेत", "GavRan Farm — एक नज़र में", "GavRan Farm — At a Glance"))}
              className="animate-rise card-lift-glow rounded-xl border border-gold/45 bg-[#FAF7F2]/92 p-6 text-card-foreground shadow-lift backdrop-blur-md sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-3 border-b border-border pb-4">
                <div>
                  <p className="text-xs font-bold text-gold">GavRan Farm</p>
                  <h2 className="mt-1 text-xl font-bold text-primary sm:text-2xl">
                    {t(text("GavRan Farm — एका नजरेत", "GavRan Farm — एक नज़र में", "GavRan Farm — At a Glance"))}
                  </h2>
                </div>
              </div>

              <dl className="divide-y divide-border text-sm">
                {glanceItems.map((item) => (
                  <div key={item.label.en} className="grid grid-cols-[auto_1fr] items-baseline gap-4 py-3.5">
                    <dt className="font-semibold text-muted-foreground whitespace-nowrap">{t(item.label)}</dt>
                    <dd className="text-right font-bold text-primary leading-snug tabular-nums">{t(item.value)}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs font-semibold">
                <a href="#fresh-eggs" className="inline-flex items-center gap-1 text-primary hover:underline">
                  {t(text("३ टप्प्यांत WhatsApp ऑर्डर", "3 चरणों में WhatsApp ऑर्डर", "3-step WhatsApp order"))}
                  <ArrowRight className="size-3.5" />
                </a>
                <a href="#ebook" className="text-muted-foreground hover:text-primary hover:underline">
                  {t(text("ई-बुक ₹९९ →", "ई-बुक ₹99 →", "E-book ₹99 →"))}
                </a>
              </div>
            </aside>
          </div>
        </div>

        <div className="farm-hero-visual">
          <img
            src={farmPhoto}
            alt={t(
              text(
                "निरोगी गावरान मोर, कोंबड्या आणि पिल्ले",
                "स्वस्थ देशी मुर्गा, मुर्गियाँ और चूज़े",
                "Healthy desi rooster, hens and chicks",
              ),
            )}
          />
          <div className="farm-hero-visual-shade" aria-hidden="true" />
        </div>
      </section>

      <section
        className="border-b border-border bg-card"
        aria-label={t(text("GavRan Farm विश्वास वैशिष्ट्ये", "GavRan Farm विश्वास विशेषताएं", "GavRan Farm trust features"))}
      >
        <div className="agri-wrap grid gap-px overflow-hidden py-2 sm:grid-cols-2 lg:grid-cols-5">
          {trustItems.map((item, index) => {
            const content = (
              <>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <item.icon className="size-5" />
                </span>
                <span className="text-sm font-semibold leading-snug text-primary">{t(item.label)}</span>
              </>
            );
            return index === 2 ? (
              <a
                key={item.label.en}
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg px-3 py-4 transition-colors hover:bg-secondary/60"
              >
                {content}
              </a>
            ) : (
              <div key={item.label.en} className="flex items-center gap-3 px-3 py-4">
                {content}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
