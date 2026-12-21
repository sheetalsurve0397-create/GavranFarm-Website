import { Facebook, Instagram, Mail } from "lucide-react";
import { FACEBOOK_URL, INSTAGRAM_URL, SUPPORT_EMAIL } from "@/lib/site";

export function ContactLinks() {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
      <a
        href={`mailto:${SUPPORT_EMAIL}`}
        className="flex min-w-0 items-center gap-2 text-sm font-medium text-[#0D2B1D] underline underline-offset-4 hover:text-[#0D2B1D]"
      >
        <Mail className="size-4 shrink-0" />
        <span className="truncate">{SUPPORT_EMAIL}</span>
      </a>
      <div className="flex shrink-0 flex-row items-center gap-2.5">
        <a
          href={INSTAGRAM_URL}
          aria-label="Instagram — GavRan Farm"
          title="Instagram — GavRan Farm"
          target="_blank"
          rel="noopener noreferrer"
          className="flex size-11 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-soft transition-transform duration-200 hover:scale-105 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2B1D]"
        >
          <Instagram className="size-5" />
        </a>
        <a
          href={FACEBOOK_URL}
          aria-label="Facebook — GavRan Farm"
          title="Facebook — GavRan Farm"
          target="_blank"
          rel="noopener noreferrer"
          className="flex size-11 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-soft transition-transform duration-200 hover:scale-105 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2B1D]"
        >
          <Facebook className="size-5" />
        </a>
      </div>
    </div>
  );
}
