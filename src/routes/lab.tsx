import { createFileRoute } from "@tanstack/react-router";
import { Journey, SectionTitle } from "@/components/agri/Sections";
import { BackHomeBar } from "@/components/site/BackHomeBar";
import { UpcomingProductsCarousel } from "@/components/site/ProductCard";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { pageHead, text } from "@/lib/agri-content";
import { products } from "@/lib/content";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/lab")({
  head: () =>
    pageHead(
      "फार्म लॅब | GavRan Farm Research & Upcoming Products",
      "वाडीकोतावडे, पाटण, सातारा येथील प्रत्यक्ष गावरान कुक्कुटपालन अभ्यास व आगामी फार्म उत्पादने.",
      "/lab",
    ),
  component: Lab,
});

function Lab() {
  const t = useT();
  return (
    <>
      <BackHomeBar />
      <section className="agri-section border-b border-[#E6DFD3] bg-[#FAF7F0]">
        <RevealOnScroll className="agri-wrap">
          <Journey />
        </RevealOnScroll>
      </section>
      <section id="upcoming-products" className="agri-section scroll-mt-24 bg-[#FAF7F0]">
        <RevealOnScroll className="agri-wrap">
          <SectionTitle
            kicker={t(
              text(
                "अभ्यासातून प्रत्यक्ष फार्मकडे",
                "अध्ययन से वास्तविक फार्म तक",
                "FROM RESEARCH TO THE FARM",
              ),
            )}
            title={t(
              text(
                "आगामी प्रकल्प — प्रत्यक्ष फार्म उत्पादने",
                "आगामी परियोजना — फार्म उत्पाद",
                "Upcoming projects — real farm products",
              ),
            )}
            description={t(
              text(
                "देशी कोंबड्या, शुद्ध अंडी आणि निरोगी पिल्ले. सर्व उत्पादने लवकरच येत आहेत.",
                "देशी मुर्गियाँ, शुद्ध अंडे और स्वस्थ चूज़े। सभी उत्पाद जल्द आएंगे।",
                "Desi chickens, pure eggs and healthy chicks. All products are coming soon.",
              ),
            )}
          />
          <UpcomingProductsCarousel products={products} />
        </RevealOnScroll>
      </section>
    </>
  );
}
