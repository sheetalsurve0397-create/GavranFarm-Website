import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { termsSections } from "@/lib/legal-content";
export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "अटी व शर्ती | GavRan Farm Terms" },
    { name: "description", content: "Terms for GavRan Farm website enquiries, reviews and smart-app demo." },
    { property: "og:title", content: "GavRan Farm Terms & Conditions" },
    { property: "og:description", content: "Product enquiries, review moderation and smart-app information terms." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }), component: TermsPage,
});
function TermsPage() { return <LegalPage title={{ mr: "अटी व शर्ती", en: "Terms & Conditions" }} sections={termsSections} />; }
