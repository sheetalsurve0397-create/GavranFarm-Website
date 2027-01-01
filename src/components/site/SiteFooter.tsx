import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Instagram, MapPin, MessageCircle } from "lucide-react";
import { usePaymentModal } from "@/components/agri/PaymentModalProvider";
import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import {
  APP_SITE_URL,
  FACEBOOK_URL,
  FARM_ADDRESS,
  INSTAGRAM_URL,
  SUPPORT_EMAIL,
  WHATSAPP_DISPLAY,
  whatsappLink,
  whatsappSupportMessage,
} from "@/lib/site";

export function SiteFooter() {
  const t = useT();
  const { lang } = useLang();
  const { openCheckPurchase } = usePaymentModal();

  return (
    <footer className="farm-emerald-canvas border-t-2 border-[#F4C95D]/40 text-forest-foreground">
      <div className="agri-wrap py-8 sm:py-11">
        <div className="flex flex-col gap-3 border-b border-forest-foreground/15 pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-6">
          <div className="flex items-center gap-3">
            <img
              src="/gavranfarm-logo.jpg"
              width="48"
              height="48"
              className="size-11 shrink-0 rounded-full border border-gold/40 sm:size-12"
              alt="GavRan Farm logo"
            />
            <div className="min-w-0">
              <p className="text-base leading-tight font-bold text-forest-foreground sm:text-xl">
                {t(
                  text(
                    "GavRan Farm — मातीचा सुगंध, तंत्रज्ञानाची साथ",
                    "GavRan Farm — मिट्टी की खुशबू, तकनीक का साथ",
                    "GavRan Farm — Rooted in soil, driven by tech",
                  ),
                )}
              </p>
              <p className="mt-0.5 text-xs text-forest-foreground/70">Desi • Fresh • Healthy</p>
            </div>
          </div>

          <p className="flex items-start gap-1.5 text-xs text-forest-foreground/80 sm:text-sm">
            <MapPin className="mt-0.5 size-3.5 shrink-0 text-gold sm:size-4" />
            <span>{t(FARM_ADDRESS)}</span>
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="text-sm font-bold text-gold sm:text-base">
              {t(text("उत्पादने", "उत्पाद", "Products"))}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-[13px] text-forest-foreground/85 sm:mt-3 sm:space-y-2 sm:text-sm">
              <li>
                <a
                  href={APP_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-gold hover:underline"
                >
                  <span>{t(text("स्मार्ट ट्रॅकर ॲप", "स्मार्ट ट्रैकर ऐप", "Smart Tracker App"))}</span>
                  <ArrowUpRight className="size-3.5 shrink-0" />
                </a>
              </li>
              <li>
                <Link to="/ebook" className="hover:text-gold hover:underline">
                  {t(text("ई-बुक (₹99)", "ई-बुक (₹99)", "E-book (₹99)"))}
                </Link>
              </li>
              <li>
                <Link to="/plans" className="hover:text-gold hover:underline">
                  {t(
                    text(
                      "PRO प्लॅन्स (₹99 / ₹799)",
                      "PRO प्लान (₹99 / ₹799)",
                      "PRO Plans (₹99 / ₹799)",
                    ),
                  )}
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-gold hover:underline">
                  {t(
                    text(
                      "पिल्ली व इंक्युबेटर (प्री-बुकिंग)",
                      "चूज़े व इनक्यूबेटर (प्री-बुकिंग)",
                      "Chicks & Incubators (Pre-Booking)",
                    ),
                  )}
                </Link>
              </li>
              <li>
                <Link to="/lab" className="hover:text-gold hover:underline">
                  {t(text("फार्म लॅब व उत्पादने", "फार्म लैब व उत्पाद", "Farm Lab & Products"))}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gold sm:text-base">
              {t(text("मार्गदर्शन व मदत", "मार्गदर्शन व मदद", "Guidance & Help"))}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-[13px] text-forest-foreground/85 sm:mt-3 sm:space-y-2 sm:text-sm">
              <li>
                <Link to="/" className="hover:text-gold hover:underline">
                  {t(text("मुख्य पान", "मुख्य पृष्ठ", "Home"))}
                </Link>
              </li>
              <li>
                <Link to="/lab" className="hover:text-gold hover:underline">
                  {t(text("फार्म लॅब प्रवास", "फार्म लैब यात्रा", "Farm Lab Journey"))}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold hover:underline">
                  {t(text("आमच्याबद्दल व FAQ", "हमारे बारे में व FAQ", "About Us & FAQ"))}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openCheckPurchase("ebook")}
                  className="cursor-pointer font-semibold text-gold hover:underline"
                >
                  {t(text("माझी खरेदी तपासा", "मेरी खरीद जाँचें", "Check My Purchase"))}
                </button>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold hover:underline">
                  {t(text("संपर्क", "संपर्क", "Contact"))}
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 border-t border-forest-foreground/15 pt-4 md:col-span-1 md:border-t-0 md:pt-0">
            <h3 className="text-sm font-bold text-gold sm:text-base">
              {t(text("संपर्क आणि धोरणे", "संपर्क और नीतियां", "Contact & Policies"))}
            </h3>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-forest-foreground/90 sm:mt-3 sm:flex-col sm:items-start sm:text-sm">
              <a
                href={whatsappLink(whatsappSupportMessage(lang))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-gold hover:underline"
              >
                <MessageCircle className="size-4 shrink-0 text-gold" />
                <span className="tabular-nums">WhatsApp {WHATSAPP_DISPLAY}</span>
              </a>
              <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-gold hover:underline">
                {SUPPORT_EMAIL}
              </a>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-forest-foreground/75 sm:text-[13px]">
              <Link to="/privacy" className="hover:text-gold hover:underline">
                {t(text("गोपनीयता धोरण", "गोपनीयता नीति", "Privacy Policy"))}
              </Link>
              <span aria-hidden="true" className="text-forest-foreground/30">
                ·
              </span>
              <Link to="/terms" className="hover:text-gold hover:underline">
                {t(text("अटी व शर्ती", "नियम व शर्तें", "Terms"))}
              </Link>
              <span aria-hidden="true" className="text-forest-foreground/30">
                ·
              </span>
              <Link to="/refund" className="hover:text-gold hover:underline">
                {t(text("परतावा धोरण", "रिफंड नीति", "Refund Policy"))}
              </Link>
            </div>
            <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram — GavRan Farm"
                title="Instagram — GavRan Farm"
                className="group inline-flex items-center gap-1.5 rounded-lg border border-gold/55 bg-[#0D2B1D] px-3 py-1.5 text-xs font-bold whitespace-nowrap text-[#FAF7F0] shadow-soft transition-all hover:border-gold hover:bg-gold hover:text-[#0D2B1D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <Instagram className="size-3.5 shrink-0 text-gold transition-colors group-hover:text-[#0D2B1D]" />
                <span>Instagram</span>
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook — GavRan Farm"
                title="Facebook — GavRan Farm"
                className="group inline-flex items-center gap-1.5 rounded-lg border border-gold/55 bg-[#0D2B1D] px-3 py-1.5 text-xs font-bold whitespace-nowrap text-[#FAF7F0] shadow-soft transition-all hover:border-gold hover:bg-gold hover:text-[#0D2B1D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <Facebook className="size-3.5 shrink-0 text-gold transition-colors group-hover:text-[#0D2B1D]" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-forest-foreground/15 pt-4 text-[11px] text-forest-foreground/65 sm:text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>© {new Date().getFullYear()} GavRan Farm · Desi • Fresh • Healthy</p>
            <Link
              to="/manage"
              className="text-forest-foreground/35 transition-colors hover:text-forest-foreground/75"
            >
              {t(text("फार्म कार्यालय", "फार्म कार्यालय", "Desk"))}
            </Link>
          </div>
          <Link to="/contact" className="underline underline-offset-4 hover:text-forest-foreground">
            {t(text("आमच्याशी संपर्क साधा", "हमसे संपर्क करें", "Contact us"))}
          </Link>
        </div>
      </div>
    </footer>
  );
}
