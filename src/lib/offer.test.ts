import { describe, expect, it } from "vitest";
import {
  EBOOK_PAYMENT_URL,
  EBOOK_SITE_URL,
  FARM_OFFER,
  MONTHLY_PLAN_PAYMENT_URL,
  SUPPORT_EMAIL,
  WHATSAPP_DISPLAY,
  YEARLY_PLAN_PAYMENT_URL,
  buildRazorpayPaymentUrl,
  getPlanRedirectUrl,
  isValidIndianMobile,
  normalizeIndianMobile,
  whatsappLink,
} from "./site";
import { chapters } from "./agri-content";

describe("Official offer", () => {
  it("costs ₹99 per month", () => expect(FARM_OFFER.monthly).toBe(99));
  it("costs ₹799 per year", () => expect(FARM_OFFER.yearly).toBe(799));
  it("prices the launch e-book at ₹99 instead of ₹199", () => {
    expect(FARM_OFFER.ebook).toBe(99);
    expect(FARM_OFFER.ebookOriginal).toBe(199);
  });
  it("describes the e-book as 50 chapters and 150+ pages with 15 preview chapters", () => {
    expect(FARM_OFFER.ebookChapters).toBe(50);
    expect(FARM_OFFER.ebookPages).toBe(150);
    expect(chapters).toHaveLength(15);
  });
  it("groups the 15 preview chapters into three groups of five", () => {
    expect([
      chapters.slice(0, 5).length,
      chapters.slice(5, 10).length,
      chapters.slice(10, 15).length,
    ]).toEqual([5, 5, 5]);
  });
  it("includes the ₹99 e-book with the ₹799 annual plan", () => {
    expect(FARM_OFFER.yearly).toBe(799);
    expect(FARM_OFFER.ebook).toBe(99);
    expect(FARM_OFFER.yearlyIncludesEbook).toBe(true);
  });
  it("uses https://ebook.gavranfarm.in as the direct e-book destination", () =>
    expect(EBOOK_SITE_URL).toBe("https://ebook.gavranfarm.in"));
  it("uses the supplied e-book payment destination", () =>
    expect(EBOOK_PAYMENT_URL).toBe("https://rzp.io/rzp/MX0J38J"));
  it("keeps the monthly plan on its official payment link", () =>
    expect(MONTHLY_PLAN_PAYMENT_URL).toBe("https://rzp.io/rzp/zVJKFZk"));
  it("keeps the yearly plan on its official payment link", () =>
    expect(YEARLY_PLAN_PAYMENT_URL).toBe("https://rzp.io/rzp/BAm70719"));
  it("uses the support WhatsApp number for activation", () =>
    expect(whatsappLink()).toBe("https://wa.me/919185266472"));
  it("uses the new support phone", () => expect(WHATSAPP_DISPLAY).toBe("+91 9185266472"));
  it("uses the official support email", () => expect(SUPPORT_EMAIL).toBe("support@gavranfarm.in"));
  it("normalizes and validates 10-digit Indian mobile numbers", () => {
    expect(normalizeIndianMobile("+91 98765 43210")).toBe("9876543210");
    expect(normalizeIndianMobile("09876543210")).toBe("9876543210");
    expect(isValidIndianMobile("9876543210")).toBe(true);
    expect(isValidIndianMobile("1234567890")).toBe(false);
    expect(isValidIndianMobile("98765")).toBe(false);
  });
  it("prefills the mobile number in Razorpay payment URLs", () => {
    expect(buildRazorpayPaymentUrl("ebook", "9876543210")).toBe(
      `${EBOOK_PAYMENT_URL}?phone=9876543210`,
    );
    expect(buildRazorpayPaymentUrl("monthly", "+91 98765 43210")).toBe(
      `${MONTHLY_PLAN_PAYMENT_URL}?phone=9876543210`,
    );
    expect(buildRazorpayPaymentUrl("yearly", "9876543210")).toBe(
      `${YEARLY_PLAN_PAYMENT_URL}?phone=9876543210`,
    );
  });
  it("builds post-payment verification redirect URLs to ebook and app domains", () => {
    expect(getPlanRedirectUrl("ebook", "9876543210")).toBe(
      "https://ebook.gavranfarm.in/?phone=9876543210&plan=ebook",
    );
    expect(getPlanRedirectUrl("monthly", "9876543210")).toBe(
      "https://app.gavranfarm.in/?phone=9876543210&plan=monthly",
    );
    expect(getPlanRedirectUrl("yearly", "9876543210")).toBe(
      "https://app.gavranfarm.in/?phone=9876543210&plan=yearly",
    );
  });
});
