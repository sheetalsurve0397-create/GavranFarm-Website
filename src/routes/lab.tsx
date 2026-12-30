import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  IncubatorOrderDialog,
  THERMOCOL_INCUBATOR_MODELS,
  type IncubatorModelId,
} from "@/components/agri/IncubatorOrderDialog";
import { Journey, SectionTitle } from "@/components/agri/Sections";
import {
  CHICK_BREEDS,
  ChickPreBookingDialog,
  type ChickBreedId,
} from "@/components/agri/UpcomingChicksPreBooking";
import { BackHomeBar } from "@/components/site/BackHomeBar";
import { UpcomingProductsCarousel, type ShowcaseProduct } from "@/components/site/ProductCard";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { pageHead, text } from "@/lib/agri-content";
import { products } from "@/lib/content";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/lab")({
  head: () =>
    pageHead(
      "फार्म लॅब | GavRan Farm Research & Chicks Pre-Booking",
      "वाडीकोतावडे, पाटण, सातारा येथील प्रत्यक्ष गावरान कुक्कुटपालन अभ्यास, पिल्ली प्री-बुकिंग व थर्माकोल इंक्युबेटर.",
      "/lab",
    ),
  component: Lab,
});

const farmProduceSlides: ShowcaseProduct[] = [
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

function Lab() {
  const t = useT();
  const [modalOpen, setModalOpen] = useState(false);
  const [incubatorOpen, setIncubatorOpen] = useState(false);
  const [selectedBreed, setSelectedBreed] = useState<ChickBreedId>("sonali");
  const [selectedIncubatorModel, setSelectedIncubatorModel] = useState<IncubatorModelId>("60_eggs");

  const handlePreBook = (breedId: ChickBreedId) => {
    setSelectedBreed(breedId);
    setModalOpen(true);
  };

  const handleOrderIncubator = (modelId: IncubatorModelId) => {
    setSelectedIncubatorModel(modelId);
    setIncubatorOpen(true);
  };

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
                "🐣 प्रत्यक्ष फार्म उत्पादने — पिल्ली प्री-बुकिंग सुरू!",
                "🐣 प्रत्यक्ष फार्म उत्पाद — चूज़े प्री-बुकिंग शुरू!",
                "🐣 Real Farm Products — Chicks Pre-Booking Open!",
              ),
            )}
            description={t(
              text(
                "खात्रीशीर व लसीकरण केलेली दर्जेदार पिल्ली (१ दिवसाची, १५ दिवसांची आणि १ महिन्याची) आगाऊ नोंदणी करून मिळवा. (किमान ऑर्डर: ५० पिल्ले)",
                "विश्वसनीय और टीकाकृत गुणवत्ता वाले चूज़े (१ दिन, १५ दिन और १ महीने के) पहले से बुक करके प्राप्त करें। (न्यूनतम ऑर्डर: ५० चूज़े)",
                "Reserve assured, vaccinated quality chicks (1 day, 15 days, and 1 month old) ahead of hatch day. (Minimum order: 50 chicks)",
              ),
            )}
          />
          <UpcomingProductsCarousel
            products={farmProduceSlides}
            onPreBook={handlePreBook}
            onOrderIncubator={handleOrderIncubator}
          />
        </RevealOnScroll>
      </section>

      <ChickPreBookingDialog
        open={modalOpen}
        onOpenChange={setModalOpen}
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
