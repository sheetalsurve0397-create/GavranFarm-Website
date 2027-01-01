import { RefreshCw, Smartphone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import {
  ensureMobileViewportMeta,
  isForcedDesktopOnMobile,
  isStandaloneMode,
  readViewportMetrics,
} from "@/lib/mobile-view";

const DISMISS_SESSION_KEY = "gavranfarm-desktop-mode-banner-dismissed";

/**
 * Guards mobile phones that were opened or installed with browser "Desktop site" enabled.
 * Always keeps the viewport meta tag mobile-friendly and shows a readable scaled banner
 * explaining how to turn Desktop site off so the app opens in true mobile view.
 */
export function MobileViewGuard() {
  const t = useT();
  const [forcedDesktop, setForcedDesktop] = useState(false);
  const [standalone, setStandalone] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    ensureMobileViewportMeta();

    try {
      if (window.sessionStorage.getItem(DISMISS_SESSION_KEY) === "1") {
        setDismissed(true);
      }
    } catch {
      // Ignore storage access errors in private mode.
    }

    const check = () => {
      ensureMobileViewportMeta();
      setStandalone(isStandaloneMode());
      setForcedDesktop(isForcedDesktopOnMobile(readViewportMetrics()));
    };

    check();
    window.addEventListener("resize", check);
    window.addEventListener("orientationchange", check);
    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", check);
    };
  }, []);

  if (!forcedDesktop || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors.
    }
  };

  const handleResetMobileView = () => {
    ensureMobileViewportMeta();
    window.location.reload();
  };

  return (
    <div
      role="region"
      aria-label={t(text("मोबाईल व्ह्यू सूचना", "मोबाइल व्यू सूचना", "Mobile view notice"))}
      className="forced-desktop-banner sticky top-0 z-[70] border-b-4 border-[#F4C95D] bg-[#0D2B1D] text-[#FAF7F0] shadow-2xl"
    >
      <div className="mx-auto flex max-w-5xl items-start justify-between gap-4 px-5 py-4">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F4C95D] text-[#0D2B1D]">
            <Smartphone className="size-6" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-1.5">
            <p className="text-xl leading-snug font-extrabold text-[#F4C95D]">
              {standalone
                ? t(
                    text(
                      "हे अ‍ॅप डेस्कटॉप व्ह्यूमध्ये उघडले आहे",
                      "यह ऐप डेस्कटॉप व्यू में खुला है",
                      "This app opened in Desktop view",
                    ),
                  )
                : t(
                    text(
                      "तुमचा ब्राउझर Desktop site मोडमध्ये आहे",
                      "आपका ब्राउज़र Desktop site मोड में है",
                      "Your browser is in Desktop site mode",
                    ),
                  )}
            </p>
            <p className="text-base leading-relaxed text-[#FAF7F0]/95">
              {standalone
                ? t(
                    text(
                      'मोबाईल व्ह्यूसाठी: Chrome मध्ये ही साईट उघडा → वर उजवीकडे ⋮ दाबा → "Desktop site" बंद (Uncheck) करा → जुने अ‍ॅप काढून पुन्हा मोबाईल व्ह्यूमध्ये Install करा.',
                      'मोबाइल व्यू के लिए: Chrome में यह साइट खोलें → ऊपर दाईं ओर ⋮ दबाएँ → "Desktop site" बंद करें → पुराना ऐप हटाकर फिर से मोबाइल व्यू में Install करें।',
                      'For mobile view: open this site in Chrome → tap ⋮ → turn off "Desktop site" → remove this shortcut and reinstall in mobile view.',
                    ),
                  )
                : t(
                    text(
                      'मोबाईल व्ह्यूमध्ये पाहण्यासाठी वर उजवीकडील ⋮ (तीन ठिपके) दाबा आणि "Desktop site" बंद (Uncheck) करा.',
                      'मोबाइल व्यू में देखने के लिए ऊपर दाईं ओर ⋮ (तीन बिंदु) दबाएँ और "Desktop site" बंद करें।',
                      'To switch back to mobile view, tap ⋮ in your browser menu and uncheck "Desktop site".',
                    ),
                  )}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleResetMobileView}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F4C95D] px-4 py-2 text-base font-extrabold text-[#0D2B1D] transition-all hover:brightness-105"
              >
                <RefreshCw className="size-4" aria-hidden="true" />
                <span>
                  {t(text("मोबाईल व्ह्यू रीफ्रेश करा", "मोबाइल व्यू रिफ्रेश करें", "Reload Mobile View"))}
                </span>
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label={t(text("सूचना बंद करा", "सूचना बंद करें", "Dismiss notice"))}
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#F4C95D]/50 bg-[#16422D] text-[#FAF7F0] hover:bg-[#F4C95D] hover:text-[#0D2B1D]"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
