import { ArrowUpRight, BookOpen, Check, CreditCard, LogIn, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import { APP_SITE_URL, FARM_OFFER, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";
import { FreeVsProComparison } from "./FreeVsProComparison";
import { usePaymentModal } from "./PaymentModalProvider";

export function ComboPlans() {
  const t = useT();
  const { openPayment } = usePaymentModal();
  const steps = [
    {
      icon: CreditCard,
      title: text("मोबाईल नंबर टाकून पेमेंट करा", "मोबाइल नंबर डालकर भुगतान करें", "Enter mobile & pay"),
      description: (
        <>
          {t(
            text(
              "मासिक (₹99) किंवा वार्षिक (₹799) प्लॅन निवडून तुमचा 10-अंकी मोबाईल नंबर टाका आणि Razorpay वर सुरक्षित पेमेंट करा.",
              "मासिक (₹99) या वार्षिक (₹799) प्लान चुनकर अपना 10-अंकों का मोबाइल नंबर डालें और Razorpay पर सुरक्षित भुगतान करें।",
              "Choose Monthly (₹99) or Annual (₹799), enter your 10-digit mobile number, and pay securely on Razorpay.",
            ),
          )}
        </>
      ),
    },
    {
      icon: LogIn,
      title: text("मोबाईल व्हेरिफिकेशन", "मोबाइल सत्यापन", "Mobile verification"),
      description: (
        <>
          {t(
            text(
              "Razorpay वर पेमेंट पूर्ण होताच तुमचे पेज ",
              "Razorpay पर भुगतान पूरा होते ही आपका पेज ",
              "As soon as payment completes on Razorpay, you are redirected to ",
            ),
          )}
          <a
            href={APP_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#0D2B1D] underline decoration-[#D99B26] underline-offset-2 hover:text-[#16422D]"
          >
            app.gavranfarm.in
          </a>
          {t(
            text(
              " वर उघडते, जिथे तुमचा मोबाईल नंबर आपोआप व्हेरिफाय होतो (मदत WhatsApp: +91 9185266472).",
              " पर खुलता है, जहाँ आपका मोबाइल नंबर अपने आप सत्यापित होता है (मदद WhatsApp: +91 9185266472)।",
              " where your mobile number is verified automatically (WhatsApp help: +91 9185266472).",
            ),
          )}
        </>
      ),
    },
    {
      icon: BookOpen,
      title: text("प्लॅन आपोआप अ‍ॅक्टिव्ह", "प्लान अपने आप एक्टिव", "Plan activates instantly"),
      description: (
        <>
          {t(
            text(
              "ईमेल किंवा पासवर्डशिवाय तुमचा PRO प्लॅन लगेच सुरू होतो (वार्षिक प्लॅनसोबत ₹99 चे ई-बुकही आपोआप अनलॉक होते).",
              "ईमेल या पासवर्ड के बिना आपका PRO प्लान तुरंत शुरू हो जाता है (वार्षिक प्लान के साथ ₹99 की ई-बुक भी अपने आप अनलॉक होती है)।",
              "Your PRO plan starts right away without email or password (Annual plan also unlocks the ₹99 e-book automatically).",
            ),
          )}
        </>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-5xl">
      {/* Compact Header */}
      <div className="mx-auto mb-5 max-w-2xl text-center text-forest-foreground sm:mb-6">
        <p className="agri-kicker">
          {t(text("स्मार्ट फार्म. स्पष्ट प्लॅन्स.", "स्मार्ट फार्म। स्पष्ट प्लान।", "SMART FARM. SIMPLE PLANS."))}
        </p>
        <h2 className="mt-1.5 text-3xl leading-tight text-[#FAF7F0] sm:text-4xl [text-wrap:balance]">
          {t(
            text(
              "तुमच्या प्रगतीसाठी योग्य प्लॅन",
              "आपकी प्रगति के लिए सही प्लान",
              "A plan for your next chapter",
            ),
          )}
        </h2>
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-forest-foreground/85 sm:text-sm">
          <ShieldCheck className="size-4 shrink-0 text-gold" />
          <p className="font-medium">
            {t(
              text(
                "मोफत प्लॅन कायमस्वरूपी उपलब्ध · किंवा PRO सह अमर्यादित सुविधा घ्या",
                "मुफ़्त प्लान हमेशा उपलब्ध · या PRO के साथ असीमित सुविधाएं पाएं",
                "Free plan available forever · or unlock unlimited features with PRO",
              ),
            )}
          </p>
        </div>
      </div>

      {/* Free vs PRO Comparison Table */}
      <FreeVsProComparison />

      {/* Structured Light Container with Side-by-Side Light Pricing Cards */}
      <div className="rounded-2xl border border-[#E6DFD3] bg-[#FAF7F0] p-4 text-card-foreground shadow-lift sm:p-6">
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {(["monthly", "yearly"] as const).map((plan) => {
            const isYearly = plan === "yearly";
            return (
              <article
                key={plan}
                className={`card-lift-glow flex flex-col justify-between rounded-xl bg-white p-5 sm:p-6 ${
                  isYearly ? "border-2 border-gold shadow-soft" : "border border-[#E6DFD3]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                        isYearly
                          ? "bg-gold text-gold-foreground"
                          : "border border-[#E6DFD3] bg-[#F3EDE2] text-primary"
                      }`}
                    >
                      {isYearly
                        ? t(
                            text(
                              "🔥 सर्वोत्तम ऑफर (Combo)",
                              "🔥 सर्वश्रेष्ठ ऑफर (Combo)",
                              "🔥 BEST OFFER · COMBO",
                            ),
                          )
                        : t(text("लवचिक मासिक प्लॅन", "लचीला मासिक प्लान", "FLEXIBLE MONTHLY"))}
                    </span>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6DFD3] pb-3.5">
                    <h3 className="text-xl font-bold text-primary sm:text-2xl">
                      {isYearly
                        ? t(text("वार्षिक PRO", "वार्षिक PRO", "Annual PRO"))
                        : t(text("मासिक PRO", "मासिक PRO", "Monthly PRO"))}
                    </h3>
                    <p className="text-3xl font-extrabold text-primary tabular-nums sm:text-4xl">
                      ₹{FARM_OFFER[plan]}
                      <span className="ml-1 text-sm font-medium text-muted-foreground">
                        /{" "}
                        {isYearly
                          ? t(text("वर्ष", "वर्ष", "year"))
                          : t(text("महिना", "महीना", "month"))}
                      </span>
                    </p>
                  </div>

                  <ul className="mt-3.5 space-y-2 text-sm text-foreground/85">
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>
                        {t(
                          text(
                            "बॅच, अंडी, खाद्य, लसीकरण आणि हिशोब",
                            "बैच, अंडे, फ़ीड, टीकाकरण और हिसाब",
                            "Batches, eggs, feed, vaccination & accounts",
                          ),
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>
                        {t(
                          text(
                            "मोबाईल व लॅपटॉपवर 24x7 सुरक्षित नोंदी",
                            "मोबाइल व लैपटॉप पर 24x7 सुरक्षित रिकॉर्ड",
                            "Secure 24x7 records on mobile & laptop",
                          ),
                        )}
                      </span>
                    </li>
                  </ul>

                  {isYearly && (
                    <div className="mt-3.5 rounded-lg border border-gold/50 bg-[#FDF8EC] px-3.5 py-2.5 text-xs leading-relaxed text-primary sm:text-sm">
                      <span className="font-bold text-[#8C6112]">
                        {t(text("मोफत बोनस: ", "मुफ़्त बोनस: ", "FREE BONUS: "))}
                      </span>
                      {t(
                        text(
                          "₹99 चे 50-धड्यांचे (150+ पानांचे) गावरान कुक्कुटपालन ई-बुक पूर्णपणे मोफत!",
                          "₹99 की 50-अध्याय (150+ पेज) वाली देशी पोल्ट्री ई-बुक बिल्कुल मुफ़्त!",
                          "₹99, 50-chapter, 150+ page desi poultry e-book included completely free!",
                        ),
                      )}
                    </div>
                  )}
                </div>

                <Button
                  type="button"
                  variant={isYearly ? "gold" : "farm"}
                  size="lg"
                  className="mt-5 w-full font-bold shadow-soft"
                  onClick={() => openPayment(plan)}
                >
                  <span>
                    {isYearly
                      ? t(
                          text(
                            "वार्षिक PRO निवडा (₹799 / वर्ष)",
                            "वार्षिक PRO चुनें (₹799 / वर्ष)",
                            "Choose Annual PRO (₹799 / yr)",
                          ),
                        )
                      : t(
                          text(
                            "मासिक PRO निवडा (₹99 / महिना)",
                            "मासिक PRO चुनें (₹99 / महीना)",
                            "Choose Monthly PRO (₹99 / mo)",
                          ),
                        )}
                  </span>
                  <ArrowUpRight />
                </Button>
              </article>
            );
          })}
        </div>

        {/* Compact 3-Step Activation Footer Strip */}
        <div className="mt-5 border-t border-[#E6DFD3] pt-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-primary sm:text-lg">
              {t(
                text(
                  "पेमेंटनंतर ॲप कसे सुरू करावे?",
                  "भुगतान के बाद ऐप कैसे शुरू करें?",
                  "How do I start after payment?",
                ),
              )}
            </h3>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-primary underline underline-offset-4 hover:text-gold sm:text-sm"
            >
              {t(text("मदत", "मदद", "Support"))}: {WHATSAPP_DISPLAY}
            </a>
          </div>
          <ol className="grid gap-3 md:grid-cols-3 md:gap-4">
            {steps.map((step, index) => (
              <li
                key={step.title.en}
                className="flex items-start gap-3 rounded-xl border border-[#D99B26]/40 bg-white p-3.5 shadow-xs"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#D99B26]/60 bg-[#F4C95D]/20 text-[#0D2B1D]">
                  <step.icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#8C6112]">
                    {t(text("पायरी", "चरण", "STEP"))} {index + 1}
                  </p>
                  <h4 className="text-sm font-bold text-[#0D2B1D]">{t(step.title)}</h4>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
