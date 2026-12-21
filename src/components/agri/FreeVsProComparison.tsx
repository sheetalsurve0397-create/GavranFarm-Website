import { Check, X } from "lucide-react";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";

type CellValue = {
  mark: "✓" | "✕";
  label: ReturnType<typeof text>;
};

type ComparisonRow = {
  id: string;
  feature: ReturnType<typeof text>;
  free: CellValue;
  pro: CellValue;
};

const comparisonRows: readonly ComparisonRow[] = [
  {
    id: "daily-logs",
    feature: text(
      "रोजची अंडी, खाद्य व मरतूक नोंद",
      "दैनिक अंडे, फ़ीड व मृत्यु रिकॉर्ड",
      "Daily eggs, feed & mortality logs",
    ),
    free: { mark: "✓", label: text("मर्यादित", "सीमित", "Limited") },
    pro: { mark: "✓", label: text("पूर्ण व अमर्यादित", "पूर्ण व असीमित", "Full & unlimited") },
  },
  {
    id: "unlimited-batches",
    feature: text(
      "अमर्यादित बॅचेस (Unlimited Batches)",
      "असीमित बैच (Unlimited Batches)",
      "Unlimited Batches",
    ),
    free: { mark: "✕", label: text("फक्त 1 बॅच", "केवल 1 बैच", "Only 1 batch") },
    pro: {
      mark: "✓",
      label: text("अमर्यादित बॅचेस + वजन", "असीमित बैच + वजन", "Unlimited batches + weight"),
    },
  },
  {
    id: "pos-billing",
    feature: text(
      "बिलिंग (POS) व थेट पावती",
      "बिलिंग (POS) व सीधी रसीद",
      "Billing (POS) & instant receipt",
    ),
    free: { mark: "✕", label: text("नाही", "नहीं", "No") },
    pro: {
      mark: "✓",
      label: text("मराठी बिल + WhatsApp", "मराठी बिल + WhatsApp", "Marathi bill + WhatsApp"),
    },
  },
  {
    id: "stock-transfer",
    feature: text(
      "स्टॉक ट्रान्स्फर (Stock Transfer)",
      "स्टॉक ट्रांसफर (Stock Transfer)",
      "Stock Transfer",
    ),
    free: { mark: "✕", label: text("नाही", "नहीं", "No") },
    pro: {
      mark: "✓",
      label: text("बॅच ते बॅच ट्रान्स्फर", "बैच से बैच ट्रांसफर", "Batch-to-batch transfer"),
    },
  },
  {
    id: "pdf-excel-reports",
    feature: text(
      "PDF व Excel अहवाल (.xlsx / .pdf)",
      "PDF व Excel रिपोर्ट (.xlsx / .pdf)",
      "PDF & Excel reports (.xlsx / .pdf)",
    ),
    free: { mark: "✕", label: text("नाही", "नहीं", "No") },
    pro: {
      mark: "✓",
      label: text("एका क्लिकवर डाउनलोड", "एक क्लिक में डाउनलोड", "One-click download"),
    },
  },
  {
    id: "whatsapp-reminders",
    feature: text(
      "WhatsApp आठवण (उधारी व ऑर्डर्स)",
      "WhatsApp रिमाइंडर (उधार व ऑर्डर)",
      "WhatsApp reminders (dues & orders)",
    ),
    free: { mark: "✕", label: text("नाही", "नहीं", "No") },
    pro: {
      mark: "✓",
      label: text("थेट WhatsApp आठवण", "सीधे WhatsApp रिमाइंडर", "Direct WhatsApp reminder"),
    },
  },
  {
    id: "free-marathi-ebook",
    feature: text(
      "मोफत मराठी ई-बुक (ebook.gavranfarm.in)",
      "मुफ़्त मराठी ई-बुक (ebook.gavranfarm.in)",
      "Free Marathi E-book (ebook.gavranfarm.in)",
    ),
    free: { mark: "✕", label: text("₹99 स्वतंत्र", "₹99 अलग से", "₹99 separate") },
    pro: {
      mark: "✓",
      label: text("वार्षिक PRO मध्ये मोफत", "वार्षिक PRO में मुफ़्त", "Free with Annual PRO"),
    },
  },
  {
    id: "voice-cloud-backup",
    feature: text(
      "आवाज टायपिंग व क्लाउड बॅकअप",
      "वॉयस टाइपिंग व क्लाउड बैकअप",
      "Voice typing & cloud backup",
    ),
    free: { mark: "✓", label: text("मूलभूत", "बुनियादी", "Basic") },
    pro: {
      mark: "✓",
      label: text("मल्टी-फार्म + पूर्ण सिंक", "मल्टी-फार्म + पूर्ण सिंक", "Multi-farm + full sync"),
    },
  },
];

