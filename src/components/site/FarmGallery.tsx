import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { gallery } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { SectionHeading } from "./PageBanner";

export function FarmGallery() {
  const t = useT();
  return <div>
    <SectionHeading title={t({ mr: "आमच्या फार्मची झलक", en: "A Glimpse of Farm Life" })} />
    <Carousel opts={{ loop: true }} aria-label={t({ mr: "फार्म फोटो", en: "Farm photos" })}>
      <CarouselContent>{gallery.map((photo) => <CarouselItem key={photo.image}>
        <figure><img src={photo.image} alt={t(photo.caption)} loading="lazy" className="aspect-[16/9] w-full rounded-lg object-contain bg-secondary" /><figcaption className="mt-3 text-center text-muted-foreground">{t(photo.caption)}</figcaption></figure>
      </CarouselItem>)}</CarouselContent>
      <div className="mt-4 flex justify-center gap-3">
        <CarouselPrevious className="static size-11 translate-y-0" aria-label={t({ mr: "मागचा फोटो", en: "Previous photo" })} />
        <CarouselNext className="static size-11 translate-y-0" aria-label={t({ mr: "पुढचा फोटो", en: "Next photo" })} />
      </div>
    </Carousel>
  </div>;
}
