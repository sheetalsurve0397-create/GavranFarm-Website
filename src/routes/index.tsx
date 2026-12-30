import { Suspense } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { HeroShowcase } from "@/components/agri/HeroShowcase";
import { FiveStepTimeline } from "@/components/agri/FiveStepTimeline";
import { FaqList, SectionTitle } from "@/components/agri/Sections";
import { ThreePillarsSection } from "@/components/agri/ThreePillarsSection";
import { UpcomingChicksPreBooking } from "@/components/agri/UpcomingChicksPreBooking";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { Reviews } from "@/components/site/Reviews";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "GavRan Farm | गावरान कुक्कुटपालन मार्गदर्शन, लसीकरण वेळापत्रक व स्मार्ट फार्म ॲप (महाराष्ट्र)",
      },
      {
        name: "description",
        content:
          "महाराष्ट्रातील गावरान कुक्कुटपालनासाठी मार्गदर्शन, लसीकरण नियोजन आणि स्मार्ट फार्म ॲप. 15 धडे व 50 पानांचे ई-बुक ₹99, PRO प्लॅन्स ₹99/महिना व ₹799/वर्ष.",
      },
      {
        property: "og:title",
        content:
          "GavRan Farm | गावरान कुक्कुटपालन मार्गदर्शन, लसीकरण वेळापत्रक व स्मार्ट फार्म ॲप (महाराष्ट्र)",
      },
      {
        property: "og:description",
        content:
          "गावरान कुक्कुटपालन मार्गदर्शन आणि स्मार्ट फार्म व्यवस्थापन. वार्षिक ₹799 प्लॅनसोबत ₹99 चे 15-धड्यांचे, 50 पानांचे ई-बुक मोफत.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: OG_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  component: Home,
});

function Home() {
  const t = useT();
  return (
    <>
      <HeroShowcase />
      <ThreePillarsSection />
      <UpcomingChicksPreBooking />
      <FiveStepTimeline />
      <section className="warm-sand-canvas agri-section border-b border-[#E6DFD3]">
        <RevealOnScroll className="agri-wrap">
          <Suspense fallback={null}>
            <Reviews />
          </Suspense>
        </RevealOnScroll>
      </section>
      <section className="agri-section border-b border-[#E6DFD3] bg-[#FAF7F0]">
        <RevealOnScroll className="agri-wrap max-w-4xl">
          <SectionTitle
            kicker={t(text("मदत व मार्गदर्शन", "मदद व मार्गदर्शन", "HELP & GUIDANCE"))}
            title={t(
              text(
                "तुमचे प्रश्न. स्पष्ट उत्तरे.",
                "आपके सवाल। स्पष्ट जवाब।",
                "Your questions. Clear answers.",
              ),
            )}
          />
          <FaqList />
        </RevealOnScroll>
      </section>
      <section className="agri-section bg-[#FAF7F0]">
        <RevealOnScroll className="agri-wrap">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#F4C95D]/45 bg-[#0D2B1D] p-6 text-[#FAF7F0] shadow-lift sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-[#F4C95D]/50 bg-[#16422D] px-3 py-1 text-xs font-bold text-[#F4C95D]">
                {t(
                  text(
                    "👑 स्मार्ट ट्रॅकर · PRO प्लॅन्स",
                    "👑 स्मार्ट ट्रैकर · PRO प्लान",
                    "👑 Smart Tracker · PRO Plans",
                  ),
                )}
              </span>
              <h2 className="mt-3 text-2xl leading-snug font-bold text-[#FAF7F0] sm:text-3xl [text-wrap:balance]">
                {t(
                  text(
                    "मोफत प्लॅन कायमस्वरूपी — किंवा PRO सह अमर्यादित सुविधा घ्या",
                    "मुफ़्त प्लान हमेशा उपलब्ध — या PRO के साथ असीमित सुविधाएं पाएं",
                    "Free plan forever — or unlock unlimited power with PRO",
                  ),
                )}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#FAF7F0]/85 sm:text-base">
                {t(
                  text(
                    "मासिक ₹99 किंवा वार्षिक ₹799 (₹99 चे 15-धड्यांचे मराठी ई-बुक पूर्णपणे मोफत!). 6 प्रमुख विभाग, थेट डॅशबोर्ड झलक आणि Free vs PRO तुलना पहा.",
                    "मासिक ₹99 या वार्षिक ₹799 (₹99 की 15-अध्याय मराठी ई-बुक बिल्कुल मुफ़्त!). 6 प्रमुख विभाग, डैशबोर्ड झलक और Free vs PRO तुलना देखें।",
                    "Monthly ₹99 or Annual ₹799 (₹99 15-chapter Marathi e-book free!). Explore all 6 modules, live preview and Free vs PRO comparison.",
                  ),
                )}
              </p>
            </div>
            <Link
              to="/plans"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F4C95D] px-6 text-sm font-bold whitespace-nowrap text-[#0D2B1D] shadow-soft transition-all hover:brightness-105 sm:text-base"
            >
              <span>
                {t(
                  text(
                    "PRO प्लॅन्स आणि तुलना पहा",
                    "PRO प्लान और तुलना देखें",
                    "View PRO Plans & Comparison",
                  ),
                )}
              </span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </RevealOnScroll>
      </section>
    </>
  );
}
