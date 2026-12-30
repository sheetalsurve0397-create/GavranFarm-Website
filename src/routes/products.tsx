import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  IncubatorOrderDialog,
  THERMOCOL_INCUBATOR_MODELS,
  type IncubatorModelId,
} from "@/components/agri/IncubatorOrderDialog";
import {
  CHICK_BREEDS,
  ChickPreBookingDialog,
  type ChickBreedId,
} from "@/components/agri/UpcomingChicksPreBooking";
import { PageBanner } from "@/components/site/PageBanner";
import { ProductCard, type ShowcaseProduct } from "@/components/site/ProductCard";
import { products } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "उत्पादने व प्री-बुकिंग | GavRan Farm Products" },
      {
        name: "description",
        content:
          "सोनाली, कावेरी व प्युअर गावरान पिल्ले (१ दिवस, १५ दिवस, १ महिना), थर्माकोल इंक्युबेटर (६० व १२० अंडी क्षमता), देशी कोंबड्या आणि शुद्ध देशी अंडी — प्री-बुकिंग व ऑर्डर सुरू!",
      },
      { property: "og:title", content: "GavRan Farm Products — Chicks, Incubators & Desi Poultry" },
      {
        property: "og:description",
        content:
          "Quality vaccinated chicks (Sonali, Kaveri, Pure Gavran), 60 & 120 egg thermocol incubators, desi chickens and pure desi eggs.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/products` },
      { property: "og:image", content: OG_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/products` }],
  }),
  component: ProductsPage,
});

const allFarmProducts: ShowcaseProduct[] = [
  ...CHICK_BREEDS.map((breed) => ({
    id: breed.id,
    image: breed.image,
    name: breed.title,
    desc: breed.description,
    metaNote: breed.availability,
    breedId: breed.id,
    badgeTone: "green" as const,
    badge: {
      mr: "प्री-बुकिंग सुरू",
      hi: "प्री-बुकिंग शुरू",
      en: "Pre-Booking Open",
    },
  })),
  ...THERMOCOL_INCUBATOR_MODELS.map((model) => ({
    id: model.id,
    image: model.image,
    name: model.title,
    desc: model.description,
    metaNote: model.metaNote,
    incubatorModelId: model.modelId,
    badgeTone: "green" as const,
    badge: model.badge,
  })),
  ...products
    .filter((item) => item.id === "desi-hens" || item.id === "desi-eggs")
    .map((item) => ({
      ...item,
      badgeTone: "gold" as const,
      badge: {
        mr: "लवकरच येत आहे (Coming Soon)",
        hi: "जल्द आ रहा है (Coming Soon)",
        en: "Coming Soon",
      },
    })),
];

function ProductsPage() {
  const t = useT();
  const [preBookOpen, setPreBookOpen] = useState(false);
  const [incubatorOpen, setIncubatorOpen] = useState(false);
  const [selectedBreed, setSelectedBreed] = useState<ChickBreedId>("sonali");
  const [selectedIncubatorModel, setSelectedIncubatorModel] = useState<IncubatorModelId>("60_eggs");

  const handlePreBook = (breedId: ChickBreedId) => {
    setSelectedBreed(breedId);
    setPreBookOpen(true);
  };

  const handleOrderIncubator = (modelId: IncubatorModelId) => {
    setSelectedIncubatorModel(modelId);
    setIncubatorOpen(true);
  };

  return (
    <>
      <PageBanner
        title={t({
          mr: "प्रत्यक्ष फार्म उत्पादने व प्री-बुकिंग",
          hi: "प्रत्यक्ष फार्म उत्पाद व प्री-बुकिंग",
          en: "Farm Products & Pre-Booking",
        })}
        subtitle={t({
          mr: "पिल्ले प्री-बुकिंग आणि ६० / १२० अंडी थर्माकोल इंक्युबेटर ऑर्डर सुरू! देशी कोंबड्या व शुद्ध देशी अंडी लवकरच येत आहेत.",
          hi: "चूज़े प्री-बुकिंग और ६० / १२० अंडा थर्माकोल इनक्यूबेटर ऑर्डर शुरू! देशी मुर्गियाँ व शुद्ध देशी अंडे जल्द आ रहे हैं।",
          en: "Chicks pre-booking and 60 / 120 egg thermocol incubator orders are open! Desi chickens and pure eggs coming soon.",
        })}
      />
      <section className="warm-sand-canvas py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-6">
          {allFarmProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onPreBook={handlePreBook}
              onOrderIncubator={handleOrderIncubator}
            />
          ))}
        </div>
      </section>

      <ChickPreBookingDialog
        open={preBookOpen}
        onOpenChange={setPreBookOpen}
        initialBreed={selectedBreed}
      />
      <IncubatorOrderDialog
        open={incubatorOpen}
        onOpenChange={setIncubatorOpen}
        initialModel={selectedIncubatorModel}
      />
    </>
  );
}
