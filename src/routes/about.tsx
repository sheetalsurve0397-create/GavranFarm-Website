import { Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AboutShowcase } from "@/components/agri/AboutShowcase";
import { FaqList, SectionTitle } from "@/components/agri/Sections";
import { BackHomeBar } from "@/components/site/BackHomeBar";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { Reviews } from "@/components/site/Reviews";
import { faqs, text } from "@/lib/agri-content";
import { faqPageJsonLd } from "@/lib/seo";
import { useT } from "@/lib/i18n";
import { FARM_ADDRESS, OG_IMAGE_URL, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "आमच्याबद्दल | About GavRan Farm" },
      {
        name: "description",
        content: `${FARM_ADDRESS.mr} येथे देशी व मुक्त संचार पद्धतीने कोंबड्यांचे संगोपन — GavRan Farm ची कहाणी व व्हिजन.`,
      },
      { property: "og:title", content: "About GavRan Farm — Our Story & Vision" },
      {
        property: "og:description",
        content: `Free-range desi poultry at ${FARM_ADDRESS.en}. Healthy chickens, prosperous farmers.`,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/about` },
      { property: "og:image", content: OG_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqPageJsonLd(faqs)) }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const t = useT();

  return (
    <>
      <BackHomeBar dark />
      <AboutShowcase id="about-page" />
      <section
        id="reviews"
        className="scroll-mt-24 agri-section border-t border-[#E6DFD3] bg-[#F3EDE2]/60"
      >
        <RevealOnScroll className="agri-wrap">
          <Suspense fallback={null}>
            <Reviews />
          </Suspense>
        </RevealOnScroll>
      </section>
      <section className="agri-section border-t border-[#E6DFD3] bg-[#FAF7F0]">
        <RevealOnScroll className="agri-wrap max-w-4xl">
          <SectionTitle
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
    </>
  );
}
