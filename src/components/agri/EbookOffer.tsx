import { BookOpen, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import { FARM_OFFER } from "@/lib/site";
import { usePaymentModal } from "@/components/agri/PaymentModalProvider";

export function EbookOffer() {
  const t = useT();
  const { openPayment } = usePaymentModal();
  return (
    <div className="my-8 flex flex-wrap items-center justify-between gap-5 border-y border-border bg-secondary/40 px-5 py-6">
      <div>
        <p className="agri-kicker">
          {t(text("गावरान कुक्कुटपालन ई-बुक", "देशी पोल्ट्री ई-बुक", "DESI POULTRY E-BOOK"))}
        </p>
        <p className="mt-2 text-lg font-semibold text-primary">
          {t(
            text(
              "50 धडे · 150+ पानांची संपूर्ण सखोल मार्गदर्शिका (PDF)",
              "50 अध्याय · 150+ पेज की संपूर्ण विस्तृत गाइड (PDF)",
              "50 chapters · a complete, in-depth 150+ page guide (PDF)",
            ),
          )}
        </p>
        <p className="mt-1 text-muted-foreground">
          <s>₹{FARM_OFFER.ebookOriginal}</s>{" "}
          <span className="ml-2 font-bold text-primary">
            {t(text("₹99 (₹199 वर 50% OFF)", "₹99 (₹199 पर 50% OFF)", "₹99 (50% OFF on ₹199)"))}
          </span>
        </p>
      </div>
      <Button type="button" variant="gold" size="xl" onClick={() => openPayment("ebook")}>
        <BookOpen />
        {t(text("E-Book खरेदी करा — ₹99", "E-Book खरीदें — ₹99", "Buy E-Book — ₹99"))}
        <ArrowUpRight />
      </Button>
    </div>
  );
}
