import { createFileRoute } from "@tanstack/react-router";
import { BackHomeBar } from "@/components/site/BackHomeBar";
import { EbookShowcase } from "@/components/agri/EbookShowcase";
import { pageHead } from "@/lib/agri-content";

export const Route = createFileRoute("/ebook")({
  head: () =>
    pageHead(
      "मराठी ई-बुक (₹99) | गावरान कुक्कुटपालन मार्गदर्शिका",
      "गावरान कुक्कुटपालन: शून्यापासून विक्रीपर्यंत — 50 धडे व 150+ पानांची संपूर्ण मराठी PDF ई-बुक फक्त ₹99 मध्ये (वार्षिक PRO मध्ये मोफत).",
      "/ebook",
    ),
  component: EbookPage,
});

function EbookPage() {
  return (
    <>
      <BackHomeBar />
      <EbookShowcase />
    </>
  );
}
