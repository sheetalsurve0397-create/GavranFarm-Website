import { Link } from "@tanstack/react-router";
const logoAsset = { url: "/gavranfarm-logo.jpg" };
import { useT } from "@/lib/i18n";
import { text } from "@/lib/agri-content";
import { cn } from "@/lib/utils";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const t = useT();
  return (
    <Link to="/" className={cn("flex shrink-0 items-center gap-2.5", className)} aria-label="GavRan Farm">
      <img
        src={logoAsset.url}
        alt="GavRan Farm logo"
        width={56}
        height={56}
        className="h-12 w-12 rounded-full bg-card shadow-soft md:h-12 md:w-12"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "whitespace-nowrap font-display text-xl md:text-xl",
            tone === "dark" ? "text-soil" : "text-cream",
          )}
        >
          GavRan <span className="text-primary">Farm</span>
        </span>
        <span
          className={cn(
            "mt-1 whitespace-nowrap text-[11px] font-semibold tracking-normal",
            tone === "dark" ? "text-muted-foreground" : "text-gold",
          )}
        >
          {t(text("मातीचा सुगंध · तंत्रज्ञानाची साथ", "मिट्टी की खुशबू · तकनीक का साथ", "Scent of the soil · Backed by tech"))}
        </span>
      </span>
    </Link>
  );
}
