import { ContactLinks } from "@/components/agri/ContactLinks";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LogIn, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { PageBanner } from "@/components/site/PageBanner";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { products, ui } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { FARM_ADDRESS, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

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
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const t = useT();
  const [name, setName] = useState("");
  const [village, setVillage] = useState("");
  const [product, setProduct] = useState(products[0]?.id ?? "");
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const p = products.find((x) => x.id === product);
    const text = [
      "नमस्कार GavRan Farm,",
      `फार्म पत्ता: ${FARM_ADDRESS.mr}`,
      name && `नाव: ${name}`,
      village && `गाव: ${village}`,
      p && `उत्पादन: ${p.name.mr} (${p.name.en})`,
      message && `संदेश: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageBanner
        title={t({ mr: "संपर्क", en: "Contact" })}
        subtitle={t({ mr: "आम्ही तुमच्या चौकशीची वाट पाहत आहोत!", en: "We look forward to hearing from you!" })}
      />
      <section className="bg-[#FAF7F2] py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-[1fr_1.3fr] lg:px-6">
          <div className="space-y-4">
            <div className="rounded-3xl border border-[#C8963E] bg-[#F4EFE6] p-6 shadow-soft">
              <MapPin className="size-7 text-[#1B4332]" />
              <h3 className="mt-3 text-xl font-bold text-[#1B4332]">{t({ mr: "पत्ता", en: "Address" })}</h3>
              <p className="mt-1 text-lg text-[#1B2E24]/85">{t(ui.address)}</p>
            </div>
            <div className="rounded-3xl border border-[#C8963E] bg-[#F4EFE6] p-6 shadow-soft">
              <Phone className="size-7 text-[#1B4332]" />
              <h3 className="mt-3 text-xl font-bold text-[#1B4332]">WhatsApp</h3>
              <p className="mt-1 text-lg font-medium text-[#1B2E24]/90 tabular-nums">{WHATSAPP_DISPLAY}</p>
              <Button asChild variant="whatsapp" size="xl" className="mt-4">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-5" /> {t(ui.whatsappEnquiry)}
                </a>
              </Button>
              <ContactLinks />
            </div>
            <div className="rounded-3xl border border-[#C8963E] bg-[#1B4332] p-6 text-[#FAF7F2] shadow-soft">
              <h3 className="text-xl font-bold text-[#E8C57B]">{t({ mr: "शेतकरी आहात?", en: "Are you a farmer?" })}</h3>
              <p className="mt-1 text-[#E8E4D9]">
                {t({ mr: "GavRan Farm स्मार्ट अ‍ॅपमध्ये लॉगिन करा.", en: "Log in to the GavRan Farm smart app." })}
              </p>
              <Button asChild variant="gold" size="xl" className="mt-4 bg-[#C8963E] text-[#122B22] hover:bg-[#D9A74A]">
                <Link to="/dashboard">
                  <LogIn /> {t(ui.farmLogin)}
                </Link>
              </Button>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="space-y-5 rounded-[2rem] border border-[#C8963E] bg-[#122B22] p-7 text-[#FAF7F2] shadow-lift md:p-9"
          >
            <div>
              <h2 className="text-3xl font-bold text-white">{t({ mr: "चौकशी पाठवा", en: "Send an Enquiry" })}</h2>
              <p className="mt-2 text-sm font-medium text-[#E8C57B]">GavRan Farm · {t(FARM_ADDRESS)}</p>
              <p className="mt-1 text-sm text-[#E8E4D9]/90 sm:text-base">
                {t({
                  mr: "माहिती भरा — तुमचा संदेश थेट WhatsApp वर उघडेल.",
                  en: "Fill in the details — your message opens directly in WhatsApp.",
                })}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[#FAF7F2]">
                  {t({ mr: "तुमचे नाव", en: "Your Name" })}
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  required
                  className="h-11 border-[#C8963E]/60 bg-[#FAF7F2] text-[#122B22] placeholder:text-[#122B22]/50 focus-visible:ring-[#C8963E]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="village" className="text-[#FAF7F2]">
                  {t({ mr: "गाव / शहर", en: "Village / City" })}
                </Label>
                <Input
                  id="village"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  maxLength={80}
                  className="h-11 border-[#C8963E]/60 bg-[#FAF7F2] text-[#122B22] placeholder:text-[#122B22]/50 focus-visible:ring-[#C8963E]"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="product" className="text-[#FAF7F2]">
                {t({ mr: "उत्पादन", en: "Product" })}
              </Label>
              <select
                id="product"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="h-11 w-full rounded-md border border-[#C8963E]/60 bg-[#FAF7F2] px-3 text-base text-[#122B22] shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8963E]"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {t(p.name)}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-[#FAF7F2]">
                {t({ mr: "संदेश", en: "Message" })}
              </Label>
              <Textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={500}
                className="border-[#C8963E]/60 bg-[#FAF7F2] text-[#122B22] placeholder:text-[#122B22]/50 focus-visible:ring-[#C8963E]"
              />
            </div>
            <Button
              type="submit"
              size="xl"
              className="w-full rounded-xl border border-[#E8C57B]/70 bg-[#C8963E] font-bold text-[#122B22] shadow-[0_12px_28px_-10px_rgba(200,150,62,0.55)] transition-all hover:bg-[#D9A74A]"
            >
              <WhatsAppIcon className="size-5" /> {t({ mr: "WhatsApp वर पाठवा", en: "Send on WhatsApp" })}
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
