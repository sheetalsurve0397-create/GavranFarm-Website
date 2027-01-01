import { describe, expect, it } from "vitest";
import {
  FARM_ADDRESS,
  buildPurchaseAccessUrl,
  whatsappLink,
  whatsappPurchaseHelpMessage,
} from "./site";

describe("site links", () => {
  it("uses the complete official farm address", () => {
    expect(FARM_ADDRESS.mr).toBe("मु. पो. वाडीकोतावडे, ता. पाटण, जिल्हा सातारा");
    expect(FARM_ADDRESS.en).toBe("At & Post Wadikotawade, Tal. Patan, District Satara");
  });
  it("WhatsApp enquiries go to +91 9185266472", () => {
    expect(whatsappLink()).toBe("https://wa.me/919185266472");
  });

  it("WhatsApp link carries the enquiry message", () => {
    expect(whatsappLink("नमस्कार")).toBe(
      `https://wa.me/919185266472?text=${encodeURIComponent("नमस्कार")}`,
    );
  });

  it("builds purchase access URLs with phone only when valid", () => {
    expect(buildPurchaseAccessUrl("ebook", "9876543210")).toBe(
      "https://ebook.gavranfarm.in/?phone=9876543210",
    );
    expect(buildPurchaseAccessUrl("pro", "+91 98765 43210")).toBe(
      "https://app.gavranfarm.in/?phone=9876543210",
    );
    expect(buildPurchaseAccessUrl("pro", "12345")).toBe("https://app.gavranfarm.in/");
  });

  it("builds WhatsApp purchase help message with mobile number when valid", () => {
    expect(whatsappPurchaseHelpMessage("mr", "ebook", "9876543210")).toContain("+91 9876543210");
    expect(whatsappPurchaseHelpMessage("mr", "ebook", "9876543210")).toContain("मराठी ई-बुक");
    expect(whatsappPurchaseHelpMessage("en", "pro", "invalid")).not.toContain("+91");
  });
});
