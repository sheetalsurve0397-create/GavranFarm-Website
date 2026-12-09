import { describe, expect, it } from "vitest";
import { FARM_ADDRESS, whatsappLink } from "./site";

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
});
