import { ContactLinks } from "@/components/agri/ContactLinks";
import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";
import { THERMOCOL_INCUBATOR_MODELS } from "@/components/agri/IncubatorOrderDialog";
import { CHICK_BREEDS } from "@/components/agri/UpcomingChicksPreBooking";
import { PageBanner } from "@/components/site/PageBanner";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { products, ui } from "@/lib/content";
import { useLang, useT } from "@/lib/i18n";
import {
  FARM_ADDRESS,
  GOOGLE_MAPS_URL,
  OG_IMAGE_URL,
  SITE_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
  whatsappSupportMessage,
} from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "संपर्क | Contact GavRan Farm" },
      {
        name: "description",
        content: `GavRan Farm शी संपर्क साधा: ${FARM_ADDRESS.mr}. WhatsApp: +91 9185266472.`,
      },
      { property: "og:title", content: "Contact GavRan Farm" },
      {
        property: "og:description",
        content: `${FARM_ADDRESS.en}. WhatsApp +91 9185266472.`,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/contact` },
      { property: "og:image", content: OG_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
  }),
  component: ContactPage,
});

const enquiryProducts = [
  ...CHICK_BREEDS.map((b) => ({ id: b.id, name: b.title })),
  ...THERMOCOL_INCUBATOR_MODELS.map((m) => ({ id: m.id, name: m.title })),
  ...products
    .filter((item) => item.id === "desi-hens" || item.id === "desi-eggs")
    .map((item) => ({
      id: item.id,
      name: {
        mr: `${item.name.mr} (लवकरच येत आहे)`,
        hi: `${item.name.hi ?? item.name.mr} (जल्द आ रहा है)`,
        en: `${item.name.en} (Coming Soon)`,
      },
    })),
];

function ContactPage() {
  const t = useT();
  const { lang } = useLang();
  const [name, setName] = useState("");
  const [village, setVillage] = useState("");
  const [product, setProduct] = useState(enquiryProducts[0]?.id ?? "");
  const [message, setMessage] = useState("");

  const selectedProduct = enquiryProducts.find((x) => x.id === product);
  const enquiryText = [
    "नमस्कार GavRan Farm,",
    `फार्म पत्ता: ${FARM_ADDRESS.mr}`,
    name.trim() && `नाव: ${name.trim()}`,
    village.trim() && `गाव: ${village.trim()}`,
    selectedProduct && `उत्पादन: ${selectedProduct.name.mr} (${selectedProduct.name.en})`,
    message.trim() && `संदेश: ${message.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");
  const enquiryWhatsappUrl = whatsappLink(enquiryText);

  return (
    <>
      <PageBanner
        title={t({ mr: "संपर्क", hi: "संपर्क", en: "Contact" })}
        subtitle={t({
          mr: "आम्ही तुमच्या चौकशीची वाट पाहत आहोत!",
          hi: "हम आपकी पूछताछ का इंतज़ार कर रहे हैं!",
          en: "We look forward to hearing from you!",
        })}
      />
      <section className="warm-sand-canvas py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-[1fr_1.3fr] lg:px-6">
          <div className="space-y-4">
            <div className="rounded-3xl border border-[#D99B26] bg-[#F3EDE2] p-6 shadow-soft">
              <MapPin className="size-7 text-[#0D2B1D]" />
              <h3 className="mt-3 text-xl font-bold text-[#0D2B1D]">
                {t({ mr: "पत्ता", hi: "पता", en: "Address" })}
              </h3>
              <p className="mt-1 text-lg text-[#11291E]/85">{t(ui.address)}</p>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#0D2B1D]/20 bg-white px-4 py-2.5 text-sm font-bold text-[#0D2B1D] shadow-sm transition-colors hover:border-[#D99B26] hover:bg-[#FAF7F0]"
              >
                <MapPin className="size-4 text-[#8C6112]" />
                <span>
                  {t({
                    mr: "Google Maps वर रस्ता पहा",
                    hi: "Google Maps पर रास्ता देखें",
                    en: "Open in Google Maps",
                  })}
                </span>
                <ExternalLink className="size-3.5 text-[#11291E]/60" />
              </a>
            </div>
            <div className="rounded-3xl border border-[#D99B26] bg-[#F3EDE2] p-6 shadow-soft">
              <MessageCircle className="size-7 text-[#0D2B1D]" />
              <h3 className="mt-3 text-xl font-bold text-[#0D2B1D]">WhatsApp</h3>
              <p className="mt-1 text-lg font-medium text-[#11291E]/90 tabular-nums">
                {WHATSAPP_DISPLAY}
              </p>
              <p className="mt-0.5 text-xs text-[#11291E]/70">
                {t({
                  mr: "फक्त WhatsApp संदेश (थेट उत्तर)",
                  hi: "केवल WhatsApp संदेश (सीधा जवाब)",
                  en: "WhatsApp message support",
                })}
              </p>
              <Button asChild variant="whatsapp" size="xl" className="mt-4">
                <a
                  href={whatsappLink(whatsappSupportMessage(lang))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-5" /> {t(ui.whatsappEnquiry)}
                </a>
              </Button>
              <ContactLinks />
            </div>
          </div>

          <div className="space-y-5 rounded-[2rem] border border-[#D99B26] bg-[#0D2B1D] p-7 text-[#FAF7F0] shadow-lift md:p-9">
            <div>
              <h2 className="text-3xl font-bold text-white">
                {t({ mr: "चौकशी पाठवा", hi: "पूछताछ भेजें", en: "Send an Enquiry" })}
              </h2>
              <p className="mt-2 text-sm font-medium text-[#E8C57B]">
                GavRan Farm · {t(FARM_ADDRESS)}
              </p>
              <p className="mt-1 text-sm text-[#E8E4D9]/90 sm:text-base">
                {t({
                  mr: "माहिती भरा — तुमचा संदेश थेट WhatsApp वर उघडेल.",
                  hi: "जानकारी भरें — आपका संदेश सीधे WhatsApp पर खुलेगा।",
                  en: "Fill in the details — your message opens directly in WhatsApp.",
                })}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[#FAF7F0]">
                  {t({ mr: "तुमचे नाव", hi: "आपका नाम", en: "Your Name" })}
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  required
                  className="h-11 border-[#D99B26]/60 bg-[#FAF7F0] text-[#0D2B1D] placeholder:text-[#0D2B1D]/50 focus-visible:ring-[#D99B26]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="village" className="text-[#FAF7F0]">
                  {t({ mr: "गाव / शहर", hi: "गाँव / शहर", en: "Village / City" })}
                </Label>
                <Input
                  id="village"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  maxLength={80}
                  className="h-11 border-[#D99B26]/60 bg-[#FAF7F0] text-[#0D2B1D] placeholder:text-[#0D2B1D]/50 focus-visible:ring-[#D99B26]"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="product" className="text-[#FAF7F0]">
                {t({ mr: "उत्पादन", hi: "उत्पाद", en: "Product" })}
              </Label>
              <select
                id="product"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="h-11 w-full rounded-md border border-[#D99B26]/60 bg-[#FAF7F0] px-3 text-base text-[#0D2B1D] shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D99B26]"
              >
                {enquiryProducts.map((p) => (
                  <option key={p.id} value={p.id}>
                    {t(p.name)}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-[#FAF7F0]">
                {t({ mr: "संदेश", hi: "संदेश", en: "Message" })}
              </Label>
              <Textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={500}
                className="border-[#D99B26]/60 bg-[#FAF7F0] text-[#0D2B1D] placeholder:text-[#0D2B1D]/50 focus-visible:ring-[#D99B26]"
              />
            </div>
            <Button
              asChild
              size="xl"
              className="w-full rounded-xl border border-[#E8C57B]/70 bg-[#D99B26] font-bold text-[#0D2B1D] shadow-[0_12px_28px_-10px_rgba(200,150,62,0.55)] transition-all hover:bg-[#F4C95D]"
            >
              <a href={enquiryWhatsappUrl} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-5" />{" "}
                {t({ mr: "WhatsApp वर पाठवा", hi: "WhatsApp पर भेजें", en: "Send on WhatsApp" })}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
