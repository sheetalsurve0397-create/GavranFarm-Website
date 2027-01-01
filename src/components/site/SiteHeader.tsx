import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Crown,
  FlaskConical,
  Home,
  MapPin,
  Menu,
  Package,
  ReceiptText,
  Smartphone,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import {
  APP_SITE_URL,
  FARM_ADDRESS,
  WHATSAPP_DISPLAY,
  whatsappLink,
  whatsappSupportMessage,
} from "@/lib/site";
import { usePaymentModal } from "@/components/agri/PaymentModalProvider";
import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Logo";
import { PWAInstallButton } from "./PWAInstallButton";

const navigation = [
  {
    kind: "route" as const,
    to: "/" as const,
    icon: Home,
    label: text("मुख्य पान", "मुख्य पृष्ठ", "Home"),
    mobileLabel: text("मुख्य पान", "मुख्य पृष्ठ", "Home"),
    exact: true,
  },
  {
    kind: "route" as const,
    to: "/products" as const,
    icon: Package,
    label: text("पिल्ली व उत्पादने", "चूज़े व उत्पाद", "Products"),
    mobileLabel: text("पिल्ली व उत्पादने", "चूज़े व उत्पाद", "Chicks & Products"),
  },
  {
    kind: "external" as const,
    href: APP_SITE_URL,
    icon: Smartphone,
    label: text("स्मार्ट ट्रॅकर ॲप ↗", "स्मार्ट ट्रैकर ऐप ↗", "Smart Tracker App ↗"),
    mobileLabel: text("स्मार्ट ट्रॅकर ॲप", "स्मार्ट ट्रैकर ऐप", "Smart Tracker App"),
  },
  {
    kind: "route" as const,
    to: "/plans" as const,
    icon: Crown,
    label: text("PRO प्लॅन्स", "PRO प्लान", "PRO Plans"),
    mobileLabel: text("PRO प्लॅन्स", "PRO प्लान", "PRO Plans"),
  },
  {
    kind: "route" as const,
    to: "/ebook" as const,
    icon: BookOpen,
    label: text("ई-बुक (₹99)", "ई-बुक (₹99)", "E-book (₹99)"),
    mobileLabel: text("ई-बुक (₹99)", "ई-बुक (₹99)", "E-book (₹99)"),
  },
  {
    kind: "route" as const,
    to: "/lab" as const,
    icon: FlaskConical,
    label: text("फार्म लॅब", "फार्म लैब", "Farm Lab"),
    mobileLabel: text("फार्म लॅब", "फार्म लैब", "Farm Lab"),
  },
  {
    kind: "route" as const,
    to: "/about" as const,
    icon: Users,
    label: text("आमच्याबद्दल", "हमारे बारे में", "About Us"),
    mobileLabel: text("आमच्याबद्दल", "हमारे बारे में", "About Us"),
  },
] as const;

