import { ArrowRight, Check, MapPin, Package } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import {
  FRESH_ORDER_PACKS,
  WHATSAPP_DISPLAY,
  freshEggsOrderMessage,
  whatsappLink,
  type FreshOrderPack,
} from "@/lib/site";
import { cn } from "@/lib/utils";

export function FreshEggsOrderSection() {
  const t = useT();
  const { lang } = useLang();
  const [village, setVillage] = useState("");
  const [selectedPackId, setSelectedPackId] = useState<FreshOrderPack["id"]>("eggs-12");
  const [villageError, setVillageError] = useState<string | null>(null);
  const villageInputRef = useRef<HTMLInputElement>(null);

  const selectedPack: FreshOrderPack =
    FRESH_ORDER_PACKS.find((pack) => pack.id === selectedPackId) ?? {
      id: "eggs-12",
      label: { mr: "12 अंडी", hi: "12 अंडे", en: "12 Eggs" },
      detail: { mr: "कुटुंब पॅक", hi: "फैमिली पैक", en: "Family pack" },
    };

  const trimmedVillage = village.trim();
  const previewMessage = freshEggsOrderMessage(
    selectedPack.label,
    trimmedVillage || t(text("तुमचे गाव / परिसर", "आपका गाँव / क्षेत्र", "Your village / area")),
    lang,
  );
  const orderHref = whatsappLink(freshEggsOrderMessage(selectedPack.label, trimmedVillage, lang));

  const handleOrderClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!trimmedVillage) {
      e.preventDefault();
      setVillageError(
        t(
          text(
            "कृपया आधी तुमचे गाव किंवा परिसर टाइप करा.",
            "कृपया पहले अपना गाँव या क्षेत्र लिखें।",
            "Please enter your village or area first.",
          ),
        ),
      );
      villageInputRef.current?.focus();
      return;
    }
    setVillageError(null);
  };

  return (
    <section
      id="fresh-eggs"
      className="agri-section scroll-mt-24 border-b border-[#E5DEC9] bg-[#FAF7F2]"
    >
      <RevealOnScroll className="agri-wrap">
        <div className="mb-9 max-w-2xl">
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <p className="agri-kicker">
              {t(
                text(
                  "थेट फार्मवरून शुद्ध अंडी व कोंबड्या",
                  "सीधे फार्म से शुद्ध अंडे और मुर्गियाँ",
                  "FRESH FROM THE FARM",
                ),
              )}
            </p>
            <span className="inline-flex items-center rounded-full border border-gold/50 bg-gold/15 px-3 py-0.5 text-xs font-bold text-primary">
              {t(
                text(
                  "आगाऊ नोंदणी / WhatsApp चौकशी (लवकरच उपलब्ध)",
                  "अग्रिम पंजीकरण / WhatsApp पूछताछ (जल्द उपलब्ध)",
                  "Advance Booking / WhatsApp Enquiry (Coming Soon)",
                ),
              )}
            </span>
          </div>
          <h2 className="agri-title [text-wrap:balance]">
            {t(
              text(
                "ताजी गावरान अंडी — 3 टप्प्यांत सोपी WhatsApp ऑर्डर",
                "ताज़ा देशी अंडे — 3 चरणों में आसान WhatsApp ऑर्डर",
                "Fresh Gavran Eggs — Easy 3-Step WhatsApp Order",
              ),
            )}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t(
              text(
                "देशी कोंबड्या व ताजी गावरान अंडी लवकरच उपलब्ध होत आहेत. तुमचे गाव आणि पॅक निवडा — आगाऊ नोंदणी / WhatsApp चौकशी एका क्लिकवर पाठवा.",
                "देशी मुर्गियाँ और ताज़ा अंडे जल्द उपलब्ध हो रहे हैं। अपना गाँव और पैक चुनें — अग्रिम पंजीकरण / WhatsApp पूछताछ एक क्लिक में भेजें।",
                "Desi hens and fresh eggs are coming soon. Enter your village and pick a pack to send an advance enquiry on WhatsApp in one tap.",
              ),
            )}
          </p>
        </div>

        <div className="card-lift-glow rounded-xl border border-border bg-card p-6 shadow-lift sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-10">
            {/* Step 1: Village / Area */}
            <div className="flex flex-col justify-between space-y-4">
              <div>
                <p className="text-xs font-bold text-gold tabular-nums">
                  01 · {t(text("टप्पा पहिला", "पहला चरण", "STEP ONE"))}
                </p>
                <Label
                  htmlFor="order-village"
                  className="mt-2 block font-display text-xl font-bold text-primary"
                >
                  {t(text("आपले गाव / परिसर टाइप करा", "अपना गाँव / क्षेत्र लिखें", "Enter your village / area"))}
                </Label>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {t(
                    text(
                      "वाडीकोतावडे, पाटण व स्थानिक परिसरात मोफत डिलिव्हरी किंवा फार्म पिकअप.",
                      "वाडीकोतावडे, पाटण और स्थानीय क्षेत्र में मुफ़्त डिलीवरी या फार्म पिकअप।",
                      "Free local delivery around Wadikotawade, Patan or direct farm pickup.",
                    ),
                  )}
                </p>
              </div>

              <div className="space-y-2">
                <div className="relative">
                  <MapPin className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    ref={villageInputRef}
                    id="order-village"
                    type="text"
                    maxLength={100}
                    value={village}
                    onChange={(e) => {
                      setVillage(e.target.value);
                      if (villageError && e.target.value.trim()) setVillageError(null);
                    }}
                    placeholder={t(
                      text(
                        "उदा. वाडीकोतावडे, पाटण, कराड...",
                        "उदा. वाडीकोतावडे, पाटण, कराड...",
                        "e.g. Wadikotawade, Patan, Karad...",
                      ),
                    )}
                    className="h-12 pl-9 text-base"
                    aria-invalid={Boolean(villageError)}
                    aria-describedby={villageError ? "order-village-error" : undefined}
                  />
                </div>
                {villageError && (
                  <p id="order-village-error" role="alert" className="text-sm font-semibold text-destructive">
                    {villageError}
                  </p>
                )}
              </div>
            </div>

            {/* Step 2: Pack Selector */}
            <div className="flex flex-col justify-between space-y-4 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <p className="text-xs font-bold text-gold tabular-nums">
                  02 · {t(text("टप्पा दुसरा", "दूसरा चरण", "STEP TWO"))}
                </p>
                <p className="mt-2 font-display text-xl font-bold text-primary">
                  {t(text("पॅक निवडा", "पैक चुनें", "Select your pack"))}
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {t(
                    text(
                      "अंडी पॅक किंवा अस्सल मुक्त संचार गावरान कोंबडी निवडा.",
                      "अंडे का पैक या शुद्ध देशी मुर्गी चुनें।",
                      "Choose an egg pack or free-range desi hen.",
                    ),
                  )}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3" role="group" aria-label={t(text("पॅक निवडा", "पैक चुनें", "Select pack"))}>
                {FRESH_ORDER_PACKS.map((pack) => {
                  const active = pack.id === selectedPackId;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedPackId(pack.id)}
                      className={cn(
                        "flex cursor-pointer flex-col items-start rounded-lg border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        active
                          ? "border-primary bg-secondary text-primary shadow-sm"
                          : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-muted/50",
                      )}
                    >
                      <span className="flex w-full items-center justify-between gap-2">
                        <span className="font-bold whitespace-nowrap tabular-nums">{t(pack.label)}</span>
                        {active ? (
                          <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                        ) : (
                          <Package className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                        )}
                      </span>
                      <span className="mt-1 text-xs text-muted-foreground">{t(pack.detail)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Preview & Send on WhatsApp */}
            <div className="flex flex-col justify-between space-y-4 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <p className="text-xs font-bold text-gold tabular-nums">
                  03 · {t(text("टप्पा तिसरा", "तीसरा चरण", "STEP THREE"))}
                </p>
                <p className="mt-2 font-display text-xl font-bold text-primary">
                  {t(text("ऑर्डर सारांश व WhatsApp", "ऑर्डर सारांश व WhatsApp", "Review & send on WhatsApp"))}
                </p>
                <p className="mt-2 whitespace-pre-line rounded-lg border border-border bg-muted/60 p-3.5 text-xs leading-relaxed text-foreground">
                  {previewMessage}
                </p>
              </div>

              <div className="space-y-2.5">
                <Button asChild variant="whatsapp" size="xl" className="w-full justify-center whitespace-nowrap">
                  <a
                    href={orderHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleOrderClick}
                  >
                    <WhatsAppIcon className="size-5 shrink-0" />
                    <span>{t(text("WhatsApp वर ऑर्डर पाठवा →", "WhatsApp पर ऑर्डर भेजें →", "Send Order on WhatsApp →"))}</span>
                    <ArrowRight className="hidden" aria-hidden="true" />
                  </a>
                </Button>
                <p className="text-center text-xs text-muted-foreground tabular-nums">
                  {t(text("थेट फार्म WhatsApp:", "सीधा फार्म WhatsApp:", "Direct farm WhatsApp:"))} {WHATSAPP_DISPLAY}
                </p>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
