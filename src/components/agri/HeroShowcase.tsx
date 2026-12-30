import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Leaf,
  MonitorSmartphone,
  ShieldCheck,
  Sprout,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import { whatsappLink, whatsappSupportMessage } from "@/lib/site";
import farmPhoto from "@/assets/hero-desi-poultry.jpg";
import chicksOneMonthPhoto from "@/assets/product-chicks-1month.jpg";

type HeroSlide = {
  id: string;
  src: string;
  containBackdrop?: boolean;
  imgClass: string;
  alt: ReturnType<typeof text>;
};

const heroSlides: readonly HeroSlide[] = [
  {
    id: "farm-sign-shed",
    src: "/assets/aistudio/IMG-20261210-WA0016_7a833e4f.jpg",
    imgClass: "object-cover object-center",
    alt: text(
      "GavRan Farm च्या लाकडी पाटीसमोर मोकळ्या शेतात चरणाऱ्या अस्सल देशी कोंबड्या आणि हवेशीर शेड",
      "GavRan Farm के लकड़ी के बोर्ड के सामने खुले मैदान में देशी मुर्गियाँ और हवादार शेड",
      "Free-range desi hens and ventilated shed beside the GavRan Farm wooden sign",
    ),
  },
  {
    id: "chicks-one-month",
    src: chicksOneMonthPhoto,
    imgClass: "object-cover object-[center_58%]",
    alt: text(
      "सकाळच्या कोवळ्या उन्हात मोकळ्या हिरव्यागार शेतात चरणारी १ महिन्याची निरोगी गावरान पिल्ले",
      "सुबह की धूप में खुले हरे-भरे खेत में चरते १ महीने के स्वस्थ देशी चूज़े",
      "Healthy 1-month-old desi chicks free-ranging in a sunlit green field",
    ),
  },
  {
    id: "hero-desi-poultry",
    src: farmPhoto,
    imgClass: "object-cover object-[56%_30%] lg:object-[62%_35%]",
    alt: text(
      "निरोगी गावरान कोंबडा, कोंबड्या आणि पिल्ले",
      "स्वस्थ देशी मुर्गा, मुर्गियाँ और चूज़े",
      "Healthy desi rooster, hens and chicks",
    ),
  },
];

