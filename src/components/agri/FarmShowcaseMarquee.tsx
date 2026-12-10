import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";

type GalleryItem =
  | {
      id: string;
      kind: "image";
      src: string;
      hd?: boolean;
      containBackdrop?: boolean;
      objectPosClass?: string;
      badgeKind: "farm" | "ebook";
      badge: ReturnType<typeof text>;
      title: ReturnType<typeof text>;
      subtitle: ReturnType<typeof text>;
    }
  | {
      id: string;
      kind: "dashboard";
      badgeKind: "farm" | "ebook";
      badge: ReturnType<typeof text>;
      title: ReturnType<typeof text>;
      subtitle: ReturnType<typeof text>;
    };

const galleryItems: readonly GalleryItem[] = [
  {
    id: "ebook",
    kind: "image",
    src: "/assets/aistudio/file_0000000086908211a64ccbcdb0f72060_68984535.png",
    containBackdrop: true,
    badgeKind: "ebook",
    badge: text("ई-बुक मार्गदर्शन", "ई-बुक मार्गदर्शन", "E-book Guide"),
    title: text("गावरान कुक्कुटपालन ई-बुक", "देशी पोल्ट्री ई-बुक", "Gavran Poultry E-book"),
    subtitle: text("15 धडे · 50 पाने — ₹99 (₹199 वर 50% OFF)", "15 अध्याय · 50 पेज — ₹99 (₹199 पर 50% OFF)", "15 chapters · 50 pages — ₹99 (50% OFF on ₹199)"),
  },
  {
    id: "farm-board-shed",
    kind: "image",
    src: "/assets/aistudio/IMG-20261210-WA0016_7a833e4f.jpg",
    hd: true,
    containBackdrop: true,
    badgeKind: "farm",
    badge: text("प्रत्यक्ष फार्म झलक", "वास्तविक फार्म झलक", "Real Farm Photo"),
    title: text("GavRan Farm लाकडी बोर्ड व शेड", "GavRan Farm लकड़ी का बोर्ड व शेड", "GavRan Farm Sign & Shed"),
    subtitle: text("हवेशीर शेड आणि मुक्तसंचार गावरान कोंबड्या", "हवादार शेड और मुक्त-संचार देशी मुर्गियाँ", "Ventilated shed with free-range desi flock"),
  },
  {
    id: "board-growing-chicks",
    kind: "image",
    src: "/assets/aistudio/IMG-20261210-WA0013_395d08dc.jpg",
    hd: true,
    objectPosClass: "object-[58%_center]",
    badgeKind: "farm",
    badge: text("प्रत्यक्ष फार्म झलक", "वास्तविक फार्म झलक", "Real Farm Photo"),
    title: text("GavRan Farm बोर्डजवळ वाढणारी पिल्ले", "GavRan Farm बोर्ड के पास बढ़ते चूज़े", "Growing Chicks by GavRan Sign"),
    subtitle: text("लाकडी बोर्डजवळ दाणे खाणारी चपळ गावरान पिल्ले", "लकड़ी के बोर्ड के पास दाना खाते सक्रिय चूज़े", "Active native chicks feeding by the wooden sign"),
  },
  {
    id: "hand-chicks-pair",
    kind: "image",
    src: "/assets/aistudio/IMG-20261210-WA0008_8edf1bef.jpg",
    hd: true,
    badgeKind: "farm",
    badge: text("प्रत्यक्ष फार्म झलक", "वास्तविक फार्म झलक", "Real Farm Photo"),
    title: text("हातावरील १ दिवसाची गावरान पिल्ले", "हाथ में 1 दिन के देशी चूज़े", "Day-Old Chicks in Hand"),
    subtitle: text("ताज्या उबवणीतून निघालेली निरोगी पिल्लांची जोडी", "ताज़ी हैचिंग से निकले स्वस्थ चूज़ों की जोड़ी", "Healthy newly hatched golden & black chicks"),
  },
  {
    id: "chicks",
    kind: "image",
    src: "/assets/aistudio/IMG-20261210-WA0006_fca6aea9.jpg",
    hd: true,
    badgeKind: "farm",
    badge: text("प्रत्यक्ष फार्म झलक", "वास्तविक फार्म झलक", "Real Farm Photo"),
    title: text("गोल ब्रूडरमधील पिल्ले", "गोल ब्रूडर में चूज़े", "Chicks in Round Brooder"),
    subtitle: text("बल्बच्या उबदार प्रकाशात वाढणारी सुरुवातीची पिल्ले", "बल्ब की गर्माहट में पलते शुरुआती चूज़े", "Warm & healthy early brooder care under heat bulbs"),
  },
  {
    id: "perch-chicks",
    kind: "image",
    src: "/assets/aistudio/IMG-20261210-WA0007_7221f5fa.jpg",
    hd: true,
    badgeKind: "farm",
    badge: text("प्रत्यक्ष फार्म झलक", "वास्तविक फार्म झलक", "Real Farm Photo"),
    title: text("काठीवर बसलेली पिल्ले", "लकड़ी पर बैठे चूज़े", "Chicks Perched on Wood"),
    subtitle: text("चपळ आणि निरोगी गावरान पिल्लांची जोडी", "सक्रिय और स्वस्थ देशी चूज़ों की जोड़ी", "Active & healthy golden and black chicks"),
  },
  {
    id: "hatcher-chicks",
    kind: "image",
    src: "/assets/aistudio/IMG-20261210-WA0017_4b3726b4.jpg",
    hd: true,
    badgeKind: "farm",
    badge: text("प्रत्यक्ष फार्म झलक", "वास्तविक फार्म झलक", "Real Farm Photo"),
    title: text("हॅचरीमधील नवजात पिल्ले व अंडी", "हैचरी में नवजात चूज़े व अंडे", "Newly Hatched Chicks & Eggs"),
    subtitle: text("घरगुती उबवणीतून जन्मलेली पिल्ले व शुद्ध गावरान अंडी", "घरेलू हैचिंग से निकले चूज़े व शुद्ध देशी अंडे", "Fresh hatch beside pure desi eggs"),
  },
  {
    id: "straw-chicks",
    kind: "image",
    src: "/assets/aistudio/IMG-20261210-WA0009_6431b42e.jpg",
    hd: true,
    badgeKind: "farm",
    badge: text("प्रत्यक्ष फार्म झलक", "वास्तविक फार्म झलक", "Real Farm Photo"),
    title: text("पिल्लांचे खाद्य व पाणी", "चूज़ों का दाना व पानी", "Chick Starter & Care"),
    subtitle: text("स्वच्छ भुसा बेडिंग आणि संतुलित दाणा", "साफ़ बिछावन और संतुलित दाना", "Clean litter, starter feed & waterer"),
  },
  {
    id: "dashboard",
    kind: "dashboard",
    badgeKind: "farm",
    badge: text("फार्म झलक", "फार्म झलक", "Farm Glimpse"),
    title: text("स्मार्ट ॲप डॅशबोर्ड", "स्मार्ट ऐप डैशबोर्ड", "Smart App Dashboard"),
    subtitle: text("अंडी, खाद्य व नफा-तोटा एका नजरेत", "अंडे, फ़ीड और लाभ-हानि एक नज़र में", "Eggs, feed & profit at a glance"),
  },
];

