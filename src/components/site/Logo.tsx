import { Link } from "@tanstack/react-router";
const logoAsset = { url: "/gavranfarm-logo.jpg" };
import { useT } from "@/lib/i18n";
import { text } from "@/lib/agri-content";
import { cn } from "@/lib/utils";

export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const t = useT();
  return (
    <Link
      to="/"
      className={cn("flex shrink-0 items-center gap-2.5", className)}
      aria-label="GavRan Farm"
    >
      <img
        src={logoAsset.url}
        alt="GavRan Farm logo"
        width={56}
        height={56}
        className="size-9 rounded-full bg-card shadow-soft sm:size-11 md:size-12"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "whitespace-nowrap font-['Poppins','Mukta',sans-serif] text-[17px] font-extrabold tracking-tight sm:text-xl md:text-[22px]",
            tone === "dark" ? "text-[#0D2B1D]" : "text-cream",
          )}
        >
          GavRan{" "}
          <span className={cn(tone === "dark" ? "text-[#C57D14]" : "text-[#E5B85C]")}>Farm</span>
        </span>
        <span
          className={cn(
            "mt-0.5 hidden whitespace-nowrap text-[10px] font-semibold tracking-normal min-[380px]:block sm:mt-1 sm:text-[11px]",
            tone === "dark" ? "text-[#4D5D53]" : "text-gold",
          )}
        >
          {t(
            text(
              "मातीचा सुगंध · तंत्रज्ञानाची साथ",
              "मिट्टी की खुशबू · तकनीक का साथ",
              "Scent of the soil · Backed by tech",
            ),
          )}
        </span>
      </span>
    </Link>
  );
}
