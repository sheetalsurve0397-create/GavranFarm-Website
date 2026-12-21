import { describe, expect, it } from "vitest";
import { products } from "./content";
import { productInquiryMessage, whatsappLink } from "./site";

describe("product WhatsApp inquiries", () => {
  it("covers each of the five requested products", () => {
    expect(products.map((product) => product.id)).toEqual([
      "desi-hens",
      "desi-eggs",
      "chicks-1-day",
      "chicks-15-day",
      "chicks-1-month",
    ]);
  });

  it("preserves multilingual text and URL-sensitive characters without extra parameters", () => {
    const message = "नमस्कार / नमस्ते / Hello: अंडी & chicks + eggs? #1\nधन्यवाद!";
    const url = new URL(whatsappLink(message));
    expect(url.searchParams.get("text")).toBe(message);
    expect([...url.searchParams.keys()]).toEqual(["text"]);
    expect(url.hash).toBe("");
  });

  for (const product of products) {
    for (const lang of ["mr", "en"] as const) {
      it(`encodes and targets ${product.id} in ${lang}`, () => {
        const message = productInquiryMessage(product.name, lang);
        const link = whatsappLink(message);
        const url = new URL(link);
        expect(url.origin + url.pathname).toBe("https://wa.me/919185266472");
        expect(url.searchParams.get("text")).toBe(message);
        expect(link).toBe(`https://wa.me/919185266472?text=${encodeURIComponent(message)}`);
        expect(message).toContain(product.name[lang]);
        for (const other of ["mr", "en"] as const) {
          if (other !== lang) expect(message).not.toBe(productInquiryMessage(product.name, other));
        }
      });
    }
  }
});
