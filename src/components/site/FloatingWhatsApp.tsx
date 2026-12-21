import { useRouterState } from "@tanstack/react-router";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import { whatsappLink, whatsappSupportMessage } from "@/lib/site";

export function FloatingWhatsApp() {
  const t = useT();
  const { lang } = useLang();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  if (pathname.startsWith("/dashboard") || pathname.startsWith("/auth")) {
    return null;
  }

  const label = t(text("WhatsApp मदत", "WhatsApp मदद", "WhatsApp Help"));
  const ariaLabel = t(
    text(
      "WhatsApp वर संदेश पाठवा — GavRan Farm",
      "WhatsApp पर संदेश भेजें — GavRan Farm",
      "Message GavRan Farm on WhatsApp",
    ),
  );

  return (
    <a
      href={whatsappLink(whatsappSupportMessage(lang, pathname === "/plans" ? "pro" : "general"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      title={ariaLabel}
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border-2 border-[#F4C95D]/80 bg-[#1B8A4B] p-3 text-sm font-bold text-white shadow-[0_12px_28px_-6px_rgba(13,43,29,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15733D] hover:shadow-[0_16px_34px_-6px_rgba(13,43,29,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C95D] focus-visible:ring-offset-2 sm:right-6 sm:bottom-6 sm:px-4 sm:py-3"
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
