import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const LANGUAGES = [
  { code: "mr", short: "मरा", label: "मराठी" },
  { code: "hi", short: "हिं", label: "हिंदी" },
  { code: "en", short: "EN", label: "English" },
] as const;

export function LanguageToggle({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const { lang, setLang } = useLang();
  const isDark = tone === "dark";

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex shrink-0 items-center rounded-lg border p-0.5",
        isDark
          ? "border-[#F4C95D]/25 bg-[#071911]/60 backdrop-blur-xs"
          : "border-border bg-muted/70",
        className,
      )}
    >
      {LANGUAGES.map((item, idx) => {
        const active = lang === item.code;
        return (
          <span key={item.code} className="inline-flex items-center">
            {idx > 0 && (
              <span
                aria-hidden="true"
                className={cn(
                  "px-0.5 text-[11px] select-none",
                  isDark ? "text-[#F4C95D]/30" : "text-border",
                )}
              >
                |
              </span>
            )}
            <button
              type="button"
              onClick={() => setLang(item.code)}
              aria-label={item.label}
              aria-pressed={active}
              className={cn(
                "cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-1",
                isDark
                  ? active
                    ? "bg-[#F4C95D] text-[#0D2B1D] shadow-sm focus-visible:ring-[#F4C95D]"
                    : "text-[#FAF7F0]/80 hover:text-[#F4C95D] focus-visible:ring-[#F4C95D]"
                  : active
                    ? "bg-card text-primary shadow-sm focus-visible:ring-ring"
                    : "text-muted-foreground hover:text-primary focus-visible:ring-ring",
              )}
            >
              {item.short}
            </button>
          </span>
        );
      })}
    </div>
  );
}
