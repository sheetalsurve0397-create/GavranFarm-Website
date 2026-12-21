import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { LivingFarmPhoto, type LivingPhotoVariant } from "@/components/agri/LivingFarmPhoto";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import type { Product } from "@/lib/content";
import { ui } from "@/lib/content";
import { useLang, useT } from "@/lib/i18n";
import { productInquiryMessage, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

function productVariant(id: string): LivingPhotoVariant {
  if (id === "chicks-1-day" || id === "chicks-15-day") return "brooder";
  if (id === "chicks-1-month") return "chicks";
  if (id === "desi-eggs") return "eggs";
  return "hens";
}

export function ProductCard({ product }: { product: Product }) {
  const t = useT();
  const { lang } = useLang();
  const msg = productInquiryMessage(product.name, lang);
  return (
    <article className="card-lift-glow group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-2xl bg-[#0D2B1D]">
        <LivingFarmPhoto
          src={product.image}
          alt={product.name.en}
          variant={productVariant(product.id)}
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 z-10 rounded-full bg-gold px-3 py-1 text-xs font-bold text-gold-foreground shadow-soft">
          {t({ mr: "लवकरच येत आहे (Coming Soon)", hi: "जल्द आ रहा है", en: "Coming Soon" })}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-xl text-soil">{t(product.name)}</h3>
        <p className="flex-1 text-muted-foreground">{t(product.desc)}</p>
        <Button
          asChild
          variant="whatsapp"
          size="lg"
          className="mt-3 h-auto min-h-10 w-full whitespace-normal px-3 py-2"
        >
          <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-4" /> {t(ui.moreInfo)}
          </a>
        </Button>
      </div>
    </article>
  );
}

export function UpcomingProductsCarousel({ products }: { products: Product[] }) {
  const t = useT();
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused || hovered) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      api.scrollNext();
    }, 3000);
    return () => window.clearInterval(id);
  }, [api, paused, hovered]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      <Carousel
        setApi={setApi}
        opts={{ align: "start", loop: true }}
        className="w-full"
        aria-label={t({
          mr: "आगामी फार्म उत्पादने स्लाईडर",
          hi: "आगामी फार्म उत्पाद स्लाइडर",
          en: "Upcoming farm products showcase",
        })}
      >
        <CarouselContent className="-ml-5">
          {products.map((product) => (
            <CarouselItem key={product.id} className="pl-5 sm:basis-1/2 lg:basis-1/3">
              <ProductCard product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label={t({ mr: "उत्पादन निवडा", en: "Select product slide" })}
          >
            {products.map((product, index) => {
              const active = index === selectedIndex;
              return (
                <button
                  key={product.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={t(product.name)}
                  onClick={() => api?.scrollTo(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    active ? "w-7 bg-primary" : "w-2.5 bg-border hover:bg-primary/40"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              className="h-9 gap-1.5 bg-card text-xs"
            >
              {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
              {paused
                ? t({ mr: "पुढे चालवा", hi: "चलाएं", en: "Resume" })
                : t({ mr: "थांबवा", hi: "रोकें", en: "Pause" })}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => api?.scrollPrev()}
              aria-label={t({ mr: "मागील उत्पादन", en: "Previous product" })}
              className="size-9 bg-card"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => api?.scrollNext()}
              aria-label={t({ mr: "पुढील उत्पादन", en: "Next product" })}
              className="size-9 bg-card"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </Carousel>
    </div>
  );
}
