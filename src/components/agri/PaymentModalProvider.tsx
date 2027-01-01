import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Crown,
  Lock,
  ReceiptText,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import {
  FARM_OFFER,
  WHATSAPP_DISPLAY,
  buildPurchaseAccessUrl,
  buildRazorpayPaymentUrl,
  getPlanRedirectUrl,
  isValidIndianMobile,
  normalizeIndianMobile,
  whatsappLink,
  whatsappPurchaseHelpMessage,
  whatsappSupportMessage,
  type PaymentPlanId,
  type PurchaseLookupTarget,
} from "@/lib/site";

const PENDING_STORAGE_KEY = "gavranfarm_pending_mobile_payment";

type PendingPaymentState = {
  plan: PaymentPlanId;
  mobile: string;
  startedAt: number;
};

type PaymentModalContextValue = {
  openPayment: (plan: PaymentPlanId) => void;
  closePayment: () => void;
  openCheckPurchase: (target?: PurchaseLookupTarget) => void;
};

const PaymentModalContext = createContext<PaymentModalContextValue | null>(null);

export function usePaymentModal(): PaymentModalContextValue {
  const ctx = useContext(PaymentModalContext);
  if (!ctx) {
    throw new Error("usePaymentModal must be used inside PaymentModalProvider");
  }
  return ctx;
}

const PLAN_META: Record<
  PaymentPlanId,
  {
    name: ReturnType<typeof text>;
    badge: ReturnType<typeof text>;
    price: number;
    period: ReturnType<typeof text>;
    targetLabel: string;
    note: ReturnType<typeof text>;
    icon: typeof BookOpen;
  }
> = {
  ebook: {
    name: text("मराठी ई-बुक (PDF)", "मराठी ई-बुक (PDF)", "Marathi E-Book (PDF)"),
    badge: text("50% OFF · झटपट अ‍ॅक्सेस", "50% OFF · तुरंत एक्सेस", "50% OFF · Instant Access"),
    price: FARM_OFFER.ebook,
    period: text("एकदाच पेमेंट", "एक बार भुगतान", "one-time"),
    targetLabel: "ebook.gavranfarm.in",
    note: text(
      "पेमेंटनंतर ebook.gavranfarm.in वर तुमचा मोबाईल नंबर व्हेरिफाय होऊन ई-बुक लगेच उघडेल.",
      "भुगतान के बाद ebook.gavranfarm.in पर आपका मोबाइल नंबर सत्यापित होकर ई-बुक तुरंत खुल जाएगी।",
      "After payment, your mobile number is verified on ebook.gavranfarm.in and the e-book unlocks automatically.",
    ),
    icon: BookOpen,
  },
  monthly: {
    name: text("मासिक PRO प्लॅन", "मासिक PRO प्लान", "Monthly PRO Plan"),
    badge: text("लवचिक मासिक", "लचीला मासिक", "Flexible Monthly"),
    price: FARM_OFFER.monthly,
    period: text("महिना", "महीना", "month"),
    targetLabel: "app.gavranfarm.in",
    note: text(
      "पेमेंटनंतर app.gavranfarm.in वर तुमचा मोबाईल नंबर व्हेरिफाय होऊन PRO लगेच अ‍ॅक्टिव्ह होईल.",
      "भुगतान के बाद app.gavranfarm.in पर आपका मोबाइल नंबर सत्यापित होकर PRO तुरंत एक्टिव हो जाएगा।",
      "After payment, your mobile number is verified on app.gavranfarm.in and PRO activates automatically.",
    ),
    icon: Sparkles,
  },
  yearly: {
    name: text("वार्षिक PRO प्लॅन (Combo)", "वार्षिक PRO प्लान (Combo)", "Annual PRO Plan (Combo)"),
    badge: text("🔥 ₹99 चे ई-बुक पूर्णपणे मोफत!", "🔥 ₹99 की ई-बुक बिल्कुल मुफ़्त!", "🔥 ₹99 E-book Free!"),
    price: FARM_OFFER.yearly,
    period: text("वर्ष", "वर्ष", "year"),
    targetLabel: "app.gavranfarm.in",
    note: text(
      "पेमेंटनंतर app.gavranfarm.in वर मोबाईल नंबर व्हेरिफाय होऊन वार्षिक PRO व ₹99 चे ई-बुक दोन्ही लगेच सुरू होतील.",
      "भुगतान के बाद app.gavranfarm.in पर मोबाइल नंबर सत्यापित होकर वार्षिक PRO और ₹99 की ई-बुक दोनों तुरंत शुरू हो जाएंगे।",
      "After payment, your mobile number is verified on app.gavranfarm.in to unlock Annual PRO and the free ₹99 e-book automatically.",
    ),
    icon: Crown,
  },
};