export function FreeVsProComparison() {
  const t = useT();

  return (
    <div
      aria-label={t(
        text("Free vs PRO प्लॅन्स तुलना", "Free vs PRO प्लान तुलना", "Free vs PRO Plans Comparison"),
      )}
      className="rounded-2xl border border-[#E6DFD3] bg-white p-5 text-[#11291E] shadow-lift sm:p-7"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#8C6112]">
            {t(text("Free vs PRO प्लॅन्स तुलना", "Free vs PRO प्लान तुलना", "FREE VS PRO COMPARISON"))}
          </p>
          <h3 className="mt-1 text-2xl font-bold text-[#0D2B1D] sm:text-3xl">
            {t(
              text(
                "मोफत प्लॅन vs GavRan Farm PRO",
                "मुफ़्त प्लान vs GavRan Farm PRO",
                "Free Plan vs GavRan Farm PRO",
              ),
            )}
          </h3>
          <p className="mt-1 text-sm text-[#465B50] sm:text-base">
            {t(
              text(
                "शेतकऱ्यांच्या व्यवसायासाठी मोफत आणि PRO मधील नेमका फरक पहा",
                "किसानों के व्यवसाय के लिए मुफ़्त और PRO के बीच स्पष्ट अंतर देखें",
                "See the exact difference between Free and PRO for your poultry business",
              ),
            )}
          </p>
        </div>

        <p className="text-sm font-bold text-[#0D2B1D] tabular-nums">
          {t(text("₹99/महिना · ₹799/वर्ष", "₹99/महीना · ₹799/वर्ष", "₹99/month · ₹799/year"))}
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E6DFD3]">
        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E6DFD3]">
              <th scope="col" className="w-[42%] bg-[#FAF7F0] px-5 py-4 font-bold text-[#0D2B1D]">
                {t(text("सुविधा", "सुविधाएं", "Feature"))}
              </th>
              <th
                scope="col"
                className="w-[26%] border-l border-[#E6DFD3] bg-[#FAF7F0] px-5 py-4 font-bold text-[#465B50]"
              >
                {t(text("मोफत (Free)", "मुफ़्त (Free)", "Free"))}
              </th>
              <th
                scope="col"
                className="w-[32%] border-l border-[#0D2B1D] bg-[#0D2B1D] px-5 py-4 font-bold text-[#FAF7F0]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span className="text-[#F4C95D]" aria-hidden="true">
                    ★
                  </span>
                  <span>GavRan Farm PRO</span>
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row, index) => (
              <tr
                key={row.id}
                className={`border-t border-[#E6DFD3] transition-colors hover:bg-[#F3EDE2]/60 ${
                  index % 2 === 1 ? "bg-[#FAF7F0]/55" : "bg-white"
                }`}
              >
                <th scope="row" className="px-5 py-3.5 font-semibold text-[#11291E]">
                  {t(row.feature)}
                </th>
                <td className="border-l border-[#E6DFD3] px-5 py-3.5">
                  {row.free.mark === "✓" ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#16422D]">
                      <Check className="size-4 shrink-0 text-[#16422D]" aria-hidden="true" />
                      <span>{t(row.free.label)}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[#465B50]">
                      <X className="size-4 shrink-0 text-[#8C6112]/70" aria-hidden="true" />
                      <span>{t(row.free.label)}</span>
                    </span>
                  )}
                </td>
                <td className="border-l border-[#E6DFD3] bg-[#D99B26]/[0.08] px-5 py-3.5">
                  <span className="inline-flex items-center gap-2 font-bold text-[#0D2B1D]">
                    <span
                      className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#0D2B1D] text-[#F4C95D]"
                      aria-hidden="true"
                    >
                      <Check className="size-3" />
                    </span>
                    <span>{t(row.pro.label)}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