export function SiteHeader() {
  const t = useT();
  const { lang } = useLang();
  const { openCheckPurchase } = usePaymentModal();
  const [open, setOpen] = useState(false);

  const navLinks = navigation.map((item) =>
    item.kind === "external" ? (
      <a
        key={item.href}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setOpen(false)}
        className="header-nav-link shrink-0 whitespace-nowrap transition-colors"
      >
        {t(item.label)}
      </a>
    ) : (
      <Link
        key={item.to}
        to={item.to}
        {...("exact" in item && item.exact ? { activeOptions: { exact: true } } : {})}
        onClick={() => setOpen(false)}
        className="header-nav-link shrink-0 whitespace-nowrap transition-colors"
        activeProps={{
          className:
            "header-nav-link shrink-0 whitespace-nowrap text-primary underline decoration-gold decoration-2 underline-offset-4",
        }}
      >
        {t(item.label)}
      </Link>
    ),
  );

  const mobileNavLinks = navigation.map((item) => {
    const Icon = item.icon;
    const rowBase =
      "group flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold text-[#FAF7F0]/90 transition-colors duration-150 hover:bg-[#FAF7F0]/[0.07] hover:text-[#F4C95D] active:bg-[#F4C95D]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C95D]";

    if (item.kind === "external") {
      return (
        <a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          className={rowBase}
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF7F0]/[0.07] text-[#F4C95D] transition-colors group-hover:bg-[#F4C95D]/20">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <span className="truncate">{t(item.mobileLabel)}</span>
          </span>
          <ArrowUpRight
            className="size-4 shrink-0 text-[#F4C95D]/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4C95D]"
            aria-hidden="true"
          />
        </a>
      );
    }

    return (
      <Link
        key={item.to}
        to={item.to}
        {...("exact" in item && item.exact ? { activeOptions: { exact: true } } : {})}
        onClick={() => setOpen(false)}
        className={rowBase}
        activeProps={{
          className:
            "group flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl bg-[#F4C95D]/[0.14] px-3 py-2.5 text-[15px] font-bold text-[#F4C95D] ring-1 ring-inset ring-[#F4C95D]/30 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C95D]",
        }}
      >
        <span className="flex min-w-0 items-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF7F0]/[0.07] text-[#F4C95D] transition-colors group-hover:bg-[#F4C95D]/20">
            <Icon className="size-4" aria-hidden="true" />
          </span>
          <span className="truncate">{t(item.mobileLabel)}</span>
        </span>
        <ChevronRight
          className="size-4 shrink-0 text-[#FAF7F0]/40 transition-transform group-hover:translate-x-0.5 group-hover:text-[#F4C95D]"
          aria-hidden="true"
        />
      </Link>
    );
  });

  return (
    <header className="agri-header sticky top-0 z-40 border-b border-border/80 bg-[#FAF7F0]/85 shadow-soft backdrop-blur-md supports-[backdrop-filter]:bg-[#FAF7F0]/75">
      <div className="agri-header-inner mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 lg:gap-6 xl:px-6">
        <Logo />

        <nav className="hidden items-center gap-0.5 lg:gap-1 xl:flex" aria-label="Main">
          {navLinks}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <LanguageToggle />
          <Button asChild variant="gold" size="sm" className="font-bold shadow-soft">
            <a href={APP_SITE_URL} target="_blank" rel="noopener noreferrer">
              <span>{t(text("ॲप उघडा", "ऐप खोलें", "Open App"))}</span>
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 xl:hidden">
          <Button
            asChild
            variant="gold"
            size="sm"
            className="h-8 px-2.5 text-xs font-bold shadow-soft sm:h-9 sm:px-3 sm:text-sm"
          >
            <a href={APP_SITE_URL} target="_blank" rel="noopener noreferrer">
              <span>{t(text("ॲप उघडा", "ऐप खोलें", "Open App"))}</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          </Button>
          <div className="hidden sm:block">
            <LanguageToggle />
          </div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Menu"
                className="size-9 bg-card/80 sm:size-10"
              >
                <Menu className="size-4 sm:size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              className="mobile-menu-canvas flex h-full w-[min(360px,90vw)] flex-col gap-0 overflow-hidden border-l border-[#F4C95D]/25 p-0 text-[#FAF7F0] shadow-2xl"
              closeClassName="right-4 top-4 flex size-9 items-center justify-center rounded-full border border-[#F4C95D]/35 bg-[#071911]/55 text-[#FAF7F0] opacity-100 ring-offset-[#0D2B1D] transition-colors hover:border-[#F4C95D] hover:bg-[#F4C95D] hover:text-[#0D2B1D] focus:ring-[#F4C95D] data-[state=open]:bg-[#071911]/55"
            >
              {/* Decorative golden top edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none h-1 w-full shrink-0 bg-gradient-to-r from-[#D99B26]/40 via-[#F4C95D] to-[#D99B26]/40"
              />

              {/* Subtle botanical & farm-horizon background artwork */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 760"
                fill="none"
                preserveAspectRatio="xMidYMax slice"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {/* Concentric golden sunrise / horizon arcs at bottom-right */}
                <circle
                  cx="350"
                  cy="700"
                  r="130"
                  stroke="#F4C95D"
                  strokeOpacity="0.14"
                  strokeWidth="1"
                />
                <circle
                  cx="350"
                  cy="700"
                  r="195"
                  stroke="#F4C95D"
                  strokeOpacity="0.09"
                  strokeWidth="1"
                />
                <circle
                  cx="350"
                  cy="700"
                  r="260"
                  stroke="#F4C95D"
                  strokeOpacity="0.055"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                {/* Soft sunlit hills curve */}
                <path
                  d="M-10 660 C 90 615, 200 695, 370 635 L 370 760 L -10 760 Z"
                  fill="#16422D"
                  fillOpacity="0.38"
                />
                <path
                  d="M-10 700 C 110 660, 230 730, 370 675 L 370 760 L -10 760 Z"
                  fill="#071911"
                  fillOpacity="0.55"
                />
                {/* Delicate botanical leaf / wheat stalk line art at bottom-left */}
                <g stroke="#F4C95D" strokeOpacity="0.16" strokeWidth="1.25" strokeLinecap="round">
                  <path d="M44 745 C 46 690, 56 645, 76 595" />
                  <path d="M55 692 C 36 684, 28 668, 34 655 C 48 660, 56 675, 55 692 Z" />
                  <path d="M58 666 C 78 660, 90 645, 86 631 C 71 636, 60 650, 58 666 Z" />
                  <path d="M66 636 C 48 628, 42 613, 47 601 C 61 606, 67 620, 66 636 Z" />
                  <path d="M72 612 C 88 606, 98 594, 94 582 C 82 586, 74 598, 72 612 Z" />
                </g>
              </svg>

              {/* Drawer foreground content */}
              <div className="relative z-10 flex h-full flex-col overflow-y-auto px-5 pt-4 pb-6">
                <SheetTitle className="sr-only">GavRan Farm</SheetTitle>

                <div className="pr-11" onClick={() => setOpen(false)}>
                  <Logo tone="light" />
                </div>

                <div
                  aria-hidden="true"
                  className="mt-4 h-px w-full bg-gradient-to-r from-[#F4C95D]/40 via-[#F4C95D]/15 to-transparent"
                />

                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#FAF7F0]/70">
                    {t(text("भाषा निवडा", "भाषा चुनें", "Language"))}
                  </span>
                  <LanguageToggle tone="dark" />
                </div>

                <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile">
                  {mobileNavLinks}
                </nav>

                <div className="mt-5 space-y-2.5">
                  <Button
                    asChild
                    variant="gold"
                    size="lg"
                    className="h-12 w-full rounded-xl font-bold shadow-[0_12px_28px_-8px_rgba(217,155,38,0.45)]"
                  >
                    <a
                      href={APP_SITE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                    >
                      <span>{t(text("ॲप उघडा", "ऐप खोलें", "Open App"))}</span>
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      openCheckPurchase("pro");
                    }}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#F4C95D]/45 bg-[#16422D]/75 px-4 text-sm font-bold text-[#FAF7F0] transition-colors hover:border-[#F4C95D] hover:bg-[#16422D] hover:text-[#F4C95D]"
                  >
                    <ReceiptText className="size-4 shrink-0 text-[#F4C95D]" aria-hidden="true" />
                    <span>{t(text("माझी खरेदी तपासा", "मेरी खरीद जाँचें", "Check My Purchase"))}</span>
                  </button>
                  <PWAInstallButton
                    variant="outline"
                    className="h-11 w-full rounded-xl border-[#F4C95D]/55 bg-[#071911]/55 text-[#F4C95D] hover:bg-[#F4C95D] hover:text-[#0D2B1D]"
                  />
                </div>

                {/* Bottom farm contact strip */}
                <div className="mt-auto pt-6">
                  <div
                    aria-hidden="true"
                    className="mb-4 h-px w-full bg-gradient-to-r from-[#F4C95D]/30 via-[#FAF7F0]/15 to-transparent"
                  />
                  <a
                    href={whatsappLink(whatsappSupportMessage(lang))}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#F4C95D] transition-colors hover:text-[#FAF7F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C95D]"
                  >
                    <WhatsAppIcon className="size-4 shrink-0" />
                    <span className="tabular-nums">WhatsApp {WHATSAPP_DISPLAY}</span>
                  </a>
                  <p className="mt-1.5 flex items-start gap-2 text-xs leading-relaxed text-[#FAF7F0]/75">
                    <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#F4C95D]/80" />
                    <span>{t(FARM_ADDRESS)}</span>
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-[#FAF7F0]/55">
                    Desi • Fresh • Healthy
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
