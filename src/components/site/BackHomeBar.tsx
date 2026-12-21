import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";

export function BackHomeBar({ dark = false }: { dark?: boolean }) {
  const t = useT();

  return (
    <div className={dark ? "bg-[#0D2B1D] pt-5" : "bg-[#FAF7F0] pt-6"}>
      <div className="agri-wrap">
        <Link
          to="/"
          className={
            dark
              ? "inline-flex items-center gap-2 rounded-xl border border-[#F4C95D]/55 bg-[#16422D] px-4 py-2 text-sm font-bold text-[#FAF7F0] shadow-xs transition-colors hover:bg-[#F4C95D] hover:text-[#0D2B1D]"
              : "inline-flex items-center gap-2 rounded-xl border border-[#D99B26]/55 bg-white px-4 py-2 text-sm font-bold text-[#0D2B1D] shadow-xs transition-colors hover:border-[#0D2B1D] hover:bg-[#0D2B1D] hover:text-[#FAF7F0]"
          }
        >
          <ArrowLeft className="size-4" />
          <span>{t(text("मुख्य पानावर जा", "मुख्य पृष्ठ पर जाएं", "Back to Home"))}</span>
        </Link>
      </div>
    </div>
  );
}
