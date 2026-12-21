import { createFileRoute } from "@tanstack/react-router";
import { SectionTitle, FaqList } from "@/components/agri/Sections";
import { faqs, text, pageHead } from "@/lib/agri-content";
import { faqPageJsonLd } from "@/lib/seo";
import { useT } from "@/lib/i18n";
export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead(
      "FAQs",
      "Common questions about GavRan Farm, the smart farm app and upcoming farm products.",
      "/faq",
      [{ type: "application/ld+json", children: JSON.stringify(faqPageJsonLd(faqs)) }],
    ),
  component: Faq,
});
function Faq() {
  const t = useT();
  return (
    <section className="agri-section">
      <div className="agri-wrap max-w-4xl">
        <SectionTitle
          title={t(
            text("तुमचे प्रश्न. स्पष्ट उत्तरे.", "आपके सवाल। स्पष्ट जवाब।", "Your questions. Clear answers."),
          )}
        />
        <FaqList />
      </div>
    </section>
  );
}
