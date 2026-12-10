import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Instagram, MapPin, MessageCircle } from "lucide-react";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import {
  EBOOK_SITE_URL,
  FACEBOOK_URL,
  FARM_ADDRESS,
  INSTAGRAM_URL,
  SUPPORT_EMAIL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "@/lib/site";

export function SiteFooter() {
  const t = useT();

  return (
    <footer className="bg-forest text-forest-foreground">
      <div className="agri-wrap py-14">
        <div className="flex flex-col gap-5 border-b border-forest-foreground/20 pb-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/gavranfarm-logo.jpg"
              width="54"
              height="54"
              className="size-14 shrink-0 rounded-full"
              alt="GavRan Farm logo"
            />
            <div>
              <p className="text-xl font-bold text-forest-foreground sm:text-2xl">
                {t(
                  text(
                    "GavRan Farm — मातीचा सुगंध, तंत्रज्ञानाची साथ",
                    "GavRan Farm — मिट्टी की खुशबू, तकनीक का साथ",
                    "GavRan Farm — Rooted in soil, driven by technology",
                  ),
                )}
              </p>
              <p className="mt-1 text-sm text-forest-foreground/70">
                Desi • Fresh • Healthy
              </p>
            </div>
          </div>

          <p className="flex items-start gap-2 text-sm text-forest-foreground/80">
            <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
            <span>{t(FARM_ADDRESS)}</span>
          </p>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-gold">
              {t(text("उत्पादने", "उत्पाद", "Products"))}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-forest-foreground/85">
              <li>
                <Link to="/tracker" className="hover:text-gold hover:underline">
                  {t(text("स्मार्ट ट्रॅकर ॲप", "स्मार्ट ट्रैकर ऐप", "Smart Tracker App"))}
                </Link>
              </li>
              <li>
                <a
                  href={EBOOK_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-gold hover:underline"
                >
                  <span>
                    {t(
                      text(
                        "मराठी ई-बुक (ebook.gavranfarm.in)",
                        "मराठी ई-बुक (ebook.gavranfarm.in)",
                        "Marathi E-book (ebook.gavranfarm.in)",
                      ),
                    )}
                  </span>
                  <ArrowUpRight className="size-3.5 shrink-0" />
                </a>
              </li>
              <li>
                <a href="/#plans" className="hover:text-gold hover:underline">
                  {t(text("PRO प्लॅन्स (₹99 / ₹799)", "PRO प्लान (₹99 / ₹799)", "PRO Plans (₹99 / ₹799)"))}
                </a>
              </li>
              <li>
                <Link to="/products" className="hover:text-gold hover:underline">
                  {t(text("आगामी फार्म उत्पादने", "आगामी फार्म उत्पाद", "Upcoming Farm Products"))}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gold">
              {t(text("मार्गदर्शन व मदत", "मार्गदर्शन व मदद", "Guidance & Help"))}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-forest-foreground/85">
              <li>
                <Link to="/demo" className="hover:text-gold hover:underline">
                  {t(text("मोफत इंटरॲक्टिव्ह डेमो", "मुफ़्त इंटरैक्टिव डेमो", "Free Interactive Demo"))}
                </Link>
              </li>
              <li>
                <Link to="/lab" className="hover:text-gold hover:underline">
                  {t(text("फार्म लॅब प्रवास", "फार्म लैब यात्रा", "Farm Lab Journey"))}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-gold hover:underline">
                  {t(text("सामान्य प्रश्न (FAQ)", "सामान्य प्रश्न (FAQ)", "Frequently Asked Questions (FAQ)"))}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold hover:underline">
                  {t(text("आमच्याबद्दल", "हमारे बारे में", "About Us"))}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gold">
              {t(text("संपर्क आणि धोरणे", "संपर्क और नीतियां", "Contact & Policies"))}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-forest-foreground/85">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-gold hover:underline"
                >
                  <MessageCircle className="size-4 shrink-0 text-gold" />
                  <span className="tabular-nums">WhatsApp {WHATSAPP_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="hover:text-gold hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-gold hover:underline">
                  {t(text("गोपनीयता धोरण", "गोपनीयता नीति", "Privacy Policy"))}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-gold hover:underline">
                  {t(text("अटी व शर्ती", "नियम व शर्तें", "Terms & Conditions"))}
                </Link>
              </li>
            </ul>
            <div className="mt-5 flex flex-row flex-nowrap items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram — GavRan Farm"
                title="Instagram — GavRan Farm"
                className="group inline-flex items-center gap-2 rounded-xl border border-gold/55 bg-[#122B22] px-3.5 py-2.5 text-xs font-bold whitespace-nowrap text-[#FAF7F2] shadow-soft transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-[#122B22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <Instagram className="size-4 shrink-0 text-gold transition-colors group-hover:text-[#122B22]" />
                <span>Instagram</span>
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook — GavRan Farm"
                title="Facebook — GavRan Farm"
                className="group inline-flex items-center gap-2 rounded-xl border border-gold/55 bg-[#122B22] px-3.5 py-2.5 text-xs font-bold whitespace-nowrap text-[#FAF7F2] shadow-soft transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-[#122B22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <Facebook className="size-4 shrink-0 text-gold transition-colors group-hover:text-[#122B22]" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-forest-foreground/20 pt-6 text-xs text-forest-foreground/65">
          <p>© {new Date().getFullYear()} GavRan Farm · Desi • Fresh • Healthy</p>
          <Link to="/contact" className="underline underline-offset-4 hover:text-forest-foreground">
            {t(text("आमच्याशी संपर्क साधा", "हमसे संपर्क करें", "Contact us"))}
          </Link>
        </div>
      </div>
    </footer>
  );
}
