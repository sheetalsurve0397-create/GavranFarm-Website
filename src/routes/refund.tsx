import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { refundSections } from "@/lib/legal-content";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/refund")({
  head: () => ({
    meta: [
      { title: "परतावा व रद्दीकरण धोरण | GavRan Farm Refund Policy" },
      {
        name: "description",
        content:
          "GavRan Farm मराठी ई-बुक (₹99) आणि स्मार्ट ट्रॅकर PRO प्लॅन्स (₹99 / ₹799) साठी डिजिटल डिलिव्हरी, रद्दीकरण व परतावा धोरण.",
      },
      { property: "og:title", content: "GavRan Farm Refund & Cancellation Policy" },
      {
        property: "og:description",
        content:
          "Digital delivery, cancellation, duplicate-payment and refund terms for the e-book and PRO plans.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/refund` },
      { property: "og:image", content: OG_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/refund` }],
  }),
  component: RefundPage,
});

function RefundPage() {
  return (
    <LegalPage
      title={{
        mr: "परतावा व रद्दीकरण धोरण",
        hi: "रिफंड और रद्दीकरण नीति",
        en: "Refund & Cancellation Policy",
      }}
      sections={refundSections}
    />
  );
}
