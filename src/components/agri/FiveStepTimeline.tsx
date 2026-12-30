import { useEffect, useRef, useState } from "react";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const STEP_DELAYS = ["delay-0", "delay-100", "delay-200", "delay-300", "delay-[400ms]"] as const;

const steps = [
  {
    no: "01",
    title: text("अभ्यास आणि ज्ञान", "अध्ययन और ज्ञान", "Study & Knowledge"),
    desc: text(
      "15 धड्यांच्या मराठी ई-बुकमधून अचूक माहिती",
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
      className="farm-emerald-canvas agri-section scroll-mt-24 border-y border-[#F4C95D]/30 text-[#FAF7F0]"
    >
      <div className="agri-wrap" ref={containerRef}>
        <div className="mx-auto mb-6 max-w-2xl text-center sm:mb-7">
          <p className="agri-kicker text-[#F4C95D]">
            {t(text("टप्प्याटप्प्याने प्रगती", "चरण-दर-चरण प्रगति", "STEP-BY-STEP ROADMAP"))}
          </p>
          <h2 className="agri-title mt-1.5 text-[#FAF7F0] [text-wrap:balance]">
            {t(
              text(
                "शून्यापासून यशस्वी फार्मपर्यंत — 5 टप्पे",
                "शून्य से सफल फार्म तक — 5 चरण",
                "From Zero to a Thriving Farm — 5 Steps",
              ),
            )}
          </h2>
          <p className="mt-2 text-sm text-[#FAF7F0]/80 sm:text-base">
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
            className="pointer-events-none absolute top-7 right-[10%] left-[10%] hidden h-0.5 bg-[#FAF7F0]/15 lg:block"
          >
            <div
              className={cn(
                "h-full origin-left bg-[#F4C95D] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]",
                illuminated ? "scale-x-100" : "scale-x-0",
              )}
            />
          </div>

          <ol className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-5">
            {steps.map((step, index) => {
              const isFifth = index === steps.length - 1;
              return (
                <li
                  key={step.no}
                  className={cn(
                    "card-lift-glow relative flex flex-col rounded-2xl border bg-[#FAF7F0]/[0.06] p-4 backdrop-blur-xs shadow-[0_18px_38px_-14px_rgba(4,12,9,0.55)] transition-[opacity,transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-5",
                    illuminated
                      ? `translate-y-0 border-[#F4C95D]/45 opacity-100 ${STEP_DELAYS[index] ?? "delay-0"}`
                      : "translate-y-4 border-[#F4C95D]/25 opacity-90 delay-0",
                    isFifth &&
                      "col-span-2 text-center sm:items-center lg:col-span-1 lg:items-stretch lg:text-left",
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center justify-between gap-2.5",
                      isFifth && "w-full justify-center gap-3 lg:justify-between",
                    )}
                  >
                    <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-[#F4C95D] bg-[#F4C95D] font-display text-sm font-extrabold text-[#0D2B1D] shadow-sm tabular-nums sm:size-11">
                      {step.no}
                    </span>
                    <span className="text-xs font-bold text-[#F4C95D] tabular-nums">
                      {t(text("टप्पा", "चरण", "Step"))} {step.no}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug text-[#FFFFFF] sm:text-lg">
                    {t(step.title)}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#E8E4D9]/90 sm:text-sm">
                    {t(step.desc)}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
