import { EbookOffer } from "@/components/agri/EbookOffer";
import { createFileRoute } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { SectionTitle } from "@/components/agri/Sections";
import { chapters, text, pageHead } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import desiHensPhoto from "@/assets/hero-desi-poultry.jpg";

export const Route = createFileRoute("/guide")({
  head: () =>
    pageHead(
      "Poultry & App Guide",
      "A 50-chapter, 150+ page Marathi guide to desi poultry farming and using the GavRan Farm app.",
      "/guide",
    ),
  component: Guide,
});

function Guide() {
  const t = useT();
  return (
    <section className="agri-section">
      <div className="agri-wrap max-w-4xl">
        <div className="pt-2">
          <SectionTitle
            kicker={t(text("मार्गदर्शिका झलक", "मार्गदर्शिका झलक", "GUIDE PREVIEW"))}
            title={t(
              text(
                "संपूर्ण पोल्ट्री व ॲप मार्गदर्शिका",
                "संपूर्ण पोल्ट्री और ऐप मार्गदर्शिका",
                "The complete poultry & app guide",
              ),
            )}
          />
        </div>
        <EbookOffer />
        <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-primary">
          <span className="font-semibold text-muted-foreground">
            {t(
              text(
                "50 धड्यांपैकी पहिले 15 विषय झलक:",
                "50 अध्यायों में से पहले 15 विषय झलक:",
                "Preview of chapters 01–15 out of 50:",
              ),
            )}
          </span>
          {["01–05", "06–10", "11–15"].map((label, index) => (
            <a
              href={`#chapter-${index * 5 + 1}`}
              key={label}
              className="underline underline-offset-4"
            >
              {label}
            </a>
          ))}
        </div>
        <div className="space-y-5">
          {chapters.map((chapter, index) => {
            const isFreeSample = index === 0;
            return (
              <article
                key={chapter.title.en}
                id={`chapter-${index + 1}`}
                className="rounded-lg border border-border bg-card p-4 md:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold text-gold">
                    {String(index + 1).padStart(2, "0")}{" "}
                    {isFreeSample ? `· ${t(text("मोफत झलक", "मुफ़्त झलक", "Free Sample"))}` : ""}
                  </p>
                  {!isFreeSample && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-primary">
                      <Lock className="size-3.5 text-gold" />
                      {t(
                        text(
                          "ई-बुक खरेदी केल्यावर उघडेल",
                          "ई-बुक खरीदने पर खुलेगा",
                          "Locked · Purchase E-book",
                        ),
                      )}
                    </span>
                  )}
                </div>
                <h2 className="mt-1 text-2xl leading-snug text-primary">{t(chapter.title)}</h2>
                {isFreeSample ? (
                  <>
                    <img
                      src={desiHensPhoto}
                      alt={t(chapter.title)}
                      loading="lazy"
                      className="mt-4 aspect-[16/9] w-full rounded-lg border border-border object-cover"
                    />
                    <p className="mt-3 text-muted-foreground">{t(chapter.intro)}</p>
                    <ul className="mt-4 list-disc space-y-1 pl-5">
                      {chapter.points.map((point) => (
                        <li key={point.en}>{t(point)}</li>
                      ))}
                    </ul>
                    <p className="mt-4 rounded bg-secondary/60 p-3 text-sm font-semibold text-primary">
                      {t(chapter.task)}
                    </p>
                  </>
                ) : (
                  <p className="mt-3 text-sm text-muted-foreground">
                    {t(
                      text(
                        "हे प्रकरण वाचण्यासाठी वरील बटणावरून 50 धडे व 150+ पानांचे संपूर्ण ई-बुक — ₹99 (₹199 वर 50% OFF) खरेदी करा किंवा वार्षिक PRO प्लॅन (₹799 / वर्ष) घ्या.",
                        "यह अध्याय पढ़ने के लिए ऊपर दिए गए बटन से 50 अध्यायों और 150+ पेज की संपूर्ण ई-बुक — ₹99 (₹199 पर 50% OFF) खरीदें।",
                        "Purchase the full 50-chapter, 150+ page E-book — ₹99 (50% OFF on ₹199) above to unlock and read this chapter.",
                      ),
                    )}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
