import { LivingFarmPhoto, type LivingPhotoVariant } from "@/components/agri/LivingFarmPhoto";
import { Button } from "@/components/ui/button";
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
    <article className="card-lift-glow group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-2xl bg-[#122B22]">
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
        <Button asChild variant="whatsapp" size="lg" className="mt-3 h-auto min-h-10 w-full whitespace-normal px-3 py-2">
          <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-4" /> {t(ui.moreInfo)}
          </a>
        </Button>
      </div>
    </article>
  );
}
