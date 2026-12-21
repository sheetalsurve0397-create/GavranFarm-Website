import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  Sprout,
  Egg,
  Package,
  Users,
  Camera,
  FlaskConical,
  Check,
  MessageCircle,
  Syringe,
  Wallet,
  LayoutDashboard,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLang, useT } from "@/lib/i18n";
import { text, featureItems, faqs } from "@/lib/agri-content";
import { FARM_ADDRESS, FARM_OFFER, whatsappLink } from "@/lib/site";
import { ComboPlans } from "./ComboPlans";

export function SectionTitle({
  kicker,
  title,
  description,
}: {
  kicker?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-6 max-w-2xl">
      {kicker && <p className="agri-kicker mb-1.5">{kicker}</p>}
      <h2 className="agri-title">{title}</h2>
      {description && (
        <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
export function LivePreview() {
  const t = useT();
  const { lang } = useLang();
  const [period, setPeriod] = useState<"week" | "previous">("week");
  const [selected, setSelected] = useState(6);
  const values =
    period === "week" ? [112, 124, 119, 132, 128, 141, 148] : [98, 108, 114, 110, 120, 124, 128];
  const labels =
    lang === "en"
      ? ["M", "T", "W", "T", "F", "S", "S"]
      : lang === "hi"
        ? ["सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि", "रवि"]
        : ["सोम", "मंगळ", "बुध", "गुरु", "शुक्र", "शनि", "रवि"];
  const stats = [
    { icon: Users, label: text("एकूण पक्षी", "कुल पक्षी", "Total birds"), value: "250" },
    { icon: Egg, label: text("आजची अंडी", "आज के अंडे", "Today’s eggs"), value: "148" },
    {
      icon: Sprout,
      label: text("इनक्युबेटर बॅच", "इनक्यूबेटर बैच", "Incubator batch"),
      value: t(text("18वा दिवस", "18वां दिन", "Day 18")),
    },
    { icon: Package, label: text("खाद्य शिल्लक", "फ़ीड शेष", "Feed remaining"), value: "380 kg" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-[#D99B26] bg-[#F3EDE2] shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D99B26]/30 px-4 py-2.5">
        <span className="text-sm font-bold text-[#0D2B1D]">
          GavRan Farm <span className="font-normal">Live Preview</span>
        </span>
        <span className="text-xs font-medium text-[#0D2B1D]/75">
          {t(text("नमुना डेटा", "नमूना डेटा", "Sample data"))}
        </span>
      </div>
      <div className="grid grid-cols-2">
        {stats.map((s, i) => (
          <div key={s.label.en} className="border-b border-[#D99B26]/25 px-4 py-3 odd:border-r">
            <div className="flex items-center gap-1.5">
              <s.icon className="size-3.5 shrink-0 text-[#D99B26]" />
              <p className="text-xs text-[#11291E]/75">{t(s.label)}</p>
            </div>
            <p className="mt-0.5 text-xl font-bold text-[#0D2B1D] tabular-nums">{s.value}</p>
            {i === 2 && (
              <p className="text-[11px] text-[#11291E]/70">
                {t(text("90% यशस्वी · नमुना", "90% सफल · नमूना", "90% success · sample"))}
              </p>
            )}
          </div>
        ))}
      </div>
      <div className="p-4">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#0D2B1D]">
            {t(text("आठवड्याचे अंडी उत्पादन", "साप्ताहिक अंडा उत्पादन", "Weekly egg production"))}
          </h3>
          <select
            aria-label={t(text("आठवडा निवडा", "सप्ताह चुनें", "Select week"))}
            value={period}
            onChange={(e) => {
              setPeriod(e.target.value === "week" ? "week" : "previous");
              setSelected(6);
            }}
            className="rounded border border-[#D99B26]/45 bg-[#FAF7F0] px-2 py-0.5 text-xs text-[#0D2B1D]"
          >
            <option value="week">{t(text("हा आठवडा", "यह सप्ताह", "This week"))}</option>
            <option value="previous">{t(text("मागील आठवडा", "पिछला सप्ताह", "Last week"))}</option>
          </select>
        </div>
        <div className="grid grid-cols-7 items-end gap-2 sm:gap-2.5">
          {values.map((v, i) => (
            <div className="flex flex-col items-center justify-end gap-1" key={i}>
              <Button
                variant="ghost"
                aria-label={`${labels[i]}: ${v}`}
                onClick={() => setSelected(i)}
                className="flex h-20 w-full items-end p-0 hover:bg-[#D99B26]/15"
              >
                <span
                  className={`w-full rounded-t transition-all duration-300 ${selected === i ? "bg-[#D99B26]" : "bg-[#0D2B1D]"}`}
                  style={{ height: `${Math.round(v / 2.2)}px` }}
                />
              </Button>
              <span className="text-[11px] font-medium text-[#11291E]/75">{labels[i]}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex justify-between border-t border-[#D99B26]/25 pt-2 text-xs sm:text-sm">
          <span className="text-[#11291E]/80 tabular-nums">
            {labels[selected]} · {values[selected]} {t(text("अंडी", "अंडे", "eggs"))}
          </span>
          <span className="font-bold text-[#0D2B1D] tabular-nums">
            {values.reduce((a, b) => a + b, 0)} {t(text("एकूण", "कुल", "total"))}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-[#D99B26]/30 bg-[#E9E1D2]/70 px-4 py-2 text-xs text-[#0D2B1D]">
        <Check className="size-3.5 shrink-0 text-[#D99B26]" />
        {t(
          text(
            "नमुना आकडे · प्रत्यक्ष फार्मचे निकाल नाहीत",
            "नमूना आंकड़े · वास्तविक फार्म के परिणाम नहीं",
            "Illustrative figures · not real farm results",
          ),
        )}
      </div>
    </div>
  );
}
export function FeatureGrid() {
  const t = useT();
  const icons = [Users, Egg, Package, Wallet, Syringe, LayoutDashboard];
  const categories = [
    text("बॅच", "बैच", "Batches"),
    text("अंडी", "अंडे", "Eggs"),
    text("खाद्य", "फ़ीड", "Feed"),
    text("हिशोब", "हिसाब", "Accounts"),
    text("आरोग्य", "स्वास्थ्य", "Health"),
    text("आढावा", "अवलोकन", "Overview"),
  ];
  return (
    <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
      {featureItems.map(([title, desc], i) => {
        const Icon = icons[i] ?? Users;
        return (
          <article
            key={title.en}
            className="card-lift-glow relative flex flex-col justify-between rounded-xl border border-[#D99B26] bg-[#0D2B1D] p-4 text-[#FAF7F0] shadow-soft sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex size-9 items-center justify-center rounded-lg border border-[#D99B26]/35 bg-[#0D2B1D] text-[#D99B26]">
                <Icon className="size-4" />
              </span>
              <span className="text-xs font-semibold text-[#E8C57B] tabular-nums">
                {String(i + 1).padStart(2, "0")} /{" "}
                {t(categories[i] ?? categories[0] ?? text("फार्म", "फार्म", "Farm"))}
              </span>
            </div>
            <h3 className="mt-3 text-lg font-bold leading-snug text-[#FFFFFF]">{t(title)}</h3>
            <div className="mt-1.5 flex items-end justify-between gap-3">
              <p className="text-sm leading-relaxed text-[#E8E4D9]">{t(desc)}</p>
              <Link
                to="/tracker"
                aria-label={t(title)}
                className="shrink-0 rounded p-1 text-[#D99B26] transition-colors hover:bg-white/10"
              >
                <ArrowUpRight className="size-5" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function Journey() {
  const t = useT();
  const items: [ReturnType<typeof text>, ReturnType<typeof text>][] = [
    [
      text("लहान सुरुवात", "छोटी शुरुआत", "Start small"),
      text(
        "घरगुती इनक्युबेटरपासून शिकण्याची सुरुवात.",
        "घरेलू इनक्यूबेटर से सीखने की शुरुआत।",
        "Learning begins with a homemade incubator.",
      ),
    ],
    [
      text("निरीक्षण आणि अभ्यास", "निरीक्षण और अध्ययन", "Observe & study"),
      text(
        "उबवणीचे प्रमाण, पिल्लांची काळजी आणि आरोग्याची नोंद.",
        "हैचिंग दर, चूज़ों की देखभाल और स्वास्थ्य का रिकॉर्ड।",
        "Study hatching rates, chick care and health records.",
      ),
    ],
    [
      text("तंत्रज्ञानाची साथ", "तकनीक का साथ", "Build the tools"),
      text(
        "या अनुभवातून मराठी शेतकऱ्यांसाठी साधे ॲप उभारणे.",
        "इस अनुभव से किसानों के लिए सरल ऐप बनाना।",
        "Build a simple farm app informed by ground-level learning.",
      ),
    ],
    [
      text("नैसर्गिक फार्मकडे", "प्राकृतिक फार्म की ओर", "Towards a natural farm"),
      text(
        "अभ्यासावर आधारित विस्तार — पुढील टप्पा.",
        "अध्ययन के आधार पर विस्तार — अगला चरण।",
        "Evidence-led expansion is the next stage.",
      ),
    ],
  ];
  return (
    <div className="grid items-start gap-12 lg:grid-cols-2">
      <div>
        <p className="agri-kicker flex items-center gap-2">
          <FlaskConical className="size-4" />{" "}
          {t(text("GavRan Farm लॅब", "GavRan Farm लैब", "GavRan Farm Lab"))}
        </p>
        <h2 className="agri-title mt-3">
          {t(
            text(
              "आमचा थेट अभ्यास.\nआमचा प्रामाणिक प्रवास.",
              "हमारा प्रत्यक्ष अध्ययन। हमारी सच्ची यात्रा।",
              "Real research. An honest journey.",
            ),
          )}
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {t(
            text(
              "वाडीकोतावडे, पाटण, सातारा येथे आम्ही लहान सुरुवात करतो आहोत. घरगुती इनक्युबेटर, बारकाईने निरीक्षण आणि रोजच्या नोंदी — मोठ्या फार्मपूर्वी भक्कम पाया.",
              "वाडीकोतावडे, पाटण, सातारा में हम छोटी शुरुआत कर रहे हैं। घरेलू इनक्यूबेटर, ध्यान से निरीक्षण और दैनिक रिकॉर्ड — बड़े फार्म से पहले मजबूत नींव।",
              "In Wadikotawade, Patan, Satara, we are starting small. A homemade incubator, careful observation and daily records form the foundation before a full-scale farm.",
            ),
          )}
        </p>
        <figure className="mt-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="relative col-span-2 aspect-[3/4] overflow-hidden rounded-2xl border border-gold/40 bg-forest-deep shadow-soft sm:col-span-1">
              <img
                src="/assets/aistudio/IMG-20261210-WA0008_8edf1bef.jpg"
                alt={t(
                  text(
                    "हातावर दोन गावरान पिल्ले धरलेला प्रत्यक्ष फार्म फोटो",
                    "हाथ में दो देशी चूज़े लिए वास्तविक फार्म तस्वीर",
                    "Two desi chicks held carefully in hands on the farm",
                  ),
                )}
                className="hd-chick-photo h-full w-full object-cover object-center"
                loading="lazy"
              />
              <div className="hd-chick-vignette absolute inset-0" aria-hidden="true" />
              <span className="absolute right-3 bottom-3 rounded-full border border-gold/50 bg-[#0D2B1D]/85 px-2.5 py-0.5 text-[11px] font-bold text-gold backdrop-blur-xs">
                {t(text("बॅच 01", "बैच 01", "Batch 01"))}
              </span>
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-gold/30 bg-forest-deep shadow-soft">
              <img
                src="/assets/aistudio/IMG-20261210-WA0006_fca6aea9.jpg"
                alt={t(
                  text(
                    "गोल ब्रूडरमध्ये बल्बच्या उबेत असलेली गावरान पिल्ले",
                    "गोल ब्रूडर में बल्ब की गर्मी में देशी चूज़े",
                    "Desi chicks warmed under bulbs in a round brooder",
                  ),
                )}
                className="hd-chick-photo h-full w-full object-cover object-center"
                loading="lazy"
              />
              <div className="hd-chick-vignette absolute inset-0" aria-hidden="true" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-gold/30 bg-forest-deep shadow-soft">
              <img
                src="/assets/aistudio/IMG-20261210-WA0017_4b3726b4.jpg"
                alt={t(
                  text(
                    "घरगुती इनक्युबेटरमध्ये उबवलेली नवजात गावरान पिल्ले व अंडी",
                    "घरेलू इनक्यूबेटर से निकले नवजात देशी चूज़े व अंडे",
                    "Newly hatched desi chicks and eggs from our homemade incubator",
                  ),
                )}
                className="hd-chick-photo h-full w-full object-cover object-center"
                loading="lazy"
              />
              <div className="hd-chick-vignette absolute inset-0" aria-hidden="true" />
            </div>
          </div>
          <figcaption className="mt-2.5 text-xs font-medium text-muted-foreground">
            {t(
              text(
                "वाडीकोतावडे, सातारा येथील घरगुती इनक्युबेटरमध्ये उबवलेली अस्सल गावरान पिल्ले · प्रत्यक्ष फार्म छायाचित्रे",
                "वाडीकोतावडे, सातारा में घरेलू इनक्यूबेटर से निकले असली देशी चूज़े · वास्तविक फार्म तस्वीरें",
                "Authentic desi chicks hatched in our homemade incubator at Wadikotawade, Satara · Real farm photos",
              ),
            )}
          </figcaption>
        </figure>
      </div>
      <ol className="border-l border-border pl-7">
        {items.map(([title, desc], i) => (
          <li key={title.en} className="relative py-5">
            <span className="absolute -left-11 top-5 flex size-8 items-center justify-center rounded-full border border-border bg-background text-sm font-bold text-gold">
              {i + 1}
            </span>
            <p className="mb-1 text-xs font-semibold text-gold">
              {t(
                text(
                  i === 3 ? "पुढील ध्येय" : "अभ्यासाचा टप्पा",
                  i === 3 ? "अगला लक्ष्य" : "अध्ययन चरण",
                  i === 3 ? "NEXT MILESTONE" : "RESEARCH STAGE",
                ),
              )}
            </p>
            <h3 className="text-xl text-primary">{t(title)}</h3>
            <p className="mt-2 text-muted-foreground">{t(desc)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
export function Founder() {
  const t = useT();
  return (
    <div>
      <SectionTitle
        kicker="GavRan Farm Team"
        title={t(
          text(
            "मातीशी नातं. तंत्रज्ञानाची साथ.",
            "मिट्टी से रिश्ता। तकनीक का साथ।",
            "Rooted in soil. Supported by technology.",
          ),
        )}
        description={t(FARM_ADDRESS)}
      />
      <div className="grid items-center gap-8 border-t border-border pt-8 md:grid-cols-[200px_1fr]">
        <img
          src="/gavranfarm-logo.jpg"
          alt={t(text("GavRan Farm लोगो", "GavRan Farm लोगो", "GavRan Farm logo"))}
          width="200"
          height="200"
          className="h-48 w-48 rounded-2xl border-2 border-gold/45 bg-white object-contain p-2 shadow-soft sm:h-52 sm:w-52"
          loading="lazy"
        />
        <div>
          <h3 className="text-2xl text-primary">GavRan Farm Team</h3>
          <blockquote className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {t(
              text(
                "“मराठी शेतकऱ्यांसाठी विज्ञानाधारित, पारदर्शक आणि नुकसान कमी करणारी कुक्कुटपालन व्यवस्था उभारण्याचा आमचा प्रयत्न आहे. आधी शिकू, नोंदी ठेवू आणि मग आत्मविश्वासाने वाढू. नुकसानमुक्त व्यवस्थेकडे वाटचाल हे ध्येय आहे — हमी नाही.”",
                "“किसानों के लिए वैज्ञानिक, पारदर्शी और नुकसान कम करने वाली पोल्ट्री व्यवस्था बनाना हमारा लक्ष्य है। पहले सीखें, रिकॉर्ड रखें और आत्मविश्वास से आगे बढ़ें। यह लक्ष्य है, गारंटी नहीं।”",
                "“Our aim is a scientific, transparent poultry ecosystem that helps farmers reduce avoidable losses. Learn first, keep records, then grow with confidence. A loss-free ecosystem is an aspiration, not a guarantee.”",
              ),
            )}
          </blockquote>
        </div>
      </div>
    </div>
  );
}
export function FaqList() {
  const t = useT();
  return (
    <Accordion type="single" collapsible className="border-t border-border">
      {faqs.map(([q, a], i) => (
        <AccordionItem key={q.en} value={String(i)}>
          <AccordionTrigger className="text-left text-lg text-primary">{t(q)}</AccordionTrigger>
          <AccordionContent className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            {t(a)}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
export function Plans() {
  return <ComboPlans />;
}
export function DemoCta() {
  const t = useT();
  return (
    <div className="flex flex-wrap items-center justify-between gap-6">
      <div>
        <p className="agri-kicker">
          {t(
            text(
              "सहा टप्पे. प्रत्यक्ष अनुभव.",
              "छह चरण। प्रत्यक्ष अनुभव।",
              "SIX STEPS. HANDS-ON EXPERIENCE.",
            ),
          )}
        </p>
        <h2 className="agri-title mt-2">
          {t(
            text(
              "खरेदीआधी प्रत्यक्ष अनुभव घ्या",
              "खरीदने से पहले अनुभव करें",
              "Experience it before you commit",
            ),
          )}
        </h2>
        <p className="mt-3 text-muted-foreground">
          {t(
            text(
              "नवीन बॅचपासून नफा-तोटा रिपोर्टपर्यंत.",
              "नए बैच से लाभ-हानि रिपोर्ट तक।",
              "From your first batch to a profit and loss report.",
            ),
          )}
        </p>
      </div>
      <Button asChild variant="gold" size="xl">
        <Link to="/demo">
          {t(text("मोफत इंटरॲक्टिव्ह डेमो", "मुफ़्त इंटरैक्टिव डेमो", "Free interactive demo"))}
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
