import { Link } from "@tanstack/react-router";
import { LogIn, Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Logo";

const navigation = [
  { to: "/tracker" as const, label: text("स्मार्ट ट्रॅकर ॲप", "स्मार्ट ट्रैकर ऐप", "Smart Tracker App"), isHash: false },
  { href: "/#ebook", label: text("ई-बुक (₹99)", "ई-बुक (₹99)", "E-book (₹99)"), isHash: true },
  { href: "/#plans", label: text("PRO प्लॅन्स", "PRO प्लान", "PRO Plans"), isHash: true },
  { to: "/lab" as const, label: text("फार्म लॅब", "फार्म लैब", "Farm Lab"), isHash: false },
  { to: "/products" as const, label: text("आगामी उत्पादने", "आगामी उत्पाद", "Upcoming Products"), isHash: false },
  { to: "/contact" as const, label: text("संपर्क", "संपर्क", "Contact"), isHash: false },
] as const;

export function SiteHeader() {
  const t = useT();
  const [open, setOpen] = useState(false);

  const navLinks = navigation.map((item) =>
    item.isHash ? (
      <a
        key={item.href}
        href={item.href}
        onClick={() => setOpen(false)}
        className="header-nav-link shrink-0 whitespace-nowrap transition-colors"
      >
        {t(item.label)}
      </a>
    ) : (
      <Link
        key={item.to}
        to={item.to}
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
    <header className="agri-header sticky top-0 z-40 border-b border-border/80 bg-[#FAF7F2]/85 shadow-soft backdrop-blur-md supports-[backdrop-filter]:bg-[#FAF7F2]/75">
      <div className="agri-header-inner mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 lg:gap-6 xl:px-6">
        <Logo />

        <nav className="hidden items-center gap-0.5 lg:gap-1 xl:flex" aria-label="Main">
          {navLinks}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <LanguageToggle />
          <Button asChild variant="gold" size="default" className="shrink-0 whitespace-nowrap font-bold">
            <Link to="/auth">
              <LogIn className="size-4" />
              {t(text("फार्म लॉगिन", "फार्म लॉगिन", "Farm Login"))}
            </Link>
          </Button>
        </div>

        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <div className="hidden sm:block">
            <LanguageToggle />
          </div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Menu" className="bg-card/80">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[min(360px,90vw)] bg-[#FAF7F2]">
              <SheetTitle className="text-primary">GavRan Farm</SheetTitle>
              <div className="mt-6">
                <LanguageToggle />
              </div>
              <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile">
                {navLinks}
              </nav>
              <div className="mt-6 flex flex-col gap-3">
                <Button asChild variant="gold" className="w-full justify-center font-bold">
                  <Link to="/auth" onClick={() => setOpen(false)}>
                    <LogIn className="size-4" />
                    {t(text("फार्म लॉगिन", "फार्म लॉगिन", "Farm Login"))}
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