const trustItems = [
  {
    icon: ShieldCheck,
    label: text("सुरक्षित डेटा व्यवस्थापन", "सुरक्षित डेटा प्रबंधन", "Secure data management"),
  },
  { icon: TrendingUp, label: text("वाढती प्रगती", "व्यापार में बढ़ती प्रगति", "Growing farm progress") },
  {
    icon: Headphones,
    label: text("24x7 WhatsApp सपोर्ट", "24x7 WhatsApp सपोर्ट", "24x7 WhatsApp support"),
  },
  {
    icon: MonitorSmartphone,
    label: text("मोबाईल व डेस्कटॉप", "मोबाइल व डेस्कटॉप", "Mobile & desktop ready"),
  },
  {
    icon: BookOpen,
    label: text("सोप्या मराठीत मार्गदर्शन", "सरल भाषा में मार्गदर्शन", "Simple local guidance"),
  },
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
                {slide.containBackdrop && (
                  <img
                    src={slide.src}
                    alt=""
                    aria-hidden="true"
                    className="hidden h-full w-full scale-110 object-cover opacity-50 blur-2xl md:block"
                  />
                )}
                <img
                  key={isActive ? `${slide.id}-active` : slide.id}
                  src={slide.src}
                  alt={t(slide.alt)}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : undefined}
                  decoding="async"
                  className={`relative z-[1] h-full w-full ${slide.imgClass} ${
                    isActive ? "hero-slide-zoom" : ""
                  }`}
                />
              </div>
            );
          })}

          <div className="living-sunlight-wash absolute inset-0 z-[2]" aria-hidden="true" />
          <div className="farm-hero-visual-shade z-[3]" aria-hidden="true" />

          <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 sm:top-5 sm:right-6 sm:gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
              }
              aria-label={t(text("मागील फोटो", "पिछली तस्वीर", "Previous slide"))}
              className="inline-flex size-8 items-center justify-center rounded-full border border-gold/45 bg-forest-deep/75 text-gold shadow-soft backdrop-blur-sm transition-colors hover:bg-forest-deep hover:text-forest-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:size-9"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev + 1) % heroSlides.length)}
              aria-label={t(text("पुढील फोटो", "अगली तस्वीर", "Next slide"))}
              className="inline-flex size-8 items-center justify-center rounded-full border border-gold/45 bg-forest-deep/75 text-gold shadow-soft backdrop-blur-sm transition-colors hover:bg-forest-deep hover:text-forest-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:size-9"
            >
              <ChevronRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              aria-label={
                paused
                  ? t(text("स्लाईडशो सुरू करा", "स्लाइडशो चलाएं", "Play slideshow"))
                  : t(text("स्लाईडशो थांबवा", "स्लाइडशो रोकें", "Pause slideshow"))
              }
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-gold/55 bg-forest-deep/80 px-2.5 text-[11px] font-bold text-gold shadow-soft backdrop-blur-sm transition-colors hover:bg-forest-deep hover:text-forest-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-9 sm:px-3.5 sm:text-xs"
            >
              <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
              <span className="sr-only">
                {paused ? t(text("सुरू करा", "चलाएं", "Play")) : t(text("थांबवा", "रोकें", "Pause"))}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom-Left Overlaid Copy over Dark Forest Green Gradient */}
        <div className="agri-wrap farm-hero-copy">
          <div className="animate-rise max-w-2xl">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-forest-deep/70 px-2.5 py-0.5 text-[11px] font-semibold text-gold backdrop-blur-xs sm:gap-2 sm:px-3 sm:py-1 sm:text-sm">
              <Sprout className="size-3.5 sm:size-4" /> GavRan Farm ·{" "}
              {t(text("स्मार्ट कुक्कुटपालन", "स्मार्ट पोल्ट्री", "Smart poultry"))}
            </p>
            <h1 className="mt-2.5 max-w-3xl text-[#FAF7F0] drop-shadow-sm [text-wrap:balance] sm:mt-4">
              {lang === "mr" ? (
                <>
                  गावरान कुक्कुटपालनाचा{" "}
                  <em className="not-italic text-gold">आधुनिक आणि पारदर्शक प्रवास.</em>
                </>
              ) : lang === "hi" ? (
                <>
                  देशी कुक्कुटपालन की <em className="not-italic text-gold">आधुनिक और पारदर्शी यात्रा।</em>
                </>
              ) : (
                <>
                  An honest, <em className="font-accent not-italic text-gold">modern</em> journey in
                  desi poultry.
                </>
              )}
            </h1>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#FAF7F0]/90 sm:mt-4 sm:text-lg">
              {t(
                text(
                  "प्रगत तंत्रज्ञानाच्या मदतीने आपल्या गावरान फार्मचे स्मार्ट व्यवस्थापन करा आणि शुद्ध गावरान उत्पादने थेट ग्राहकांपर्यंत पोहोचवा.",
                  "आधुनिक तकनीक की मदद से अपने देशी फार्म का स्मार्ट प्रबंधन करें और शुद्ध देशी उत्पाद सीधे ग्राहकों तक पहुंचाएं।",
                  "Manage your desi farm smartly with modern technology and bring pure gavran produce directly to customers.",
                ),
              )}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-4">
              <a
                href="#chicks-prebooking"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#F4C95D] px-4 text-xs font-extrabold text-[#0D2B1D] shadow-[0_12px_28px_-8px_rgba(244,201,93,0.45)] transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-11 sm:px-5 sm:text-sm"
              >
                <span>
                  {t(
                    text("पिल्ली व इंक्युबेटर बुक करा", "चूज़े व इनक्यूबेटर बुक करें", "Book Chicks & Incubators"),
                  )}
                </span>
                <ArrowRight className="size-4" />
              </a>

              <Link
                to="/plans"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#FAF7F0]/50 bg-[#0D2B1D]/60 px-4 text-xs font-bold text-[#FAF7F0] backdrop-blur-xs transition-colors hover:border-[#F4C95D] hover:bg-[#0D2B1D]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-11 sm:px-5 sm:text-sm"
              >
                <span>{t(text("PRO प्लॅन्स पहा", "PRO प्लान देखें", "Explore PRO Plans"))}</span>
                <ArrowRight className="size-4" />
              </Link>

              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label={t(text("स्लाईड निवडा", "स्लाइड चुनें", "Select slide"))}
              >
                {heroSlides.map((slide, index) => {
                  const isActive = index === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={t(
                        text(`स्लाईड ${index + 1}`, `स्लाइड ${index + 1}`, `Slide ${index + 1}`),
                      )}
                      onClick={() => setActiveSlide(index)}
                      className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                        isActive
                          ? "w-8 bg-[#F4C95D]"
                          : "w-2.5 bg-[#FAF7F0]/45 hover:bg-[#FAF7F0]/80"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-b border-[#E6DFD3] bg-[#FAF7F0] py-3.5 sm:py-4"
        aria-label={t(
          text(
            "GavRan Farm विश्वास वैशिष्ट्ये",
            "GavRan Farm विश्वास विशेषताएं",
            "GavRan Farm trust features",
          ),
        )}
      >
        <div className="agri-wrap grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-2.5">
          {trustItems.map((item, index) => {
            const content = (
              <>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#E6DFD3] bg-[#FAF7F0] text-primary">
                  <item.icon className="size-4" />
                </span>
                <span className="text-xs font-semibold leading-tight text-primary sm:text-[13px]">
                  {t(item.label)}
                </span>
              </>
            );
            return index === 2 ? (
              <a
                key={item.label.en}
                href={whatsappLink(whatsappSupportMessage(lang))}
                target="_blank"
                rel="noopener noreferrer"
                className="card-lift-glow flex items-center gap-2 rounded-xl border border-[#E6DFD3] bg-card px-2.5 py-2 shadow-soft transition-colors hover:border-gold/60 sm:px-3"
              >
                {content}
              </a>
            ) : (
              <div
                key={item.label.en}
                className="flex items-center gap-2 rounded-xl border border-[#E6DFD3] bg-card px-2.5 py-2 shadow-soft sm:px-3"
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
