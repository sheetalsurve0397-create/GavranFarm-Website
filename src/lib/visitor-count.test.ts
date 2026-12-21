import { describe, expect, it } from "vitest";
import { visitorOperation } from "./visitor-count";
describe("visitor counter", () => {
  it("records only the first visit in a browser session", () => {
    expect(visitorOperation(true, false)).toBe("record_visit");
    expect(visitorOperation(true, true)).toBe("get_visit_count");
  });
  it("dashboard reads never add visits", () => {
    expect(visitorOperation(false, false)).toBe("get_visit_count");
    expect(visitorOperation(false, true)).toBe("get_visit_count");
  });
});
import { browserName, deviceType, referrerSource } from "./visitor-count";
describe("visit details", () => {
  it("names device and browser", () => {
    const android =
      "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36";
    expect(deviceType(android)).toBe("Mobile");
    expect(browserName(android)).toBe("Chrome");
    expect(deviceType("Mozilla/5.0 (Windows NT 10.0) Chrome/120 Safari/537.36")).toBe("Computer");
  });
  it("names where visitors came from", () => {
    expect(referrerSource("", "gavranfarm.in")).toBe("Direct");
    expect(referrerSource("https://www.google.com/", "gavranfarm.in")).toBe("Google");
    expect(referrerSource("https://l.wl.co/", "gavranfarm.in")).toBe("l.wl.co");
    expect(referrerSource("https://www.gavranfarm.in/about", "gavranfarm.in")).toBe("Direct");
  });
});
