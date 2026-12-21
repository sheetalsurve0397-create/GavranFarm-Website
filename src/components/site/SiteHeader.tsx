import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import { APP_SITE_URL } from "@/lib/site";
import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Logo";

const navigation = [
  {
    kind: "route" as const,
    to: "/" as const,
    label: text("मुख्य पान", "मुख्य पृष्ठ", "Home"),
    exact: true,
  },
  {
    kind: "external" as const,
    href: APP_SITE_URL,
    label: text("स्मार्ट ट्रॅकर ॲप ↗", "स्मार्ट ट्रैकर ऐप ↗", "Smart Tracker App ↗"),
  },
  {
    kind: "route" as const,
    to: "/plans" as const,
    label: text("PRO प्लॅन्स", "PRO प्लान", "PRO Plans"),
  },
  {
    kind: "route" as const,
    to: "/ebook" as const,
    label: text("ई-बुक (₹99)", "ई-बुक (₹99)", "E-book (₹99)"),
  },
  {
    kind: "route" as const,
    to: "/lab" as const,
    label: text("फार्म लॅब", "फार्म लैब", "Farm Lab"),
  },
  {
    kind: "route" as const,
    to: "/about" as const,
    label: text("आमच्याबद्दल", "हमारे बारे में", "About Us"),
  },
] as const;

export function SiteHeader() {
  const t = useT();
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
            <SheetContent className="w-[min(360px,90vw)] bg-[#FAF7F0]">
              <SheetTitle className="text-primary">GavRan Farm</SheetTitle>
              <div className="mt-6">
                <LanguageToggle />
              </div>
              <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile">
                {navLinks}
              </nav>
              <div className="mt-6">
                <Button asChild variant="gold" size="lg" className="w-full font-bold shadow-soft">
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
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
