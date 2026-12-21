import { createFileRoute } from "@tanstack/react-router";
import { SmartTrackerPlansShowcase } from "@/components/agri/SmartTrackerPlansShowcase";
import { ProfitCalculator } from "@/components/agri/ProfitCalculator";
import { PlansTrustAndMarquee } from "@/components/agri/PlansTrustAndMarquee";
import { BackHomeBar } from "@/components/site/BackHomeBar";
import { pageHead } from "@/lib/agri-content";

export const Route = createFileRoute("/plans")({
  head: () =>
    pageHead(
      "PRO प्लॅन्स | GavRan Farm Smart Tracker",
      "मोफत विरुद्ध GavRan Farm PRO तुलना, मासिक ₹99 व वार्षिक ₹799 प्लॅन्स (₹99 चे मराठी ई-बुक मोफत) आणि झटपट स्वयंचलित Razorpay PRO अनलॉक.",
      "/plans",
    ),
  component: PlansPage,
});

function PlansPage() {
  return (
    <>
      <BackHomeBar />
      <SmartTrackerPlansShowcase />
      <ProfitCalculator />
      <PlansTrustAndMarquee />
    </>
  );
}
