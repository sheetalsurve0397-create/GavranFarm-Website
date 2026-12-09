import { BookOpen, Headphones, Leaf, MonitorSmartphone, ShieldCheck, Sprout, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";
import farmPhoto from "@/assets/hero-desi-poultry.jpg";
import hensPhoto from "@/assets/product-desi-hens.jpg";
import chicksPhoto from "@/assets/product-chicks-1day.jpg";
import eggsPhoto from "@/assets/product-desi-eggs.jpg";

const heroSlides = [
  {
    id: "hero-desi-poultry",
    src: farmPhoto,
    alt: text(
      "निरोगी गावरान मोर, कोंबड्या आणि पिल्ले",
      "स्वस्थ देशी मुर्गा, मुर्गियाँ और चूज़े",
      "Healthy desi rooster, hens and chicks",
    ),
  },
  {
    id: "product-desi-hens",
    src: hensPhoto,
    alt: text(
      "मुक्त संचारातील अस्सल देशी कोंबड्या",
      "खुले मैदान में शुद्ध देशी मुर्गियाँ",
      "Authentic free-range desi hens",
    ),
  },
  {
    id: "product-chicks-1day",
    src: chicksPhoto,
    alt: text(
      "ब्रूडरमधील निरोगी गावरान पिल्ले",
      "ब्रूडर में स्वस्थ देशी चूज़े",
      "Healthy desi chicks in brooder",
    ),
  },
  {
    id: "product-desi-eggs",
    src: eggsPhoto,
    alt: text(
      "ताजी आणि पौष्टिक शुद्ध गावरान अंडी",
      "ताज़ा और पौष्टिक शुद्ध देशी अंडे",
      "Fresh and nutritious pure desi eggs",
    ),
  },
] as const;

const trustItems = [
  { icon: ShieldCheck, label: text("सुरक्षित डेटा व्यवस्थापन", "सुरक्षित डेटा प्रबंधन", "Secure data management") },
  { icon: TrendingUp, label: text("वाढती प्रगती", "व्यापार में बढ़ती प्रगति", "Growing farm progress") },
  { icon: Headphones, label: text("24x7 WhatsApp सपोर्ट", "24x7 WhatsApp सपोर्ट", "24x7 WhatsApp support") },
  { icon: MonitorSmartphone, label: text("मोबाईल व डेस्कटॉप", "मोबाइल व डेस्कटॉप", "Mobile & desktop ready") },
  { icon: BookOpen, label: text("सोप्या मराठीत मार्गदर्शन", "सरल भाषा में मार्गदर्शन", "Simple local guidance") },
  { icon: Leaf, label: text("नैसर्गिक पालन", "प्राकृतिक पालन", "Natural poultry care") },
];

export function HeroShowcase() {
  const t = useT();
  const { lang } = useLang();
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <>
      <section className="premium-hero farm-hero text-forest-foreground">
        {/* Full-Bleed Living Ken Burns Slideshow Background */}
        <div className="farm-hero-visual hero-slideshow" data-paused={paused}>
          {heroSlides.map((slide, index) => {
            const isActive = index === activeSlide;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ease-in-out ${
                  isActive ? "z-[1] opacity-100" : "z-0 opacity-0"
                }`}
              >
                <img
                  key={isActive ? `${slide.id}-active` : slide.id}
                  src={slide.src}
                  alt={t(slide.alt)}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : undefined}
                  decoding="async"
                  className={`h-full w-full object-cover object-[56%_30%] lg:object-[62%_35%] ${
                    isActive ? "hero-slide-zoom" : ""
                  }`}
                />
              </div>
            );
          })}

          <div className="living-sunlight-wash absolute inset-0 z-[2]" aria-hidden="true" />
          <div className="farm-hero-visual-shade z-[3]" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            aria-label={
              paused
                ? t(text("स्लाईडशो सुरू करा", "स्लाइडशो चलाएं", "Play slideshow"))
                : t(text("स्लाईडशो थांबवा", "स्लाइडशो रोकें", "Pause slideshow"))
            }
            className="absolute top-4 right-4 z-20 inline-flex h-9 items-center gap-1.5 rounded-full border border-gold/55 bg-forest-deep/80 px-3.5 text-xs font-bold text-gold shadow-soft backdrop-blur-sm transition-colors hover:bg-forest-deep hover:text-forest-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:top-5 sm:right-6"
          >
            <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
            <span className="sr-only">
              {paused
                ? t(text("सुरू करा", "चलाएं", "Play"))
                : t(text("थांबवा", "रोकें", "Pause"))}
            </span>
          </button>
        </div>

        {/* Bottom-Left Overlaid Copy over Dark Forest Green Gradient */}
        <div className="agri-wrap farm-hero-copy">
          <div className="animate-rise max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-forest-deep/70 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-xs sm:text-sm">
              <Sprout className="size-4" /> GavRan Farm · {t(text("स्मार्ट कुक्कुटपालन", "स्मार्ट पोल्ट्री", "Smart poultry"))}
            </p>
            <h1 className="mt-4 max-w-3xl text-[#FAF7F2] drop-shadow-sm [text-wrap:balance]">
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
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#FAF7F2]/90 sm:text-lg">
              {t(
                text(
                  "प्रगत तंत्रज्ञानाच्या मदतीने आपल्या गावरान फार्मचे स्मार्ट व्यवस्थापन करा आणि शुद्ध गावरान उत्पादने थेट ग्राहकांपर्यंत पोहोचवा.",
                  "आधुनिक तकनीक की मदद से अपने देशी फार्म का स्मार्ट प्रबंधन करें और शुद्ध देशी उत्पाद सीधे ग्राहकों तक पहुंचाएं।",
                  "Manage your desi farm smartly with modern technology and bring pure gavran produce directly to customers.",
                ),
              )}
            </p>
          </div>
        </div>
      </section>

      <section
        className="border-b border-[#E5DEC9] bg-[#FAF7F2] py-3.5 sm:py-4"
        aria-label={t(text("GavRan Farm विश्वास वैशिष्ट्ये", "GavRan Farm विश्वास विशेषताएं", "GavRan Farm trust features"))}
      >
        <div className="agri-wrap grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-2.5">
          {trustItems.map((item, index) => {
            const content = (
              <>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#E5DEC9] bg-[#FAF7F2] text-primary">
                  <item.icon className="size-4" />
                </span>
                <span className="text-xs font-semibold leading-tight text-primary sm:text-[13px]">{t(item.label)}</span>
              </>
            );
            return index === 2 ? (
              <a
                key={item.label.en}
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="card-lift-glow flex items-center gap-2 rounded-xl border border-[#E5DEC9] bg-card px-2.5 py-2 shadow-soft transition-colors hover:border-gold/60 sm:px-3"
              >
                {content}
              </a>
            ) : (
              <div
                key={item.label.en}
                className="flex items-center gap-2 rounded-xl border border-[#E5DEC9] bg-card px-2.5 py-2 shadow-soft sm:px-3"
              >
                {content}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
