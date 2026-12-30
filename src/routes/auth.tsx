import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Crown, Lock, Smartphone, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EntryShell } from "@/components/agri/EntryShell";
import { usePaymentModal } from "@/components/agri/PaymentModalProvider";
import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import {
  APP_SITE_URL,
  FARM_OFFER,
  WHATSAPP_DISPLAY,
  isValidIndianMobile,
  normalizeIndianMobile,
  whatsappLink,
  whatsappSupportMessage,
} from "@/lib/site";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "मोबाईल लॉगिन | GavRan Farm One-Click Login" },
      {
        name: "description",
        content: "ईमेल किंवा पासवर्डशिवाय फक्त 10-अंकी मोबाईल नंबरने GavRan Farm ॲप व प्लॅन्स सुरू करा.",
      },
      { property: "og:title", content: "GavRan Farm — One-Click Mobile Login" },
      {
        property: "og:description",
        content: "Access your GavRan Farm Smart Tracker plan with your 10-digit mobile number.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const t = useT();
  const { lang } = useLang();
  const { openPayment } = usePaymentModal();
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState<string | null>(null);

  const cleanMobile = normalizeIndianMobile(mobile);
  const mobileValid = isValidIndianMobile(cleanMobile);
  const appLoginUrl = (() => {
    const url = new URL(APP_SITE_URL);
    if (mobileValid) {
      url.searchParams.set("phone", cleanMobile);
    }
    return url.toString();
  })();

  const handleSubmit = (e: FormEvent) => {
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
      return;
    }
    window.location.assign(appLoginUrl);
  };

  return (
    <EntryShell
      title={t(
        text(
          "वन-क्लिक मोबाईल नंबर लॉगिन",
          "वन-क्लिक मोबाइल नंबर लॉगिन",
          "One-Click Mobile Number Login",
        ),
      )}
    >
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {t(
          text(
            "ईमेल किंवा पासवर्डची गरज नाही. app.gavranfarm.in वर जाण्यासाठी फक्त तुमचा 10-अंकी मोबाईल नंबर टाका.",
            "ईमेल या पासवर्ड की ज़रूरत नहीं। app.gavranfarm.in पर जाने के लिए सिर्फ 10-अंकों का मोबाइल नंबर डालें।",
            "No email or password needed. Enter your 10-digit mobile number to open app.gavranfarm.in.",
          ),
        )}
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-left">
        <div className="space-y-1.5">
          <Label
            htmlFor="mobile-login"
            className="flex items-center gap-1.5 font-bold text-primary"
          >
            <Smartphone className="size-4 text-gold" />
            {t(text("10-अंकी मोबाईल नंबर", "10-अंकों का मोबाइल नंबर", "10-digit mobile number"))}
          </Label>
          <div className="flex items-center overflow-hidden rounded-xl border border-input bg-white focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
            <span className="border-r border-border bg-muted px-3 py-2.5 text-sm font-bold text-primary">
              +91
            </span>
            <Input
              id="mobile-login"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder={t(
                text(
                  "10 अंकी मोबाईल नंबर टाका",
                  "10 अंकों का मोबाइल नंबर डालें",
                  "Enter 10-digit mobile number",
                ),
              )}
              value={cleanMobile}
              onChange={(e) => {
                setMobile(normalizeIndianMobile(e.target.value));
                if (error) setError(null);
              }}
              className="h-11 border-0 bg-transparent text-base font-bold tracking-wider tabular-nums shadow-none placeholder:text-sm placeholder:font-medium placeholder:tracking-normal placeholder:text-muted-foreground/80 focus-visible:ring-0"
            />
          </div>
          {error && <p className="text-xs font-semibold text-destructive">{error}</p>}
        </div>

        <Button type="submit" variant="farm" size="xl" className="w-full font-bold">
          <span>{t(text("ॲपमध्ये प्रवेश करा", "ऐप में प्रवेश करें", "Open App with Mobile"))}</span>
          <ArrowUpRight className="size-4" />
        </Button>
      </form>

      <div className="mt-6 border-t border-border pt-5 text-left">
        <p className="mb-3 text-center text-xs font-bold text-primary">
          {t(text("नवीन प्लॅन किंवा ई-बुक खरेदी करा", "नया प्लान या ई-बुक खरीदें", "Buy a Plan or E-Book"))}
        </p>
        <div className="grid gap-2">
          <Button
            type="button"
            variant="gold"
            size="default"
            className="w-full justify-between font-bold"
            onClick={() => openPayment("yearly")}
          >
            <span className="inline-flex items-center gap-1.5">
              <Crown className="size-4" />
              {t(
                text("वार्षिक PRO (ई-बुक मोफत)", "वार्षिक PRO (ई-बुक मुफ़्त)", "Annual PRO (Free E-book)"),
              )}
            </span>
            <span className="tabular-nums">₹{FARM_OFFER.yearly}</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="default"
            className="w-full justify-between font-semibold"
            onClick={() => openPayment("monthly")}
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="size-4 text-gold" />
              {t(text("मासिक PRO प्लॅन", "मासिक PRO प्लान", "Monthly PRO Plan"))}
            </span>
            <span className="tabular-nums">₹{FARM_OFFER.monthly}</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="default"
            className="w-full justify-between font-semibold"
            onClick={() => openPayment("ebook")}
          >
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="size-4 text-gold" />
              {t(text("मराठी ई-बुक (PDF)", "मराठी ई-बुक (PDF)", "Marathi E-Book (PDF)"))}
            </span>
            <span className="tabular-nums">₹{FARM_OFFER.ebook}</span>
          </Button>
        </div>
      </div>

      <p className="mt-5 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 border-t border-border pt-3.5 text-center text-[11px] font-medium text-muted-foreground">
        <Lock className="size-3 shrink-0 text-gold" />
        <span>Single Device Lock</span>
        <span aria-hidden="true">•</span>
        <span>
          {t(text("WhatsApp मदत: ", "WhatsApp मदद: ", "WhatsApp Support: "))}
          <a
            href={whatsappLink(whatsappSupportMessage(lang, "pro"))}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-primary underline decoration-gold underline-offset-2 tabular-nums hover:text-primary/80"
          >
            {WHATSAPP_DISPLAY}
          </a>
        </span>
      </p>
    </EntryShell>
  );
}
