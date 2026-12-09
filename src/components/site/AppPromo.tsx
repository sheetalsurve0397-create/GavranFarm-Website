import { Link } from "@tanstack/react-router";
import { BarChart3, Calculator, Layers, LogIn, Sparkles, Syringe, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { smartApp, ui } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

const icons = { batch: Layers, ledger: Calculator, vaccine: Syringe, report: TrendingUp };

/** "Digital revolution for farmers" smart app section with the plans-launching-soon card. */
export function AppPromo() {
  const t = useT();
  return (
    <section className="relative overflow-hidden bg-forest py-16 text-forest-foreground">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
      <div className="relative grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-xs font-bold text-gold-foreground">
            <BarChart3 className="size-3.5" /> {t({ mr: "शेतकऱ्यांसाठी", en: "For Farmers" })}
          </span>
          <h2 className="mt-4 text-3xl leading-tight md:text-4xl">{t(smartApp.title)}</h2>
          <p className="mt-3 max-w-xl text-lg text-forest-foreground/85">{t(smartApp.body)}</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {smartApp.features.map((f) => {
              const Icon = icons[f.icon];
              return (
                <li key={f.icon} className="flex gap-3 py-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gold-gradient text-gold-foreground">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-lg font-bold">{t(f.title)}</span>
                    <span className="block text-sm text-forest-foreground/75">{t(f.desc)}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-lg bg-card p-7 text-card-foreground shadow-lift">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
            <Sparkles className="size-3.5 text-primary" /> {t(smartApp.plansBadge)}
          </span>
          <h3 className="mt-4 text-2xl text-primary">{t(smartApp.plansTitle)}</h3>

          <p className="mt-3 text-muted-foreground">{t(smartApp.plansBody)}</p>
          <div className="mt-6 flex flex-col gap-3">
            <Button asChild variant="whatsapp" size="xl">
              <a
                href={whatsappLink("नमस्कार GavRan Farm, मला स्मार्ट अ‍ॅपबद्दल अधिक माहिती हवी आहे.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-5" /> {t(smartApp.whatsapp)}
              </a>
            </Button>
            <p className="-mt-1 text-center text-sm text-muted-foreground">{WHATSAPP_DISPLAY}</p>
            <Button asChild variant="farm" size="xl">
              <Link to="/demo">
                <BarChart3 /> {t(smartApp.demo)}
              </Link>
            </Button>
            <Link
              to="/dashboard"
              className="mt-1 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              <LogIn className="size-4" /> {t(ui.farmLogin)}
            </Link>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
