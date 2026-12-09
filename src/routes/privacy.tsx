import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { privacySections } from "@/lib/legal-content";
export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "गोपनीयता धोरण | GavRan Farm Privacy Policy" },
    { name: "description", content: "How GavRan Farm handles reviews, accounts, browser storage and visitor analytics." },
    { property: "og:title", content: "GavRan Farm Privacy Policy" },
    { property: "og:description", content: "Privacy information for reviews, farm login, enquiries and visitor analytics." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }), component: PrivacyPage,
});
function PrivacyPage() { return <LegalPage title={{ mr: "गोपनीयता धोरण", en: "Privacy Policy" }} sections={privacySections} />; }