function GalleryCard({ item }: { item: GalleryItem }) {
  const t = useT();

  const badgeEl = (
    <span
      className={`absolute top-3 left-3 z-10 rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-soft ${
        item.badgeKind === "ebook"
          ? "bg-gold text-gold-foreground"
          : "border border-gold/45 bg-forest-deep/85 text-gold backdrop-blur-xs"
      }`}
    >
      {t(item.badge)}
    </span>
  );

  return (
    <article className="card-lift-glow flex w-[252px] shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft sm:w-[276px]">
      {item.kind === "image" ? (
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-2xl bg-[#122B22]">
          {badgeEl}
          {item.containBackdrop && (
            <img
              src={item.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-xl"
            />
          )}
          <div className={`relative z-[1] h-full w-full ${item.hd ? "living-kenburns" : ""}`}>
            <div className={`h-full w-full ${item.hd ? "living-organic-motion" : ""}`}>
              <img
                src={item.src}
                alt={t(item.title)}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={`h-full w-full ${item.containBackdrop ? "object-contain p-2" : `object-cover ${item.objectPosClass ?? "object-center"}`} ${item.hd ? "hd-chick-photo" : ""}`}
              />
            </div>
          </div>
          {item.hd && (
            <div className="hd-chick-vignette absolute inset-0 z-[2]" aria-hidden="true" />
          )}
          {item.id === "chicks" && (
            <div className="living-brooder-glow absolute inset-0 z-[2]" aria-hidden="true" />
          )}
        </div>
      ) : (
        <div className="relative flex aspect-[4/5] w-full flex-col justify-between rounded-t-2xl bg-forest p-4 pt-12 text-forest-foreground">
          {badgeEl}
          <div className="flex items-center justify-between border-b border-forest-foreground/15 pb-2.5">
            <span className="text-xs font-bold text-gold">GavRan Farm · Smart Tracker</span>
            <span className="text-[11px] text-forest-foreground/70 tabular-nums">Live Demo</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-forest-foreground/15 bg-forest-foreground/5 p-2.5">
              <p className="text-[11px] text-forest-foreground/70">
                {t(text("आजची अंडी", "आज के अंडे", "Today's Eggs"))}
              </p>
              <p className="mt-0.5 text-lg font-bold text-gold tabular-nums">148</p>
            </div>
            <div className="rounded-lg border border-forest-foreground/15 bg-forest-foreground/5 p-2.5">
              <p className="text-[11px] text-forest-foreground/70">
                {t(text("एकूण पक्षी", "कुल पक्षी", "Total Birds"))}
              </p>
              <p className="mt-0.5 text-lg font-bold text-forest-foreground tabular-nums">250</p>
            </div>
          </div>
          <div className="flex items-end gap-1.5 pt-1" aria-hidden="true">
            {[52, 68, 60, 76, 70, 88, 96].map((h, i) => (
              <span
                key={i}
                style={{ height: `${Math.round(h * 0.36)}px` }}
                className={i === 6 ? "flex-1 rounded-t bg-gold" : "flex-1 rounded-t bg-forest-foreground/30"}
              />
            ))}
          </div>
        </div>
      )}

      <div className="p-4">
        <h3 className="text-base font-bold text-primary">{t(item.title)}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{t(item.subtitle)}</p>
      </div>
    </article>
  );
}

export function FarmShowcaseMarquee() {
  const t = useT();
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="gallery-marquee"
      className="agri-section scroll-mt-24 overflow-hidden border-b border-border bg-background"
    >
      <RevealOnScroll className="agri-wrap">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4 sm:mb-6">
          <div className="max-w-2xl">
            <p className="agri-kicker">
              {t(text("प्रत्यक्ष फार्म व डिजिटल साधने", "वास्तविक फार्म व डिजिटल उपकरण", "FARM & DIGITAL PREVIEW"))}
            </p>
            <h2 className="agri-title mt-1.5 [text-wrap:balance]">
              {t(text("फार्म व ई-बुक झलक", "फार्म व ई-बुक झलक", "Farm & E-book Showcase"))}
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              {t(
                text(
                  "शेतातील गावरान कोंबड्या, हवेशीर शेड, पिल्ले, ताजी अंडी आणि स्मार्ट डॅशबोर्डची झलक.",
                  "खेत की देशी मुर्गियाँ, हवादार शेड, चूज़े, ताज़ा अंडे और स्मार्ट डैशबोर्ड की झलक।",
                  "A glimpse of free-range hens, ventilated housing, chicks, fresh eggs, and the smart dashboard.",
                ),
              )}
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            className="shrink-0 whitespace-nowrap bg-card"
          >
            {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
            {paused
              ? t(text("पुढे चालवा", "चलाएं", "Resume"))
              : t(text("थांबवा", "रोकें", "Pause"))}
          </Button>
        </div>
      </RevealOnScroll>

      <div className="marquee-viewport w-full overflow-hidden py-2">
        <div className="marquee-track gap-5 px-4" data-paused={paused}>
          {galleryItems.map((item) => (
            <GalleryCard key={`a-${item.id}`} item={item} />
          ))}
          <div className="flex gap-5" aria-hidden="true">
            {galleryItems.map((item) => (
              <GalleryCard key={`b-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
