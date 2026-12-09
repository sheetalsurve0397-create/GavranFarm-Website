import { useEffect, useRef, useState } from "react";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const steps = [
  {
    no: "01",
    title: text("अभ्यास आणि ज्ञान", "अध्ययन और ज्ञान", "Study & Knowledge"),
    desc: text(
      "१५ धड्यांच्या मराठी ई-बुकमधून अचूक माहिती",
      "15 अध्यायों की ई-बुक से सटीक जानकारी",
      "Accurate guidance from the 15-chapter Marathi e-book",
    ),
  },
  {
    no: "02",
    title: text("शेड आणि पिल्ले", "शेड और चूज़े", "Shed & Chicks"),
    desc: text(
      "कमी खर्चात शेड आणि निरोगी देशी पिल्लांची निवड",
      "कम लागत में शेड और स्वस्थ देशी चूज़ों का चयन",
      "Low-cost ventilated shed & healthy desi chick selection",
    ),
  },
  {
    no: "03",
    title: text("लसीकरण आणि काळजी", "टीकाकरण और देखभाल", "Vaccination & Care"),
    desc: text(
      "वेळेवर लसीकरण आणि हर्बल औषधोपचार",
      "समय पर टीकाकरण और हर्बल देखभाल",
      "Timely vaccination schedules & herbal preventive care",
    ),
  },
  {
    no: "04",
    title: text("स्मार्ट नोंदी", "स्मार्ट रिकॉर्ड", "Smart Records"),
    desc: text(
      "GavRan Farm ॲपवर रोजच्या अंडी, खाद्य व खर्चाचा हिशोब",
      "GavRan Farm ऐप पर रोज के अंडे, फ़ीड और खर्च का हिसाब",
      "Daily egg, feed & expense tracking in the GavRan Farm app",
    ),
  },
  {
    no: "05",
    title: text("शाश्वत नफा", "स्थायी लाभ", "Sustainable Profit"),
    desc: text(
      "थेट विक्री आणि पारदर्शक नफा-तोटा रिपोर्ट",
      "सीधी बिक्री और पारदर्शी लाभ-हानि रिपोर्ट",
      "Direct customer sales & transparent profit-loss reports",
    ),
  },
] as const;

export function FiveStepTimeline() {
  const t = useT();
  const containerRef = useRef<HTMLDivElement>(null);
  const [illuminated, setIlluminated] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setIlluminated(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      setIlluminated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIlluminated(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="timeline"
      className="agri-section scroll-mt-24 border-b border-border bg-background"
    >
      <div className="agri-wrap" ref={containerRef}>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="agri-kicker">
            {t(text("टप्प्याटप्प्याने प्रगती", "चरण-दर-चरण प्रगति", "STEP-BY-STEP ROADMAP"))}
          </p>
          <h2 className="agri-title mt-2 [text-wrap:balance]">
            {t(
              text(
                "शून्यापासून यशस्वी फार्मपर्यंत — ५ टप्पे",
                "शून्य से सफल फार्म तक — 5 चरण",
                "From Zero to a Thriving Farm — 5 Steps",
              ),
            )}
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            {t(
              text(
                "योग्य ज्ञानापासून थेट नफ्यापर्यंतचा व्यावहारिक आणि पारदर्शक प्रवास.",
                "सही ज्ञान से सीधे लाभ तक की व्यावहारिक और पारदर्शी यात्रा।",
                "A practical, transparent path from foundational knowledge to steady returns.",
              ),
            )}
          </p>
        </div>

        <div className="relative">
          {/* Connecting progress line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-[10%] left-[10%] hidden h-0.5 bg-border lg:block"
          >
            <div
              className={cn(
                "h-full origin-left bg-gold transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]",
                illuminated ? "scale-x-100" : "scale-x-0",
              )}
            />
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <li
                key={step.no}
                style={{ transitionDelay: illuminated ? `${index * 110}ms` : "0ms" }}
                className={cn(
                  "card-lift-glow relative flex flex-col rounded-xl border bg-card p-5 shadow-soft transition-[opacity,transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  illuminated
                    ? "translate-y-0 border-gold/40 opacity-100"
                    : "translate-y-4 border-border opacity-90",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border-2 font-display text-sm font-extrabold tabular-nums transition-colors duration-500",
                      illuminated
                        ? "border-gold bg-primary text-primary-foreground shadow-sm"
                        : "border-border bg-secondary text-primary",
                    )}
                  >
                    {step.no}
                  </span>
                  <span className="text-xs font-bold text-gold tabular-nums">
                    {t(text("टप्पा", "चरण", "Step"))} {step.no}
                  </span>
                </div>

                <h3 className="mt-4 text-lg leading-snug text-primary">{t(step.title)}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {t(step.desc)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
