import { Link } from "@tanstack/react-router";
import { ArrowRight, Bell, CalendarCheck2, Home, Layers3, PlusCircle, Search, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import { EBOOK_SITE_URL } from "@/lib/site";
import pillarProducePhoto from "@/assets/images/pillar_farm_produce_1796891792877.jpg";

const trackerScenes = [
  {
    id: "eggs",
    sidebarId: "home",
    tabLabel: text("अंडी", "अंडे", "Eggs"),
    reportLabel: text("आजचा अहवाल · अंडी उत्पादन", "आज की रिपोर्ट · अंडा उत्पादन", "Today's Report · Eggs"),
    stats: [
      { label: text("एकूण कोंबड्या", "कुल मुर्गियाँ", "Total Birds"), value: "250", highlight: false },
      { label: text("आजची अंडी", "आज के अंडे", "Today's Eggs"), value: "148", highlight: true },
      { label: text("आजचा नफा", "आज का लाभ", "Today Profit"), value: "₹1,000", highlight: true },
    ],
    taskText: text(
      "✓ अंडी संकलन पूर्ण · सरासरी 59% उत्पादन",
      "✓ अंडा संग्रह पूर्ण · औसत 59% उत्पादन",
      "✓ Egg collection logged · 59% laying rate",
    ),
  },
  {
    id: "hens",
    sidebarId: "overview",
    tabLabel: text("कोंबड्या", "मुर्गियाँ", "Hens"),
    reportLabel: text("बॅच आढावा · पक्षी आरोग्य", "बैच अवलोकन · स्वास्थ्य", "Batch Overview · Flock Health"),
    stats: [
      { label: text("सक्रिय बॅचेस", "सक्रिय बैच", "Active Batches"), value: "03", highlight: false },
      { label: text("निरोगी पक्षी", "स्वस्थ पक्षी", "Healthy Birds"), value: "98%", highlight: true },
      { label: text("खाद्य साठा", "फ़ीड स्टॉक", "Feed Stock"), value: "75 kg", highlight: true },
    ],
    taskText: text(
      "✓ सकाळचे खाद्य पूर्ण · लसीकरण 3 दिवसांत",
      "✓ सुबह का फ़ीड पूर्ण · टीकाकरण 3 दिन में",
      "✓ Morning feed logged · Vaccine due in 3 days",
    ),
  },
  {
    id: "hatchery",
    sidebarId: "log",
    tabLabel: text("हॅचरी", "हैचरी", "Hatchery"),
    reportLabel: text("इनक्युबेटर नोंद · बॅच 01", "इनक्यूबेटर रिकॉर्ड · बैच 01", "Incubator Log · Batch 01"),
    stats: [
      { label: text("इनक्युबेटर अंडी", "इनक्यूबेटर अंडे", "Incubator Eggs"), value: "100", highlight: false },
      { label: text("उबवण दिवस", "हैचिंग दिन", "Hatch Day"), value: "18/21", highlight: true },
      { label: text("निघालेली पिल्ले", "निकले चूज़े", "Hatched Chicks"), value: "90", highlight: true },
    ],
    taskText: text(
      "✓ तापमान 37.7°C · आर्द्रता 62% स्थिर",
      "✓ तापमान 37.7°C · नमी 62% स्थिर",
      "✓ Temp 37.7°C · Humidity steady at 62%",
    ),
  },
] as const;

export function ThreePillarsSection() {
  const t = useT();
  const [activeTab, setActiveTab] = useState(0);
  const [tickCount, setTickCount] = useState(0);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setActiveTab((prev) => (prev + 1) % trackerScenes.length);
      setTickCount((prev) => prev + 1);
    }, 2500);
    return () => window.clearInterval(id);
  }, []);

  const currentScene = trackerScenes[activeTab] ?? trackerScenes[0];

  return (
    <section
      id="pillars"
      className="scroll-mt-24 border-b border-[#E5DEC9] bg-[#FAF7F2] py-7 sm:py-9 lg:py-11"
    >
      <RevealOnScroll className="agri-wrap">
        <div className="mx-auto mb-5 max-w-2xl text-center sm:mb-6">
          <p className="agri-kicker">
            {t(
              text(
                "आमच्या सेवा · संपूर्ण परिसंस्था",
                "हमारी सेवाएं · संपूर्ण इकोसिस्टम",
                "OUR SERVICES · COMPLETE ECOSYSTEM",
              ),
            )}
          </p>
          <h2 className="agri-title mt-1.5 [text-wrap:balance]">
            {t(text("एक ब्रँड · तीन आधारस्तंभ", "एक ब्रांड · तीन आधारस्तंभ", "One Brand · Three Core Pillars"))}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            {t(
              text(
                "व्यावहारिक ई-बुक ज्ञान, स्मार्ट ट्रॅकर तंत्रज्ञान आणि अस्सल फार्म उत्पादने — एकाच छताखाली.",
                "व्यावहारिक ई-बुक ज्ञान, स्मार्ट ट्रैकर तकनीक और शुद्ध फार्म उत्पाद — एक ही छत के नीचे।",
                "Practical e-book knowledge, smart tracker technology, and authentic farm produce under one roof.",
              ),
            )}
          </p>
        </div>

        <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          {/* Card 1: मराठी ई-बुक — Continuous right-to-left floating 3D E-Book Cover */}
          <article className="card-lift-glow pillar-card-ebook-bg group relative flex min-h-[370px] flex-col justify-between overflow-hidden rounded-2xl border border-gold/40 p-5 text-[#FAF7F2] sm:min-h-[395px] sm:p-6">
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 pt-4 pb-14"
              aria-hidden="true"
            >
              <div className="pillar-ebook-3d relative h-[296px] w-[218px] overflow-hidden rounded-xl border border-gold/35 bg-[#163628]">
                <img
                  src="/assets/aistudio/file_0000000086908211a64ccbcdb0f72060_68984535.png"
                  alt=""
                  loading="lazy"
                  className="h-full w-full scale-[1.32] object-cover object-[51%_49%] transition-transform duration-700 group-hover:scale-[1.36]"
                />
              </div>
              <div className="pillar-overlay-photo absolute inset-0" />
            </div>

            {/* Top-left badge */}
            <div className="relative z-10 flex items-start justify-between gap-2">
              <span className="inline-block rounded-full border border-gold/55 bg-[#122B22]/90 px-3 py-1 text-[11px] font-bold leading-tight tracking-wide text-gold shadow-soft backdrop-blur-sm">
                {t(text("₹99 (50% OFF)", "₹99 (50% OFF)", "₹99 (50% OFF)"))}
              </span>
            </div>

            {/* Bottom-left overlay */}
            <div className="relative z-10 mt-auto max-w-[94%] pt-24">
              <h3 className="text-2xl font-bold leading-snug text-[#FAF7F2] drop-shadow-sm">
                {t(text("मराठी ई-बुक", "मराठी ई-बुक", "Marathi E-book"))}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F2]/88">
                {t(
                  text(
                    "गावरान कुक्कुटपालन: शून्यापासून विक्रीपर्यंत — 15 धड्यांची संपूर्ण मार्गदर्शिका फक्त ₹99 मध्ये.",
                    "देशी पोल्ट्री: शुरुआत से बिक्री तक — 15 अध्यायों की संपूर्ण मार्गदर्शिका सिर्फ ₹99 में।",
                    "Desi poultry from zero to sales — a complete 15-chapter practical guide for just ₹99.",
                  ),
                )}
              </p>

              <div className="mt-3.5">
                <a
                  href={EBOOK_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-gold transition-colors hover:text-[#FAF7F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span>{t(text("अधिक पाहा", "अधिक देखें", "Explore more"))}</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </article>

          {/* Card 2: फार्म स्मार्ट ट्रॅकर — Interactive Auto-Play Demo */}
          <article className="card-lift-glow pillar-card-tab-bg group relative flex min-h-[370px] flex-col justify-between overflow-hidden rounded-2xl border border-gold/45 p-5 text-[#FAF7F2] sm:min-h-[395px] sm:p-6">
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 pt-8 pb-10"
              aria-hidden="true"
            >
              {/* Centered Farm App Tablet View (Sidebar + Main Dashboard Tab) */}
              <div className="pillar-tabview-3d relative grid h-[290px] w-full max-w-[385px] grid-cols-[94px_1fr] overflow-hidden rounded-xl border border-gold/40 bg-[#0D211A]">
                {/* Left Sidebar inside App Tab View */}
                <div className="flex flex-col justify-between border-r border-[#FAF7F2]/10 bg-[#102920] p-2.5">
                  <div>
                    <div className="flex items-center gap-1.5 pb-2">
                      <img
                        src="/gavranfarm-logo.jpg"
                        alt=""
                        loading="lazy"
                        className="size-5 rounded-full border border-gold/60 object-cover"
                      />
                      <div className="min-w-0 leading-none">
                        <p className="truncate text-[9px] font-bold text-gold">GavRan Farm</p>
                        <p className="mt-0.5 text-[7px] tracking-wider text-[#FAF7F2]/60 uppercase">
                          FARM SMART
                        </p>
                      </div>
                    </div>

                    <p className="mt-1 text-[7px] font-semibold text-[#FAF7F2]/45">
                      {t(text("मुख्य", "मुख्य", "MAIN"))}
                    </p>
                    <div className="mt-1 space-y-1">
                      <div
                        className={`flex items-center gap-1.5 rounded-md px-2 py-1 text-[9px] transition-colors duration-300 ${
                          currentScene.sidebarId === "home"
                            ? "bg-gradient-to-r from-[#E4B85B] to-[#C8963E] font-bold text-[#122B22] shadow-sm"
                            : "text-[#FAF7F2]/70"
                        }`}
                      >
                        <Home className="size-2.5 shrink-0" />
                        <span>{t(text("मुख्य", "मुख्य", "Home"))}</span>
                      </div>
                      <div
                        className={`flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[8.5px] transition-colors duration-300 ${
                          currentScene.sidebarId === "overview"
                            ? "bg-gradient-to-r from-[#E4B85B] to-[#C8963E] py-1 font-bold text-[#122B22] shadow-sm"
                            : "text-[#FAF7F2]/70"
                        }`}
                      >
                        <Layers3 className="size-2.5 shrink-0" />
                        <span>{t(text("आढावा", "अवलोकन", "Overview"))}</span>
                      </div>
                      <div
                        className={`flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[8.5px] transition-colors duration-300 ${
                          currentScene.sidebarId === "log"
                            ? "bg-gradient-to-r from-[#E4B85B] to-[#C8963E] py-1 font-bold text-[#122B22] shadow-sm"
                            : "text-[#FAF7F2]/70"
                        }`}
                      >
                        <PlusCircle className="size-2.5 shrink-0" />
                        <span>{t(text("नोंद भरा", "रिकॉर्ड", "Add Log"))}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-0.5 text-[8.5px] text-[#FAF7F2]/70">
                        <Bell className="size-2.5 shrink-0" />
                        <span>{t(text("आठवणी", "रिमाइंडर", "Reminders"))}</span>
                      </div>
                    </div>

                    <p className="mt-2 text-[7px] font-semibold text-[#FAF7F2]/45">
                      {t(text("फार्म", "फार्म", "FARM"))}
                    </p>
                    <div className="mt-1 space-y-1">
                      <div className="flex items-center gap-1.5 px-2 py-0.5 text-[8.5px] text-[#FAF7F2]/70">
                        <CalendarCheck2 className="size-2.5 shrink-0" />
                        <span>{t(text("बॅचेस", "बैच", "Batches"))}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Main Dashboard Tab View */}
                <div className="flex flex-col justify-between bg-[#143327] p-2.5">
                  <div>
                    {/* Top Search Input */}
                    <div className="flex items-center gap-1.5 rounded-md border border-[#FAF7F2]/12 bg-[#0E241C] px-2 py-1 text-[8px] text-[#FAF7F2]/55">
                      <Search className="size-2.5 text-gold/80" />
                      <span className="truncate">
                        {t(text("शोधा: बॅच, ग्राहक, नोंदी...", "खोजें: बैच, ग्राहक...", "Search: batch, logs..."))}
                      </span>
                    </div>

                    {/* Hero Welcome & Auto-Playing Interactive Tabs */}
                    <div className="mt-2 rounded-lg border border-gold/25 bg-[#1B4332]/85 p-2.5">
                      <p className="text-[7.5px] text-gold/90">{t(currentScene.reportLabel)}</p>
                      <p className="mt-0.5 text-[11px] font-bold text-[#FAF7F2]">
                        {t(text("नमस्कार, ", "नमस्ते, ", "Hello, "))}
                        <span className="text-gold">
                          {t(text("माझा पोल्ट्री फार्म", "मेरा पोल्ट्री फार्म", "My Poultry Farm"))}
                        </span>
                      </p>

                      {/* Mode Tabs with Animated Cursor & Tap Indicator */}
                      <div className="relative mt-1.5 grid grid-cols-3 gap-1">
                        {trackerScenes.map((scene, index) => {
                          const isActive = index === activeTab;
                          return (
                            <span
                              key={scene.id}
                              className={`rounded-full px-1.5 py-0.5 text-center text-[8px] transition-all duration-300 ${
                                isActive
                                  ? "bg-[#FAF7F2] font-bold text-[#122B22] shadow-sm"
                                  : "border border-[#FAF7F2]/18 bg-[#0E241C]/65 text-[#FAF7F2]/80"
                              }`}
                            >
                              {t(scene.tabLabel)}
                            </span>
                          );
                        })}

                        {/* Animated Pointer + Tap Ripple tracking active tab */}
                        <div
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                          style={{ transform: `translate3d(${activeTab * 100}%, 0, 0)` }}
                        >
                          <span
                            key={`ripple-${activeTab}-${tickCount}`}
                            className="tracker-tap-ripple absolute top-1/2 left-1/2 size-5 rounded-full border border-gold bg-gold/35"
                          />
                          <svg
                            key={`cursor-${activeTab}-${tickCount}`}
                            viewBox="0 0 24 24"
                            className="tracker-cursor-press absolute top-[55%] left-[55%] size-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)]"
                            fill="none"
                          >
                            <path
                              d="M4.5 3.5L19 11.2L12.6 13.4L9.8 19.8L4.5 3.5Z"
                              fill="#FAF7F2"
                              stroke="#122B22"
                              strokeWidth="1.6"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>

                      {/* 3 Bold Live Figures switching smoothly per tab */}
                      <div key={`stats-${currentScene.id}`} className="tracker-panel-fade mt-2.5 grid grid-cols-3 gap-1.5">
                        {currentScene.stats.map((stat) => (
                          <div
                            key={stat.label.en}
                            className={`rounded-md p-1.5 ${
                              stat.highlight
                                ? "border border-gold/35 bg-[#0E241C]/88"
                                : "bg-[#0E241C]/75"
                            }`}
                          >
                            <p className="truncate text-[7px] text-[#FAF7F2]/70">{t(stat.label)}</p>
                            <p
                              className={`text-sm font-extrabold tabular-nums ${
                                stat.highlight ? "text-gold" : "text-[#FAF7F2]"
                              }`}
                            >
                              {stat.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Subtle Today Tasks strip switching per tab */}
                  <div
                    key={`task-${currentScene.id}`}
                    className="tracker-panel-fade mt-1.5 rounded-md border border-[#FAF7F2]/10 bg-[#0E241C]/75 p-2"
                  >
                    <div className="flex items-center justify-between text-[8px]">
                      <span className="font-bold text-[#FAF7F2]/80">
                        {t(text("आजची कामे", "आज के कार्य", "Today's Tasks"))}
                      </span>
                      <TrendingUp className="size-2.5 text-gold" />
                    </div>
                    <p className="mt-0.5 truncate text-[7.5px] text-[#FAF7F2]/65">
                      {t(currentScene.taskText)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pillar-sunbeam absolute inset-0" />
              <div className="pillar-overlay-laptop absolute inset-0" />
            </div>

            {/* Top-left badge */}
            <div className="relative z-10 flex items-start justify-between gap-2">
              <span className="inline-block rounded-full border border-gold/55 bg-[#122B22]/90 px-3 py-1 text-[11px] font-bold leading-tight tracking-wide text-gold shadow-soft backdrop-blur-sm">
                {t(text("Free · PRO ₹99 / ₹799", "Free · PRO ₹99 / ₹799", "Free · PRO ₹99 / ₹799"))}
              </span>
            </div>

            {/* Bottom-left overlay */}
            <div className="relative z-10 mt-auto max-w-[94%] pt-24">
              <h3 className="text-2xl font-bold leading-snug text-[#FAF7F2] drop-shadow-sm">
                {t(text("फार्म स्मार्ट ट्रॅकर", "फार्म स्मार्ट ट्रैकर", "Farm Smart Tracker"))}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F2]/88">
                {t(
                  text(
                    "रोजच्या फार्म नोंदी, लसीकरण आणि नफा-तोटा मोबाईल व लॅपटॉपवर सोप्या मराठीत — मोफत सुरू करा.",
                    "रोज़ के फार्म रिकॉर्ड, टीकाकरण और लाभ-हानि मोबाइल व लैपटॉप पर आसान भाषा में — मुफ़्त शुरू करें।",
                    "Daily farm records, vaccinations, and profit-loss on mobile & laptop in simple Marathi — start free.",
                  ),
                )}
              </p>

              <div className="mt-3.5">
                <Link
                  to="/demo"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-gold transition-colors hover:text-[#FAF7F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span>{t(text("मोफत डेमो पहा", "मुफ़्त डेमो देखें", "Watch Free Demo"))}</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </article>

          {/* Card 3: देशी कोंबड्या, पिल्ले व अंडी — Full-bleed farm photo + bottom-left overlay */}
          <article className="card-lift-glow pillar-glass-card group relative flex min-h-[370px] flex-col justify-between overflow-hidden rounded-2xl border border-gold/45 p-5 text-[#FAF7F2] sm:min-h-[395px] sm:p-6">
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <img
                src={pillarProducePhoto}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pillar-overlay-photo absolute inset-0" />
            </div>

            {/* Top-left badge */}
            <div className="relative z-10 flex items-start justify-between gap-2">
              <span className="inline-block max-w-full rounded-full border border-gold/55 bg-[#122B22]/90 px-3 py-1 text-[11px] font-bold leading-tight tracking-wide text-gold shadow-soft backdrop-blur-sm">
                {t(
                  text(
                    "वाडीकोतावडे · सातारा (लवकरच येत आहे)",
                    "वाडीकोतावडे · सातारा (जल्द आ रहा है)",
                    "Wadikotawade · Satara (Coming Soon)",
                  ),
                )}
              </span>
            </div>

            {/* Bottom-left overlay */}
            <div className="relative z-10 mt-auto max-w-[94%] pt-24">
              <h3 className="text-2xl font-bold leading-snug text-[#FAF7F2] drop-shadow-sm">
                {t(
                  text(
                    "देशी कोंबड्या, पिल्ले व अंडी",
                    "देशी मुर्गियाँ, चूज़े व अंडे",
                    "Desi Hens, Chicks & Eggs",
                  ),
                )}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F2]/88">
                {t(
                  text(
                    "अस्सल गावरान पिल्ले, कोंबड्या आणि शुद्ध अंड्यांच्या आगाऊ चौकशीसाठी WhatsApp वर संपर्क करा.",
                    "शुद्ध देशी चूज़े, मुर्गियाँ और ताज़ा अंडों की अग्रिम पूछताछ के लिए WhatsApp पर संपर्क करें।",
                    "Contact on WhatsApp for advance enquiries on authentic desi chicks, hens, and pure eggs.",
                  ),
                )}
              </p>

              <div className="mt-3.5">
                <a
                  href="#upcoming-products"
                  onClick={(e) => {
                    const target = document.getElementById("upcoming-products");
                    if (target) {
                      e.preventDefault();
                      const prefersReduced = window.matchMedia?.(
                        "(prefers-reduced-motion: reduce)",
                      )?.matches;
                      target.scrollIntoView({
                        behavior: prefersReduced ? "auto" : "smooth",
                        block: "start",
                      });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-gold transition-colors hover:text-[#FAF7F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span>{t(text("अधिक पाहा", "अधिक देखें", "Explore more"))}</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </RevealOnScroll>
    </section>
  );
}
