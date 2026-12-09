import { describe, expect, it } from "vitest";
import {
  FARM_ADDRESS,
  FRESH_ORDER_PACKS,
  freshEggsOrderMessage,
  whatsappLink,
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

  it("builds a complete 3-step WhatsApp order message with pack and village", () => {
    expect(FRESH_ORDER_PACKS.map((p) => p.id)).toEqual([
      "eggs-6",
      "eggs-12",
      "eggs-30",
      "desi-hen",
    ]);
    const pack = FRESH_ORDER_PACKS[1]!;
    const msgMr = freshEggsOrderMessage(pack.label, "पाटण", "mr");
    expect(msgMr).toContain("१२ अंडी");
    expect(msgMr).toContain("पाटण");
    const url = new URL(whatsappLink(msgMr));
    expect(url.origin + url.pathname).toBe("https://wa.me/919185266472");
    expect(url.searchParams.get("text")).toBe(msgMr);
  });
});
