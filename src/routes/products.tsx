import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/site/PageBanner";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/lib/content";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "उत्पादने | GavRan Farm Products — Coming Soon" },
      {
        name: "description",
        content:
          "देशी कोंबड्या, शुद्ध देशी अंडी (6 व 12 चा बॉक्स), 1 दिवस, 15 दिवस व 1 महिन्याची पिल्ले — लवकरच येत आहे.",
      },
      { property: "og:title", content: "GavRan Farm Products — Desi Chickens, Eggs & Chicks" },
      {
        property: "og:description",
        content: "Desi chickens, pure desi eggs and healthy chicks — coming soon. Enquire on WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const t = useT();
  return (
    <>
      <PageBanner
        title={t({ mr: "आमची उत्पादने", en: "Our Products" })}
        subtitle={t({
          mr: "सर्व उत्पादने लवकरच येत आहेत — आत्ताच WhatsApp वर चौकशी करा.",
          en: "All products are coming soon — enquire on WhatsApp today.",
        })}
      />
      <section className="bg-grain py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
