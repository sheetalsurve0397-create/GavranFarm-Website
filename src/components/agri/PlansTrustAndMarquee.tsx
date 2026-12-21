import { text } from "@/lib/agri-content";
import { useLang, useT } from "@/lib/i18n";
import { whatsappLink, whatsappSupportMessage } from "@/lib/site";

export function PlansTrustAndMarquee() {
  const t = useT();
  const { lang } = useLang();

  const trustBadges = [
    {
      id: "payment",
      label: text(
        "🔒 सुरक्षित UPI / Razorpay पेमेंट",
        "🔒 सुरक्षित UPI / Razorpay भुगतान",
        "🔒 Secure UPI / Razorpay Payment",
      ),
    },
    {
      id: "languages",
      label: text(
        "✓ मराठी · हिंदी · English",
        "✓ मराठी · हिंदी · English",
        "✓ Marathi · Hindi · English",
      ),
    },
    {
      id: "free-plan",
      label: text("✓ मोफत बेसिक प्लॅन उपलब्ध", "✓ मुफ़्त बेसिक प्लान उपलब्ध", "✓ Free Basic Plan Available"),
    },
    {
      id: "support",
      isWhatsapp: true,
      label: text(
        "📲 WhatsApp वर त्वरित सपोर्ट",
        "📲 WhatsApp पर तुरंत सपोर्ट",
        "📲 Instant WhatsApp Support",
      ),
    },
  ] as const;

  const marqueeText = t(
    text(
      "स्मार्ट फार्म ट्रॅकर ॲप ✦ 15 व्यावहारिक धड्यांचे ई-बुक (फक्त ₹99) ✦ संपूर्ण लसीकरण वेळापत्रक ✦ 100 पिल्लांचे नफा गणित ✦ वाडीकोतावडे · सातारा ✦",
      "स्मार्ट फार्म ट्रैकर ऐप ✦ 15 व्यावहारिक अध्यायों की ई-बुक (सिर्फ ₹99) ✦ संपूर्ण टीकाकरण कार्यक्रम ✦ 100 चूज़ों का लाभ गणित ✦ वाडीकोतावडे · सातारा ✦",
      "Smart Farm Tracker App ✦ 15-Chapter Practical E-book (Only ₹99) ✦ Complete Vaccination Schedule ✦ 100-Chick Profit Math ✦ Wadikotawade · Satara ✦",
    ),
  );

  return (
    <div
      aria-label={t(text("विश्वास व प्रमुख वैशिष्ट्ये", "विश्वास और मुख्य विशेषताएं", "Trust & Highlights"))}
    >
      <div className="border-y border-[#E6DFD3] bg-[#FAF7F0]">
        <div className="agri-wrap flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-4 text-sm font-semibold text-primary">
          {trustBadges.map((badge) =>
            "isWhatsapp" in badge && badge.isWhatsapp ? (
              <a
                key={badge.id}
                href={whatsappLink(whatsappSupportMessage(lang, "pro"))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 transition-colors hover:bg-secondary"
              >
                {t(badge.label)}
              </a>
            ) : (
              <span key={badge.id} className="inline-flex items-center gap-1.5 px-2 py-1">
                {t(badge.label)}
              </span>
            ),
          )}
        </div>
      </div>

      <div className="marquee-viewport overflow-hidden border-y border-gold/40 bg-forest-deep py-3.5 text-gold">
        <div className="marquee-track items-center text-sm font-bold tracking-wide">
          <div className="flex shrink-0 items-center">
            <span className="px-4 whitespace-nowrap">{marqueeText}</span>
            <span className="px-4 whitespace-nowrap">{marqueeText}</span>
          </div>
          <div className="flex shrink-0 items-center" aria-hidden="true">
            <span className="px-4 whitespace-nowrap">{marqueeText}</span>
            <span className="px-4 whitespace-nowrap">{marqueeText}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
