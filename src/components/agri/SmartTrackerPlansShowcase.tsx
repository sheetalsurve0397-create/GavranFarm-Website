import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  Bird,
  Check,
  Crown,
  Egg,
  IndianRupee,
  Package,
  ReceiptText,
  Syringe,
} from "lucide-react";
import { DashboardPreview } from "@/components/agri/DashboardShowcase";
import { FreeVsProComparison } from "@/components/agri/FreeVsProComparison";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import {
  APP_SITE_URL,
  EBOOK_SITE_URL,
  FARM_OFFER,
  WHATSAPP_DISPLAY,
  whatsappLink,
  whatsappSupportMessage,
} from "@/lib/site";
import { usePaymentModal } from "@/components/agri/PaymentModalProvider";

export function SmartTrackerPlansShowcase() {
  const t = useT();
  const { lang } = useLang();
  const { openPayment, openCheckPurchase } = usePaymentModal();

  const scrollToPricing = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("pro-pricing");
    if (el) {
      event.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const modules = [
    {
      icon: Egg,
      title: text("अंडी उत्पादन", "अंडे उत्पादन", "Egg Production"),
      desc: text(
        "रोजची अंडी, फुटलेली अंडी, घरगुती वापर व अंडी साठा.",
        "रोज़ के अंडे, टूटे अंडे, घरेलू उपयोग और अंडे का स्टॉक।",
        "Daily eggs, broken eggs, home use and egg stock.",
      ),
    },
    {
      icon: Bird,
      title: text("बॅच व पक्षी", "बैच व पक्षी", "Batches & Birds"),
      desc: text(
        "जिवंत पक्षी संख्या, वय, वजन वाढ आणि बॅचनिहाय प्रगती.",
        "जीवित पक्षी संख्या, उम्र, वजन वृद्धि और बैच-वार प्रगति।",
        "Live bird count, age, weight gain and batch-wise progress.",
      ),
    },
    {
      icon: Package,
      title: text("खाद्य व खर्च", "फ़ीड व खर्च", "Feed & Expenses"),
      desc: text(
        "खाद्य खरेदी, रोजचा वापर, शिल्लक आणि औषध-मजुरी खर्च.",
        "फ़ीड खरीद, दैनिक उपयोग, शेष स्टॉक और दवा-मज़दूरी खर्च।",
        "Feed purchases, daily use, balance and medicine-labour costs.",
      ),
    },
    {
      icon: IndianRupee,
      title: text("विक्री व जमा", "बिक्री व जमा", "Sales & Receipts"),
      desc: text(
        "रोख व उधारी विक्री, ग्राहक बाकी व पुरवठादार देणी.",
        "नकद व उधार बिक्री, ग्राहक बकाया और सप्लायर देय।",
        "Cash and credit sales, customer dues and supplier payables.",
      ),
    },
    {
      icon: Syringe,
      title: text("लसीकरण", "टीकाकरण", "Vaccination"),
      desc: text(
        "दिलेली व पुढील लसीकरण तारीख आणि वेळेवर आठवणी.",
        "लगे और अगले टीके की तारीख व समय पर रिमाइंडर।",
        "Completed and upcoming vaccination dates with timely alerts.",
      ),
    },
    {
      icon: BarChart3,
      title: text("अहवाल", "रिपोर्ट", "Reports"),
      desc: text(
        "7/30 दिवसांचा विश्लेषण आलेख, मासिक तक्ता व PDF निर्यात.",
        "7/30 दिनों का विश्लेषण ग्राफ़, मासिक तालिका और PDF निर्यात।",
        "7/30-day analytics charts, monthly summaries and PDF export.",
      ),
    },
  ];

  const monthlyFeatures = [
    text(
      "रोजची नोंद, अंडी, खाद्य, बॅचेस, वजन व हॅचरी",
      "दैनिक रिकॉर्ड, अंडे, फ़ीड, बैच, वजन व हैचरी",
      "Daily logs, eggs, feed, batches, weight & hatchery",
    ),
    text(
      "उधारी, ग्राहक व पुरवठादार देणी",
      "उधार, ग्राहक व सप्लायर देय",
      "Credit ledger, customer & supplier dues",
    ),
    text("रोख / बँक शिल्लक व बिल", "नकद / बैंक शेष व बिल", "Cash / bank balance & bills"),
    text("पूर्ण इतिहास व मासिक अहवाल", "पूरा इतिहास व मासिक रिपोर्ट", "Full history & monthly reports"),
  ];

  const yearlyFeatures = [
    text(
      "सर्व PRO सुविधा संपूर्ण 365 दिवस",
      "सभी PRO सुविधाएं पूरे 365 दिन",
      "All PRO features for a full 365 days",
    ),
    text(
      "₹99 चे 50-धड्यांचे मराठी ई-बुक पूर्णपणे मोफत",
      "₹99 की 50-अध्यायों वाली मराठी ई-बुक बिल्कुल मुफ़्त",
      "₹99 50-chapter Marathi e-book completely free",
    ),
    text(
      "अमर्यादित इतिहास व एकापेक्षा जास्त फार्म्स",
      "असीमित इतिहास व एक से अधिक फार्म",
      "Unlimited history & multiple farms",
    ),
    text(
      "WhatsApp वर थेट सपोर्ट व मार्गदर्शन",
      "WhatsApp पर सीधा सपोर्ट व मार्गदर्शन",
      "Direct support & guidance on WhatsApp",
    ),
  ];

  return (
    <section
      id="pro-plans"
      className="scroll-mt-20 border-b border-[#E6DFD3] bg-[#FAF7F0] py-10 sm:py-14"
    >
      <div className="agri-wrap space-y-9 sm:space-y-14">
        {/* 1. PRO Hero Banner Card */}
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-2xl border border-[#D99B26]/40 bg-gradient-to-br from-[#0D2B1D] via-[#113524] to-[#16422D] p-5 text-[#FAF7F0] shadow-[0_24px_56px_-18px_rgba(13,43,29,0.45)] sm:rounded-3xl sm:p-9 lg:p-11">
            <div
              className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-[#D99B26]/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#F4C95D] sm:text-sm">
                <Crown className="size-4 text-[#F4C95D]" />
                <span>
                  {t(
                    text(
                      "फार्म स्मार्ट ट्रॅकर · PRO प्लॅन्स",
                      "फार्म स्मार्ट ट्रैकर · PRO प्लान",
                      "Farm Smart Tracker · PRO Plans",
                    ),
                  )}
                </span>
              </p>
              <h2 className="mt-2.5 text-2xl leading-[1.26] font-bold text-[#FAF7F0] sm:mt-3 sm:text-4xl lg:text-[2.65rem] [text-wrap:balance]">
                {t(
                  text(
                    "तुमच्या फार्मची संपूर्ण नोंद, एका सुंदर मराठी डॅशबोर्डवर",
                    "आपके फार्म का पूरा रिकॉर्ड, एक सुंदर मराठी डैशबोर्ड पर",
                    "Every record for your farm, in one clean Marathi dashboard",
                  ),
                )}
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#FAF7F0]/88 sm:mt-3.5 sm:text-lg">
                {t(
                  text(
                    "इंटरनेट नसतानाही चालणारे, शेतकऱ्यांसाठी सोपे व अचूक हिशोब ठेवणारे PRO ॲप.",
                    "बिना इंटरनेट के भी चलने वाला, किसानों के लिए सरल व सटीक हिसाब रखने वाला PRO ऐप।",
                    "An offline-ready PRO app built for simple, accurate poultry records and accounts.",
                  ),
                )}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3.5">
                <a
                  href="#pro-pricing"
                  onClick={scrollToPricing}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D99B26] to-[#F4C95D] px-6 text-sm font-extrabold text-[#0D2B1D] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 sm:text-base"
                >
                  <span>{t(text("PRO प्लॅन्स पाहा", "PRO प्लान देखें", "View PRO Plans"))}</span>
                  <ArrowDown className="size-4" />
                </a>
                <button
                  type="button"
                  onClick={() => openPayment("yearly")}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#F4C95D]/65 bg-[#0D2B1D]/50 px-6 text-sm font-bold text-[#FAF7F0] transition-colors hover:bg-[#16422D] sm:text-base"
                >
                  <Crown className="size-4 text-[#F4C95D]" />
                  <span>
                    {t(
                      text("वार्षिक PRO घ्या (₹799)", "वार्षिक PRO लें (₹799)", "Get Annual PRO (₹799)"),
                    )}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* 2. Original Interactive Tablet Dashboard Mockup ("Dashboard - आजची स्थिती") */}
        <RevealOnScroll>
          <DashboardPreview embedded />
        </RevealOnScroll>

        {/* 3. "स्मार्ट ट्रॅकरमधील 6 प्रमुख विभाग" (6-Card Grid) */}
        <RevealOnScroll>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#8C6112] sm:text-sm">
                {t(text("संपूर्ण फार्म व्यवस्थापन", "संपूर्ण फार्म प्रबंधन", "COMPLETE FARM MANAGEMENT"))}
              </p>
              <h3 className="mt-1 text-2xl font-bold text-[#0D2B1D] sm:text-3xl">
                {t(
                  text(
                    "स्मार्ट ट्रॅकरमधील 6 प्रमुख विभाग",
                    "स्मार्ट ट्रैकर के 6 प्रमुख विभाग",
                    "6 Core Modules in Smart Tracker",
                  ),
                )}
              </h3>
            </div>
            <p className="text-sm font-semibold text-[#465B50]">
              {t(
                text(
                  "सर्व नोंदी व हिशोब एकाच ॲपमध्ये",
                  "सभी रिकॉर्ड व हिसाब एक ही ऐप में",
                  "All records & accounts in one app",
                ),
              )}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {modules.map((item) => (
              <article
                key={item.title.en}
                className="card-lift-glow flex h-full flex-col rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-soft"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#0D2B1D] text-[#F4C95D] shadow-xs">
                  <item.icon className="size-5" />
                </span>
                <h4 className="mt-4 text-lg font-bold text-[#0D2B1D]">{t(item.title)}</h4>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#465B50]">
                  {t(item.desc)}
                </p>
              </article>
            ))}
          </div>
        </RevealOnScroll>

        {/* 4. Free vs PRO Comparison Table */}
        <RevealOnScroll>
          <FreeVsProComparison />
        </RevealOnScroll>

        {/* 5. Pricing Cards */}
        <RevealOnScroll>
          <div id="plans" className="scroll-mt-24">
            <div id="pro-pricing" className="grid scroll-mt-24 gap-6 md:grid-cols-2">
              {/* Left Card: मासिक PRO */}
              <article className="card-lift-glow flex flex-col justify-between rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-soft sm:p-8">
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#8C6112]">
                    {t(text("लवचिक मासिक प्लॅन", "लचीला मासिक प्लान", "FLEXIBLE MONTHLY"))}
                  </p>

                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6DFD3] pb-5">
                    <h3 className="text-2xl font-bold text-[#0D2B1D]">
                      {t(text("मासिक PRO", "मासिक PRO", "Monthly PRO"))}
                    </h3>
                    <p className="text-3xl font-extrabold text-[#0D2B1D] tabular-nums sm:text-4xl">
                      ₹{FARM_OFFER.monthly}
                      <span className="ml-1 text-sm font-medium text-[#465B50]">
                        / {t(text("महिना", "महीना", "month"))}
                      </span>
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-[#11291E] sm:text-base">
                    {monthlyFeatures.map((feat) => (
                      <li key={feat.en} className="flex items-start gap-2.5">
                        <span
                          className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#0D2B1D]/10 text-[#0D2B1D]"
                          aria-hidden="true"
                        >
                          <Check className="size-3.5" />
                        </span>
                        <span>{t(feat)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openPayment("monthly")}
                  className="mt-8 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0D2B1D] px-6 text-sm font-bold text-[#FAF7F0] shadow-soft transition-colors duration-200 hover:bg-[#16422D] sm:text-base"
                >
                  <span>
                    {t(text("मासिक PRO घ्या (₹99)", "मासिक PRO लें (₹99)", "Get Monthly PRO (₹99)"))}
                  </span>
                  <ArrowUpRight className="size-4" />
                </button>
              </article>

              {/* Right Card: वार्षिक PRO (Deep Emerald + Rich Marigold Gold) */}
              <article className="card-lift-glow relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#D99B26] bg-gradient-to-br from-[#0D2B1D] via-[#113524] to-[#16422D] p-6 text-[#FAF7F0] shadow-[0_24px_54px_-16px_rgba(13,43,29,0.5)] sm:p-8">
                <div
                  className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-[#F4C95D]/18 blur-3xl"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4C95D] px-3.5 py-1 text-xs font-extrabold text-[#0D2B1D]">
                      <Crown className="size-3.5" />
                      {t(
                        text(
                          "₹99 चे ई-बुक पूर्णपणे मोफत!",
                          "₹99 की ई-बुक बिल्कुल मुफ़्त!",
                          "₹99 e-book completely free!",
                        ),
                      )}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#FAF7F0]/15 pb-5">
                    <h3 className="text-2xl font-bold text-[#F4C95D]">
                      {t(
                        text(
                          "वार्षिक PRO (सर्वोत्तम मूल्य)",
                          "वार्षिक PRO (सर्वोत्तम मूल्य)",
                          "Annual PRO (Best Value)",
                        ),
                      )}
                    </h3>
                    <p className="text-3xl font-extrabold text-[#FAF7F0] tabular-nums sm:text-4xl">
                      ₹{FARM_OFFER.yearly}
                      <span className="ml-1 text-sm font-medium text-[#FAF7F0]/75">
                        / {t(text("वर्ष", "वर्ष", "year"))}
                      </span>
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-[#FAF7F0]/92 sm:text-base">
                    {yearlyFeatures.map((feat) => (
                      <li key={feat.en} className="flex items-start gap-2.5">
                        <span
                          className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#F4C95D]/20 text-[#F4C95D]"
                          aria-hidden="true"
                        >
                          <Check className="size-3.5" />
                        </span>
                        <span>{t(feat)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-8 space-y-3">
                  <button
                    type="button"
                    onClick={() => openPayment("yearly")}
                    className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D99B26] to-[#F4C95D] px-6 text-sm font-extrabold text-[#0D2B1D] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 sm:text-base"
                  >
                    <Crown className="size-4" />
                    <span>
                      {t(
                        text(
                          "वार्षिक PRO घ्या (₹799)",
                          "वार्षिक PRO लें (₹799)",
                          "Get Annual PRO (₹799)",
                        ),
                      )}
                    </span>
                  </button>
                  <a
                    href={EBOOK_SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-sm font-semibold text-[#F4C95D] underline decoration-[#F4C95D]/50 underline-offset-4 transition-colors hover:text-[#FAF7F0]"
                  >
                    {t(
                      text(
                        "ebook.gavranfarm.in • ई-बुक पहा ↗",
                        "ebook.gavranfarm.in • ई-बुक देखें ↗",
                        "ebook.gavranfarm.in • View E-book ↗",
                      ),
                    )}
                  </a>
                </div>
              </article>
            </div>
          </div>
        </RevealOnScroll>

        {/* 6. Automated Razorpay Unlock Info Box */}
        <RevealOnScroll>
          <div className="rounded-2xl border border-[#D99B26]/65 bg-[#FDF6E3] p-5 shadow-soft sm:p-6">
            <h3 className="text-lg font-bold text-[#0D2B1D] sm:text-xl">
              {t(
                text(
                  "🔑 पेमेंटनंतर PRO कसे ॲक्टिव्हेट करावे?",
                  "🔑 भुगतान के बाद PRO कैसे एक्टिवेट करें?",
                  "🔑 How to activate PRO after payment?",
                ),
              )}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#11291E]/90 sm:text-base">
              {t(
                text(
                  "प्लॅन निवडून तुमचा 10-अंकी मोबाईल नंबर टाका आणि Razorpay वर पेमेंट पूर्ण करा. पेमेंट होताच तुमचे पेज ",
                  "प्लान चुनकर अपना 10-अंकों का मोबाइल नंबर डालें और Razorpay पर भुगतान पूरा करें। भुगतान होते ही आपका पेज ",
                  "Pick a plan, enter your 10-digit mobile number, and pay on Razorpay. After payment, you are redirected to ",
                ),
              )}
              <a
                href={APP_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0D2B1D] underline decoration-[#D99B26] underline-offset-2 hover:text-[#16422D]"
              >
                app.gavranfarm.in
              </a>
              {t(
                text(
                  " (किंवा ई-बुकसाठी ebook.gavranfarm.in) वर उघडते आणि तुमचा मोबाईल नंबर व्हेरिफाय होऊन प्लॅन आपोआप अ‍ॅक्टिव्ह होतो. (वार्षिक ₹799 प्लॅनसोबत ई-बुकही आपोआप अनलॉक होते. मदत WhatsApp: ",
                  " (या ई-बुक के लिए ebook.gavranfarm.in) पर खुलता है और आपका मोबाइल नंबर सत्यापित होकर प्लान अपने आप एक्टिव हो जाता है। (वार्षिक ₹799 प्लान के साथ ई-बुक भी अपने आप अनलॉक होती है। मदद WhatsApp: ",
                  " (or ebook.gavranfarm.in for the e-book), where your mobile number is verified and your plan activates automatically. (Annual ₹799 also unlocks the e-book. WhatsApp help: ",
                ),
              )}
              <a
                href={whatsappLink(whatsappSupportMessage(lang, "pro"))}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0D2B1D] underline decoration-[#D99B26] underline-offset-2 hover:text-[#16422D]"
              >
                {WHATSAPP_DISPLAY}
              </a>
              )
            </p>
            <div className="mt-4">
              <button
                type="button"
                onClick={() => openCheckPurchase("pro")}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0D2B1D] px-5 text-sm font-bold text-[#F4C95D] shadow-soft transition-colors hover:bg-[#16422D]"
              >
                <ReceiptText className="size-4 shrink-0" aria-hidden="true" />
                <span>
                  {t(
                    text(
                      "आधीच खरेदी केली? माझी खरेदी तपासा",
                      "पहले ही खरीद चुके हैं? मेरी खरीद जाँचें",
                      "Already paid? Check My Purchase",
                    ),
                  )}
                </span>
              </button>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