function readPendingPayment(): PendingPaymentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PENDING_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PendingPaymentState>;
    if (
      (parsed.plan === "ebook" || parsed.plan === "monthly" || parsed.plan === "yearly") &&
      typeof parsed.mobile === "string" &&
      isValidIndianMobile(parsed.mobile)
    ) {
      return {
        plan: parsed.plan,
        mobile: normalizeIndianMobile(parsed.mobile),
        startedAt: typeof parsed.startedAt === "number" ? parsed.startedAt : Date.now(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function savePendingPayment(state: PendingPaymentState | null): void {
  if (typeof window === "undefined") return;
  try {
    if (!state) window.localStorage.removeItem(PENDING_STORAGE_KEY);
    else window.localStorage.setItem(PENDING_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

export function PaymentModalProvider({ children }: { children: ReactNode }) {
  const t = useT();
  const { lang } = useLang();
  const inputRef = useRef<HTMLInputElement>(null);
  const lookupInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState<PaymentPlanId>("yearly");
  const [mobile, setMobile] = useState("");
  const [step, setStep] = useState<"enter" | "verify">("enter");
  const [error, setError] = useState<string | null>(null);
  const [lookupOpen, setLookupOpen] = useState(false);
  const [lookupTarget, setLookupTarget] = useState<PurchaseLookupTarget>("ebook");
  const [lookupError, setLookupError] = useState<string | null>(null);

  useEffect(() => {
    const saved = readPendingPayment();
    if (saved) {
      setMobile(saved.mobile);
    }
  }, []);

  const openPayment = useCallback((nextPlan: PaymentPlanId) => {
    const saved = readPendingPayment();
    setPlan(nextPlan);
    if (saved?.mobile && isValidIndianMobile(saved.mobile)) {
      setMobile(saved.mobile);
    }
    setLookupOpen(false);
    setStep("enter");
    setError(null);
    setOpen(true);
  }, []);

  const closePayment = useCallback(() => {
    setOpen(false);
    setError(null);
  }, []);

  const openCheckPurchase = useCallback((nextTarget: PurchaseLookupTarget = "ebook") => {
    const saved = readPendingPayment();
    if (saved?.mobile && isValidIndianMobile(saved.mobile)) {
      setMobile(saved.mobile);
    }
    setOpen(false);
    setLookupTarget(nextTarget);
    setLookupError(null);
    setLookupOpen(true);
  }, []);

  const cleanMobile = normalizeIndianMobile(mobile);
  const mobileValid = isValidIndianMobile(cleanMobile);
  const meta = PLAN_META[plan];
  const PlanIcon = meta.icon;
  const paymentUrl = buildRazorpayPaymentUrl(plan, cleanMobile);
  const redirectUrl = getPlanRedirectUrl(plan, cleanMobile);
  const lookupUrl = buildPurchaseAccessUrl(lookupTarget, cleanMobile);

  const handleInvalidSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!mobileValid) {
      setError(
        t(
          text(
            "कृपया योग्य 10-अंकी मोबाईल नंबर टाका.",
            "कृपया सही 10-अंकों का मोबाइल नंबर दर्ज करें।",
            "Please enter a valid 10-digit mobile number.",
          ),
        ),
      );
      inputRef.current?.focus();
    }
  };

  const handleLookupInvalidSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!mobileValid) {
      setLookupError(
        t(
          text(
            "कृपया पेमेंटवेळी वापरलेला योग्य 10-अंकी मोबाईल नंबर टाका.",
            "कृपया भुगतान के समय इस्तेमाल किया गया सही 10-अंकों का मोबाइल नंबर डालें।",
            "Please enter the valid 10-digit mobile number used during payment.",
          ),
        ),
      );
      lookupInputRef.current?.focus();
    }
  };

  const handleStartPayment = () => {
    setError(null);
    savePendingPayment({
      plan,
      mobile: cleanMobile,
      startedAt: Date.now(),
    });
    setStep("verify");
  };

  const handleLookupOpen = () => {
    setLookupError(null);
    savePendingPayment({
      plan: lookupTarget === "ebook" ? "ebook" : "yearly",
      mobile: cleanMobile,
      startedAt: Date.now(),
    });
  };

  const value = useMemo(
    () => ({ openPayment, closePayment, openCheckPurchase }),
    [openPayment, closePayment, openCheckPurchase],
  );

  return (
    <PaymentModalContext.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md overflow-hidden rounded-3xl border-2 border-[#D99B26]/65 bg-[#FAF7F0] p-0 text-[#0D2B1D] shadow-lift">
          {/* Header Banner */}
          <div className="bg-gradient-to-br from-[#0D2B1D] via-[#113524] to-[#16422D] px-6 pt-6 pb-5 text-[#FAF7F0]">
            <div className="flex items-center gap-2 pr-6">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#F4C95D]/50 bg-[#F4C95D]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#F4C95D]">
                <PlanIcon className="size-3.5" />
                {t(meta.badge)}
              </span>
            </div>
            <DialogHeader className="mt-3 text-left">
              <DialogTitle className="flex items-baseline justify-between gap-3 text-xl font-extrabold text-[#FAF7F0] sm:text-2xl">
                <span>{t(meta.name)}</span>
                <span className="shrink-0 text-2xl text-[#F4C95D] tabular-nums sm:text-3xl">
                  ₹{meta.price}
                </span>
              </DialogTitle>
              <DialogDescription className="text-xs text-[#FAF7F0]/80 sm:text-sm">
                {t(
                  text(
                    "ईमेल किंवा पासवर्डची गरज नाही — फक्त 10-अंकी मोबाईल नंबर टाकून झटपट सुरू करा.",
                    "ईमेल या पासवर्ड की ज़रूरत नहीं — सिर्फ 10-अंकों का मोबाइल नंबर डालें।",
                    "No email or password needed — just enter your 10-digit mobile number.",
                  ),
                )}{" "}
                <span className="text-[#F4C95D]">({t(meta.period)})</span>
              </DialogDescription>
            </DialogHeader>
          </div>

          {/* Body */}
          <div className="px-6 py-5 sm:py-6">
            {step === "enter" ? (
              <form onSubmit={handleInvalidSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="gavran-mobile-payment-input"
                    className="flex items-center gap-1.5 text-sm font-bold text-[#0D2B1D]"
                  >
                    <Smartphone className="size-4 text-[#8C6112]" />
                    {t(
                      text(
                        "तुमचा 10-अंकी मोबाईल नंबर",
                        "आपका 10-अंकों का मोबाइल नंबर",
                        "Your 10-digit mobile number",
                      ),
                    )}
                  </Label>
                  <div className="flex items-center overflow-hidden rounded-xl border-2 border-[#D99B26]/65 bg-white shadow-xs transition-colors focus-within:border-[#0D2B1D] focus-within:ring-2 focus-within:ring-[#D99B26]/35">
                    <span className="border-r border-[#E6DFD3] bg-[#F3EDE2] px-3.5 py-3 text-base font-bold text-[#0D2B1D] select-none">
                      +91
                    </span>
                    <Input
                      ref={inputRef}
                      id="gavran-mobile-payment-input"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      autoFocus
                      maxLength={14}
                      placeholder={t(
                        text(
                          "10 अंकी मोबाईल नंबर टाका",
                          "10 अंकों का मोबाइल नंबर डालें",
                          "Enter 10-digit mobile number",
                        ),
                      )}
                      value={cleanMobile}
                      onChange={(e) => {
                        const next = normalizeIndianMobile(e.target.value);
                        setMobile(next);
                        if (error) setError(null);
                      }}
                      className="h-12 border-0 bg-transparent px-3.5 text-lg font-bold tracking-wider text-[#0D2B1D] tabular-nums shadow-none placeholder:text-sm placeholder:font-medium placeholder:tracking-normal placeholder:text-[#465B50]/70 focus-visible:ring-0"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    {error ? (
                      <p className="font-semibold text-destructive">{error}</p>
                    ) : mobileValid ? (
                      <p className="inline-flex items-center gap-1 font-semibold text-[#1B8A4B]">
                        <Check className="size-3.5" />
                        {t(text("नंबर योग्य आहे", "नंबर सही है", "Valid mobile number"))}
                      </p>
                    ) : (
                      <p className="text-[#465B50]">
                        {t(
                          text(
                            "याच नंबरने तुमचा प्लॅन आपोआप अ‍ॅक्टिव्ह होईल.",
                            "इसी नंबर से आपका प्लान अपने आप एक्टिव होगा।",
                            "Your plan activates automatically with this number.",
                          ),
                        )}
                      </p>
                    )}
                    <span className="shrink-0 font-semibold text-[#465B50] tabular-nums">
                      {cleanMobile.length}/10
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#D99B26]/40 bg-[#FDF6E3] px-3.5 py-2.5 text-xs leading-relaxed text-[#11291E]/90">
                  {t(meta.note)}
                </div>

                {mobileValid ? (
                  <a
                    href={paymentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleStartPayment}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D99B26] to-[#F4C95D] px-6 text-base font-extrabold text-[#0D2B1D] shadow-soft transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2B1D] focus-visible:ring-offset-2"
                  >
                    <span>{t(text("पेमेंट करा →", "भुगतान करें →", "Pay Now →"))}</span>
                  </a>
                ) : (
                  <Button
                    type="submit"
                    variant="gold"
                    size="xl"
                    className="w-full font-extrabold shadow-soft"
                  >
                    <span>{t(text("पेमेंट करा →", "भुगतान करें →", "Pay Now →"))}</span>
                  </Button>
                )}

                <div className="pt-1 text-center">
                  <a
                    href={redirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0D2B1D] underline decoration-[#D99B26] underline-offset-4 transition-colors hover:text-[#16422D] sm:text-[13px]"
                  >
                    <span>
                      {plan === "ebook"
                        ? t(
                            text(
                              "आधीच पेमेंट केले आहे? ई-बुक उघडा",
                              "पहले ही भुगतान कर चुके हैं? ई-बुक खोलें",
                              "Already paid? Open E-Book",
                            ),
                          )
                        : t(
                            text(
                              "आधीच पेमेंट केले आहे? ॲप उघडा",
                              "पहले ही भुगतान कर चुके हैं? ऐप खोलें",
                              "Already paid? Open App",
                            ),
                          )}
                    </span>
                    <ArrowRight className="size-3.5 text-[#8C6112]" />
                  </a>
                </div>

                <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 border-t border-[#E6DFD3] pt-3 text-center text-[11px] font-medium text-[#465B50]">
                  <Lock className="size-3 shrink-0 text-[#8C6112]" />
                  <span>Single Device Lock</span>
                  <span aria-hidden="true">•</span>
                  <span>
                    {t(text("WhatsApp मदत: ", "WhatsApp मदद: ", "WhatsApp Support: "))}
                    <a
                      href={whatsappLink(
                        whatsappSupportMessage(lang, plan === "ebook" ? "general" : "pro"),
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0D2B1D] underline decoration-[#D99B26] underline-offset-2 tabular-nums hover:text-[#16422D]"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </span>
                </p>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-2xl border border-[#1B8A4B]/35 bg-[#1B8A4B]/10 p-4">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#1B8A4B]" />
                  <div className="min-w-0 text-sm">
                    <p className="font-bold text-[#0D2B1D]">
                      {t(
                        text(
                          "Razorpay पेमेंट पेज उघडले आहे!",
                          "Razorpay भुगतान पेज खुल गया है!",
                          "Razorpay payment page opened!",
                        ),
                      )}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#11291E]/85">
                      {t(
                        text(
                          "पेमेंट पूर्ण होताच खालील बटनावर क्लिक करून तुमचा प्लॅन सुरू करा:",
                          "भुगतान पूरा होने के बाद नीचे दिए बटन पर क्लिक करके अपना प्लान शुरू करें:",
                          "Once payment completes, tap the button below to verify & activate:",
                        ),
                      )}
                    </p>
                    <p className="mt-1.5 text-xs font-bold text-[#0D2B1D] tabular-nums">
                      +91 {cleanMobile} → {meta.targetLabel}
                    </p>
                  </div>
                </div>

                <a
                  href={redirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0D2B1D] px-5 text-sm font-extrabold text-[#FAF7F0] shadow-soft transition-colors hover:bg-[#16422D] sm:text-base"
                >
                  <span>
                    {plan === "ebook"
                      ? t(
                          text(
                            "पेमेंट झाले — ई-बुक उघडा",
                            "भुगतान हो गया — ई-बुक खोलें",
                            "Paid — Open My E-Book",
                          ),
                        )
                      : t(
                          text(
                            "पेमेंट झाले — PRO ॲप उघडा",
                            "भुगतान हो गया — PRO ऐप खोलें",
                            "Paid — Open PRO App",
                          ),
                        )}
                  </span>
                  <ArrowUpRight className="size-4 text-[#F4C95D]" />
                </a>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <a
                    href={paymentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8C6112] underline underline-offset-4 hover:text-[#0D2B1D]"
                  >
                    {t(
                      text("Razorpay पुन्हा उघडा", "Razorpay फिर से खोलें", "Reopen Razorpay checkout"),
                    )}
                  </a>
                  <button
                    type="button"
                    onClick={() => setStep("enter")}
                    className="text-[#465B50] underline underline-offset-4 hover:text-[#0D2B1D]"
                  >
                    {t(text("नंबर बदला", "नंबर बदलें", "Change number"))}
                  </button>
                </div>

                <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 border-t border-[#E6DFD3] pt-3 text-center text-[11px] font-medium text-[#465B50]">
                  <Lock className="size-3 shrink-0 text-[#8C6112]" />
                  <span>Single Device Lock</span>
                  <span aria-hidden="true">•</span>
                  <span>
                    {t(text("WhatsApp मदत: ", "WhatsApp मदद: ", "WhatsApp Support: "))}
                    <a
                      href={whatsappLink(
                        whatsappSupportMessage(lang, plan === "ebook" ? "general" : "pro"),
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0D2B1D] underline decoration-[#D99B26] underline-offset-2 tabular-nums hover:text-[#16422D]"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </span>
                </p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Check My Purchase Dialog */}
      <Dialog open={lookupOpen} onOpenChange={setLookupOpen}>
        <DialogContent className="max-w-md overflow-hidden rounded-3xl border-2 border-[#D99B26]/65 bg-[#FAF7F0] p-0 text-[#0D2B1D] shadow-lift">
          <div className="bg-gradient-to-br from-[#0D2B1D] via-[#113524] to-[#16422D] px-6 pt-6 pb-5 text-[#FAF7F0]">
            <div className="flex items-center gap-2 pr-6">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#F4C95D]/50 bg-[#F4C95D]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#F4C95D]">
                <ReceiptText className="size-3.5" aria-hidden="true" />
                {t(text("आधीच खरेदी केली?", "पहले ही खरीद चुके हैं?", "Already Purchased?"))}
              </span>
            </div>
            <DialogHeader className="mt-3 text-left">
              <DialogTitle className="text-xl font-extrabold text-[#FAF7F0] sm:text-2xl">
                {t(text("माझी खरेदी तपासा", "मेरी खरीद जाँचें", "Check My Purchase"))}
              </DialogTitle>
              <DialogDescription className="text-xs text-[#FAF7F0]/80 sm:text-sm">
                {t(
                  text(
                    "पेमेंटवेळी वापरलेला 10-अंकी मोबाईल नंबर टाका आणि तुमचे ई-बुक किंवा PRO ॲप लगेच उघडा.",
                    "भुगतान के समय दिया गया 10-अंकों का मोबाइल नंबर डालें और अपनी ई-बुक या PRO ऐप तुरंत खोलें।",
                    "Enter the 10-digit mobile number used at payment to open your e-book or PRO app.",
                  ),
                )}
              </DialogDescription>
            </DialogHeader>
          </div>

          <form onSubmit={handleLookupInvalidSubmit} className="space-y-4 px-6 py-5 sm:py-6">
            <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#E6DFD3] bg-[#F3EDE2] p-1">
              <button
                type="button"
                onClick={() => setLookupTarget("ebook")}
                className={
                  lookupTarget === "ebook"
                    ? "flex items-center justify-center gap-1.5 rounded-lg bg-[#0D2B1D] px-3 py-2 text-xs font-bold text-[#F4C95D] shadow-xs transition-colors sm:text-sm"
                    : "flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#0D2B1D]/80 transition-colors hover:bg-white/60 sm:text-sm"
                }
              >
                <BookOpen className="size-4 shrink-0" aria-hidden="true" />
                <span>{t(text("मराठी ई-बुक", "मराठी ई-बुक", "E-Book"))}</span>
              </button>
              <button
                type="button"
                onClick={() => setLookupTarget("pro")}
                className={
                  lookupTarget === "pro"
                    ? "flex items-center justify-center gap-1.5 rounded-lg bg-[#0D2B1D] px-3 py-2 text-xs font-bold text-[#F4C95D] shadow-xs transition-colors sm:text-sm"
                    : "flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#0D2B1D]/80 transition-colors hover:bg-white/60 sm:text-sm"
                }
              >
                <Crown className="size-4 shrink-0" aria-hidden="true" />
                <span>{t(text("PRO ॲप", "PRO ऐप", "PRO App"))}</span>
              </button>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="gavran-check-purchase-input"
                className="flex items-center gap-1.5 text-sm font-bold text-[#0D2B1D]"
              >
                <Smartphone className="size-4 text-[#8C6112]" aria-hidden="true" />
                {t(
                  text(
                    "तुमचा नोंदणीकृत 10-अंकी मोबाईल नंबर",
                    "आपका पंजीकृत 10-अंकों का मोबाइल नंबर",
                    "Your registered 10-digit mobile number",
                  ),
                )}
              </Label>
              <div className="flex items-center overflow-hidden rounded-xl border-2 border-[#D99B26]/65 bg-white shadow-xs transition-colors focus-within:border-[#0D2B1D] focus-within:ring-2 focus-within:ring-[#D99B26]/35">
                <span className="border-r border-[#E6DFD3] bg-[#F3EDE2] px-3.5 py-3 text-base font-bold text-[#0D2B1D] select-none">
                  +91
                </span>
                <Input
                  ref={lookupInputRef}
                  id="gavran-check-purchase-input"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  autoFocus
                  maxLength={14}
                  placeholder={t(
                    text(
                      "10 अंकी मोबाईल नंबर टाका",
                      "10 अंकों का मोबाइल नंबर डालें",
                      "Enter 10-digit mobile number",
                    ),
                  )}
                  value={cleanMobile}
                  onChange={(e) => {
                    const next = normalizeIndianMobile(e.target.value);
                    setMobile(next);
                    if (lookupError) setLookupError(null);
                  }}
                  className="h-12 border-0 bg-transparent px-3.5 text-lg font-bold tracking-wider text-[#0D2B1D] tabular-nums shadow-none placeholder:text-sm placeholder:font-medium placeholder:tracking-normal placeholder:text-[#465B50]/70 focus-visible:ring-0"
                />
              </div>
              <div className="flex items-center justify-between gap-2 text-xs">
                {lookupError ? (
                  <p className="font-semibold text-destructive">{lookupError}</p>
                ) : mobileValid ? (
                  <p className="inline-flex items-center gap-1 font-semibold text-[#1B8A4B]">
                    <Check className="size-3.5" aria-hidden="true" />
                    {t(text("नंबर योग्य आहे", "नंबर सही है", "Valid mobile number"))}
                  </p>
                ) : (
                  <p className="text-[#465B50]">
                    {lookupTarget === "ebook" ? "ebook.gavranfarm.in" : "app.gavranfarm.in"}
                  </p>
                )}
                <span className="shrink-0 font-semibold text-[#465B50] tabular-nums">
                  {cleanMobile.length}/10
                </span>
              </div>
            </div>

            {mobileValid ? (
              <a
                href={lookupUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLookupOpen}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D99B26] to-[#F4C95D] px-6 text-base font-extrabold text-[#0D2B1D] shadow-soft transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2B1D] focus-visible:ring-offset-2"
              >
                <span>
                  {lookupTarget === "ebook"
                    ? t(text("माझे ई-बुक उघडा", "मेरी ई-बुक खोलें", "Open My E-Book"))
                    : t(text("माझे PRO ॲप उघडा", "मेरा PRO ऐप खोलें", "Open My PRO App"))}
                </span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ) : (
              <Button
                type="submit"
                variant="gold"
                size="xl"
                className="w-full font-extrabold shadow-soft"
              >
                <span>
                  {lookupTarget === "ebook"
                    ? t(text("माझे ई-बुक उघडा", "मेरी ई-बुक खोलें", "Open My E-Book"))
                    : t(text("माझे PRO ॲप उघडा", "मेरा PRO ऐप खोलें", "Open My PRO App"))}
                </span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Button>
            )}

            <p className="border-t border-[#E6DFD3] pt-3 text-center text-xs leading-relaxed text-[#465B50]">
              {t(
                text(
                  "पेमेंट होऊनही अ‍ॅक्सेस मिळाला नाही का? ",
                  "भुगतान के बाद भी एक्सेस नहीं मिला? ",
                  "Paid but didn't get access? ",
                ),
              )}
              <a
                href={whatsappLink(whatsappPurchaseHelpMessage(lang, lookupTarget, cleanMobile))}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0D2B1D] underline decoration-[#D99B26] underline-offset-2 hover:text-[#16422D]"
              >
                {t(text("WhatsApp वर मदत घ्या", "WhatsApp पर मदद लें", "Get help on WhatsApp"))}
              </a>
            </p>
          </form>
        </DialogContent>
      </Dialog>
    </PaymentModalContext.Provider>
  );
}
