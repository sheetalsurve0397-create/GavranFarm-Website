import { Link } from "@tanstack/react-router";
import { ArrowRight, Bell, CalendarCheck2, Home, Layers3, PlusCircle, Search, TrendingUp } from "lucide-react";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import { EBOOK_SITE_URL, whatsappLink } from "@/lib/site";
import hensAndChicksPhoto from "@/assets/hero-desi-poultry.jpg";

export function ThreePillarsSection() {
  const t = useT();
  const { lang } = useLang();

  const productEnquiryMsg =
    lang === "hi"
      ? "नमस्ते GavRan Farm, मुझे देशी मुर्गियाँ, चूज़े और शुद्ध अंडों के बारे में जानकारी चाहिए।"
      : lang === "en"
        ? "Hello GavRan Farm, I would like to enquire about desi hens, chicks, and pure eggs."
        : "नमस्कार GavRan Farm, मला देशी कोंबड्या, पिल्ले व शुद्ध अंडी यांच्या आगाऊ चौकशीबद्दल माहिती हवी आहे.";

  return (
    <section
      id="pillars"
      className="agri-section scroll-mt-24 border-b border-[#E5DEC9] bg-[#FAF7F2]"
    >
      <RevealOnScroll className="agri-wrap">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="agri-kicker">
            {t(
              text(
                "आमच्या सेवा · संपूर्ण परिसंस्था",
                "हमारी सेवाएं · संपूर्ण इकोसिस्टम",
                "OUR SERVICES · COMPLETE ECOSYSTEM",
              ),
            )}
          </p>
          <h2 className="agri-title mt-2 [text-wrap:balance]">
            {t(text("एक ब्रँड · तीन आधारस्तंभ", "एक ब्रांड · तीन आधारस्तंभ", "One Brand · Three Core Pillars"))}
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            {t(
              text(
                "व्यावहारिक ई-बुक ज्ञान, स्मार्ट ट्रॅकर तंत्रज्ञान आणि अस्सल फार्म उत्पादने — एकाच छताखाली.",
                "व्यावहारिक ई-बुक ज्ञान, स्मार्ट ट्रैकर तकनीक और शुद्ध फार्म उत्पाद — एक ही छत के नीचे।",
                "Practical e-book knowledge, smart tracker technology, and authentic farm produce under one roof.",
              ),
            )}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Card 1: मराठी ई-बुक — Centered 3D E-Book Cover in warm dark forest/gold spotlight */}
          <article className="card-lift-glow pillar-card-ebook-bg group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-gold/40 p-6 text-[#FAF7F2] sm:p-7">
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 pt-5 pb-12"
              aria-hidden="true"
            >
              <div className="pillar-ebook-3d relative h-[324px] w-[238px] overflow-hidden rounded-xl border border-gold/35 bg-[#163628]">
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
            <div className="relative z-10 mt-auto max-w-[92%] pt-28">
              <h3 className="text-2xl font-bold leading-snug text-[#FAF7F2] drop-shadow-sm">
                {t(text("मराठी ई-बुक", "मराठी ई-बुक", "Marathi E-book"))}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#FAF7F2]/88">
                {t(
                  text(
                    "गावरान कुक्कुटपालन: शून्यापासून विक्रीपर्यंत — 15 धड्यांची संपूर्ण मार्गदर्शिका फक्त ₹99 मध्ये.",
                    "देशी पोल्ट्री: शुरुआत से बिक्री तक — 15 अध्यायों की संपूर्ण मार्गदर्शिका सिर्फ ₹99 में।",
                    "Desi poultry from zero to sales — a complete 15-chapter practical guide for just ₹99.",
                  ),
                )}
              </p>

              <div className="mt-4">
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

          {/* Card 2: फार्म स्मार्ट ट्रॅकर — Centered Tablet/Tab App View */}
          <article className="card-lift-glow pillar-card-tab-bg group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-gold/45 p-6 text-[#FAF7F2] sm:p-7">
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 pt-10 pb-8"
              aria-hidden="true"
            >
              {/* Centered Farm App Tablet View (Sidebar + Main Dashboard Tab) */}
              <div className="pillar-tabview-3d relative grid h-[310px] w-full max-w-[385px] grid-cols-[96px_1fr] overflow-hidden rounded-xl border border-gold/40 bg-[#0D211A]">
                {/* Left Sidebar inside App Tab View */}
                <div className="flex flex-col justify-between border-r border-[#FAF7F2]/10 bg-[#102920] p-2.5">
                  <div>
                    <div className="flex items-center gap-1.5 pb-2.5">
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
                      <div className="flex items-center gap-1.5 rounded-md bg-gradient-to-r from-[#E4B85B] to-[#C8963E] px-2 py-1 text-[9px] font-bold text-[#122B22] shadow-sm">
                        <Home className="size-2.5 shrink-0" />
                        <span>{t(text("मुख्य", "मुख्य", "Home"))}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-0.5 text-[8.5px] text-[#FAF7F2]/70">
                        <Layers3 className="size-2.5 shrink-0" />
                        <span>{t(text("आढावा", "अवलोकन", "Overview"))}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-0.5 text-[8.5px] text-[#FAF7F2]/70">
                        <PlusCircle className="size-2.5 shrink-0" />
                        <span>{t(text("नोंद भरा", "रिकॉर्ड", "Add Log"))}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-0.5 text-[8.5px] text-[#FAF7F2]/70">
                        <Bell className="size-2.5 shrink-0" />
                        <span>{t(text("आठवणी", "रिमाइंडर", "Reminders"))}</span>
                      </div>
                    </div>

                    <p className="mt-2.5 text-[7px] font-semibold text-[#FAF7F2]/45">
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

                    {/* Hero Welcome & Tab Chips inside App */}
                    <div className="mt-2 rounded-lg border border-gold/25 bg-[#1B4332]/85 p-2.5">
                      <p className="text-[7.5px] text-gold/90">
                        {t(text("आजचा अहवाल · लाईव्ह", "आज की रिपोर्ट · लाइव", "Today's Report · Live"))}
                      </p>
                      <p className="mt-0.5 text-[11px] font-bold text-[#FAF7F2]">
                        {t(text("नमस्कार, ", "नमस्ते, ", "Hello, "))}
                        <span className="text-gold">
                          {t(text("माझा पोल्ट्री फार्म", "मेरा पोल्ट्री फार्म", "My Poultry Farm"))}
                        </span>
                      </p>

                      {/* Mode Pills */}
                      <div className="mt-1.5 flex items-center gap-1">
                        <span className="rounded-full bg-[#FAF7F2] px-2 py-0.5 text-[8px] font-bold text-[#122B22]">
                          {t(text("अंडी", "अंडे", "Eggs"))}
                        </span>
                        <span className="rounded-full border border-[#FAF7F2]/18 bg-[#0E241C]/65 px-2 py-0.5 text-[8px] text-[#FAF7F2]/80">
                          {t(text("कोंबड्या", "मुर्गियाँ", "Hens"))}
                        </span>
                        <span className="rounded-full border border-[#FAF7F2]/18 bg-[#0E241C]/65 px-2 py-0.5 text-[8px] text-[#FAF7F2]/80">
                          {t(text("हॅचरी", "हैचरी", "Hatchery"))}
                        </span>
                      </div>

                      {/* 3 Bold Live Figures */}
                      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                        <div className="rounded-md bg-[#0E241C]/75 p-1.5">
                          <p className="text-[7.5px] text-[#FAF7F2]/70">
                            {t(text("एकूण कोंबड्या", "कुल मुर्गियाँ", "Total Birds"))}
                          </p>
                          <p className="text-sm font-extrabold text-[#FAF7F2] tabular-nums">250</p>
                        </div>
                        <div className="rounded-md border border-gold/30 bg-[#0E241C]/85 p-1.5">
                          <p className="text-[7.5px] text-[#FAF7F2]/70">
                            {t(text("आजची अंडी", "आज के अंडे", "Today's Eggs"))}
                          </p>
                          <p className="text-sm font-extrabold text-gold tabular-nums">148</p>
                        </div>
                        <div className="rounded-md border border-gold/40 bg-[#0E241C]/90 p-1.5">
                          <p className="text-[7.5px] text-[#FAF7F2]/70">
                            {t(text("आजचा नफा", "आज का लाभ", "Today Profit"))}
                          </p>
                          <p className="text-sm font-extrabold text-gold tabular-nums">₹1,000</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Subtle Today Tasks strip below */}
                  <div className="mt-2 rounded-md border border-[#FAF7F2]/10 bg-[#0E241C]/75 p-2">
                    <div className="flex items-center justify-between text-[8px]">
                      <span className="font-bold text-[#FAF7F2]/80">
                        {t(text("आजची कामे", "आज के कार्य", "Today's Tasks"))}
                      </span>
                      <TrendingUp className="size-2.5 text-gold" />
                    </div>
                    <p className="mt-1 truncate text-[7.5px] text-[#FAF7F2]/55">
                      {t(
                        text(
                          "✓ लसीकरण वेळापत्रक · बॅच 1 नोंद पूर्ण",
                          "✓ टीकाकरण शेड्यूल · बैच 1 रिकॉर्ड पूर्ण",
                          "✓ Vaccination schedule · Batch 1 logged",
                        ),
                      )}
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
            <div className="relative z-10 mt-auto max-w-[92%] pt-28">
              <h3 className="text-2xl font-bold leading-snug text-[#FAF7F2] drop-shadow-sm">
                {t(text("फार्म स्मार्ट ट्रॅकर", "फार्म स्मार्ट ट्रैकर", "Farm Smart Tracker"))}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#FAF7F2]/88">
                {t(
                  text(
                    "रोजच्या फार्म नोंदी, लसीकरण आणि नफा-तोटा मोबाईल व लॅपटॉपवर सोप्या मराठीत — मोफत सुरू करा.",
                    "रोज़ के फार्म रिकॉर्ड, टीकाकरण और लाभ-हानि मोबाइल व लैपटॉप पर आसान भाषा में — मुफ़्त शुरू करें।",
                    "Daily farm records, vaccinations, and profit-loss on mobile & laptop in simple Marathi — start free.",
                  ),
                )}
              </p>

              <div className="mt-4">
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
          <article className="card-lift-glow pillar-glass-card group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-gold/45 p-6 text-[#FAF7F2] sm:p-7">
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <img
                src={hensAndChicksPhoto}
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
            <div className="relative z-10 mt-auto max-w-[92%] pt-28">
              <h3 className="text-2xl font-bold leading-snug text-[#FAF7F2] drop-shadow-sm">
                {t(
                  text(
                    "देशी कोंबड्या, पिल्ले व अंडी",
                    "देशी मुर्गियाँ, चूज़े व अंडे",
                    "Desi Hens, Chicks & Eggs",
                  ),
                )}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#FAF7F2]/88">
                {t(
                  text(
                    "अस्सल गावरान पिल्ले, कोंबड्या आणि शुद्ध अंड्यांच्या आगाऊ चौकशीसाठी WhatsApp वर संपर्क करा.",
                    "शुद्ध देशी चूज़े, मुर्गियाँ और ताज़ा अंडों की अग्रिम पूछताछ के लिए WhatsApp पर संपर्क करें।",
                    "Contact on WhatsApp for advance enquiries on authentic desi chicks, hens, and pure eggs.",
                  ),
                )}
              </p>

              <div className="mt-4">
                <a
                  href={whatsappLink(productEnquiryMsg)}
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
        </div>
      </RevealOnScroll>
    </section>
  );
}
