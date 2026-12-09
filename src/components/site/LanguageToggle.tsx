import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const LANGUAGES = [
  { code: "mr", short: "मरा", label: "मराठी" },
  { code: "hi", short: "हिं", label: "हिंदी" },
  { code: "en", short: "EN", label: "English" },
] as const;

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLang();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex shrink-0 items-center rounded-lg border border-border bg-muted/70 p-0.5",
        className,
      )}
    >
      {LANGUAGES.map((item, idx) => {
        const active = lang === item.code;
        return (
          <span key={item.code} className="inline-flex items-center">
            {idx > 0 && (
              <span aria-hidden="true" className="px-0.5 text-[11px] text-border select-none">
                |
              </span>
            )}
            <button
              type="button"
              onClick={() => setLang(item.code)}
              aria-label={item.label}
              aria-pressed={active}
              className={cn(
                "cursor-pointer whitespace-nowrap rounded-md px-2 py-1 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                active
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-primary",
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
