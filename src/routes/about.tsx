import { FARM_ADDRESS } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { Eye, Sprout, ShieldCheck, ScanEye } from "lucide-react";
import { FarmGallery } from "@/components/site/FarmGallery";
import { AppPromo } from "@/components/site/AppPromo";
import { Features } from "@/components/site/Features";
import { PageBanner, SectionHeading } from "@/components/site/PageBanner";
import { about, ui, approach, missionVision } from "@/lib/content";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "आमच्याबद्दल | About GavRan Farm" },
      {
        name: "description",
        content:
          `${FARM_ADDRESS.mr} येथे देशी व मुक्त संचार पद्धतीने कोंबड्यांचे संगोपन — GavRan Farm ची कहाणी व व्हिजन.`,
      },
      { property: "og:title", content: "About GavRan Farm — Our Story & Vision" },
      {
        property: "og:description",
        content: `Free-range desi poultry at ${FARM_ADDRESS.en}. Healthy chickens, prosperous farmers.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const t = useT();
  const icons = { simple: Sprout, clear: ScanEye, trust: ShieldCheck };
  return <>
    <PageBanner title={t({ mr: "आमच्याबद्दल", en: "About Us" })} subtitle={t(ui.address)} />
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6">
      <p className="font-bold text-primary">GavRan Farm · Desi • Fresh • Healthy</p>
      <h1 className="mt-3 max-w-3xl text-3xl text-primary md:text-4xl">{t(about.title)}</h1>
      <div className="mt-6 grid gap-6 text-lg leading-relaxed md:grid-cols-2"><p>{t(about.intro)}</p><p>{t(about.purpose)}</p></div>
      <div className="mt-14"><FarmGallery /></div>
    </section>
    <section className="bg-secondary/60 py-16"><div className="mx-auto max-w-7xl px-4 lg:px-6">
      <SectionHeading title="GavRan Farm Team" />
      <div className="grid items-center gap-8 md:grid-cols-[240px_1fr]">
        <img src="/assets/aistudio/IMG-20261210-WA0000_94f3d0b5.jpg" alt="GavRan Farm Team" width="240" height="260" className="mx-auto h-60 w-52 rounded-2xl border-2 border-gold/45 object-cover object-[50%_25%] shadow-soft" loading="lazy" />
        <div><p className="font-bold text-primary">GavRan Farm Team</p><p className="mt-3 text-lg">{t({ mr: "गावरान कुक्कुटपालन आणि शेतकऱ्यांसाठी सोप्या तंत्रज्ञानाच्या ध्यासातून उभा राहिलेला उपक्रम.", en: "An initiative driven by a passion for desi poultry and simple technology for farmers." })}</p><blockquote className="mt-6 border-l-4 border-gold pl-5 font-accent text-xl leading-relaxed text-primary">“{t(about.founderQuote)}”</blockquote></div>
      </div>
    </div></section>
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6">
      <SectionHeading title={t({ mr: "आमचे ध्येय आणि दूरदृष्टी", en: "Our Mission & Vision" })} />
      <div className="grid gap-6 md:grid-cols-2">{missionVision.map((item, i) => <article key={item.no} className={i === 0 ? "rounded-lg border border-border bg-card p-8" : "rounded-lg bg-primary p-8 text-primary-foreground"}><span className={i === 0 ? "font-display text-4xl text-soil" : "font-display text-4xl text-gold"}>{item.no}</span><h2 className="mt-4 text-2xl">{t(item.title)}</h2><p className="mt-3 text-lg leading-relaxed">{t(item.desc)}</p></article>)}</div>
      <div className="mt-16"><SectionHeading title={t({ mr: "आमचा दृष्टिकोन", en: "Our Approach" })} /><div className="grid gap-6 md:grid-cols-3">{approach.map((item) => { const Icon = icons[item.icon]; return <article key={item.icon} className="rounded-lg border border-border bg-card p-6"><Icon className="size-8 text-primary" /><h3 className="mt-4 text-xl text-primary">{t(item.title)}</h3><p className="mt-2 text-muted-foreground">{t(item.desc)}</p></article>; })}</div></div>
    </section>
    <AppPromo />
  </>;
}
