import { Download, Smartphone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePWAInstall } from "@/hooks/use-pwa-install";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";

export function PWAInstallButton({
  className = "",
  variant = "gold",
}: {
  className?: string;
  variant?: "gold" | "pineOutline" | "outline";
}) {
  const t = useT();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <Button
        type="button"
        variant={variant}
        onClick={() => void install()}
        className={`font-bold ${className}`}
      >
        <Download className="size-4 shrink-0" aria-hidden="true" />
        <span>{t(text("ॲप इन्स्टॉल करा", "ऐप इंस्टॉल करें", "Install App"))}</span>
      </Button>
    );
  }

  if (isIOS) {
    return (
      <>
        <Button
          type="button"
          variant={variant}
          onClick={() => setShowIOSGuide(true)}
          className={`font-bold ${className}`}
        >
          <Smartphone className="size-4 shrink-0" aria-hidden="true" />
          <span>{t(text("होम स्क्रीनवर जोडा", "होम स्क्रीन पर जोड़ें", "Add to Home Screen"))}</span>
        </Button>

        <Dialog open={showIOSGuide} onOpenChange={setShowIOSGuide}>
          <DialogContent className="max-w-sm rounded-2xl border-2 border-[#D99B26]/65 bg-[#FAF7F0] text-[#0D2B1D]">
            <DialogHeader className="text-left">
              <DialogTitle className="text-lg font-extrabold text-[#0D2B1D]">
                {t(
                  text(
                    "iPhone / iPad वर अ‍ॅप जोडा",
                    "iPhone / iPad पर ऐप जोड़ें",
                    "Install on iPhone / iPad",
                  ),
                )}
              </DialogTitle>
              <DialogDescription className="space-y-2 pt-2 text-sm leading-relaxed text-[#11291E]/85">
                <span className="block">
                  1.{" "}
                  {t(
                    text(
                      "Safari मध्ये खालील Share बटन दाबा.",
                      "Safari में नीचे Share बटन दबाएँ।",
                      "Tap the Share button in Safari.",
                    ),
                  )}
                </span>
                <span className="block">
                  2.{" "}
                  {t(
                    text(
                      "Add to Home Screen निवडा आणि Add दाबा.",
                      "Add to Home Screen चुनें और Add दबाएँ।",
                      "Choose Add to Home Screen, then tap Add.",
                    ),
                  )}
                </span>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  return null;
}
