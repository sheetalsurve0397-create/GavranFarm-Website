import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { privacySections } from "@/lib/legal-content";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "गोपनीयता धोरण | GavRan Farm Privacy Policy" },
      {
        name: "description",
        content:
          "How GavRan Farm handles reviews, accounts, browser storage and visitor analytics.",
      },
      { property: "og:title", content: "GavRan Farm Privacy Policy" },
      {
        property: "og:description",
        content: "Privacy information for reviews, farm login, enquiries and visitor analytics.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/privacy` },
      { property: "og:image", content: OG_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacy` }],
  }),
  component: PrivacyPage,
});
function PrivacyPage() {
  return (
    <LegalPage title={{ mr: "गोपनीयता धोरण", en: "Privacy Policy" }} sections={privacySections} />
  );
}
