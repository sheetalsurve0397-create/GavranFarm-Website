import { describe, expect, it } from "vitest";
import { isForcedDesktopOnMobile } from "./mobile-view";

describe("isForcedDesktopOnMobile", () => {
  it("detects Android phone portrait forced into 980px desktop viewport", () => {
    expect(
      isForcedDesktopOnMobile({
        innerWidth: 980,
        screenWidth: 393,
        screenHeight: 873,
        outerWidth: 393,
        maxTouchPoints: 5,
        coarsePointer: true,
      }),
    ).toBe(true);
  });

  it("detects desktop mode even when screen.width is spoofed to 980px if outerWidth is phone-sized", () => {
    expect(
      isForcedDesktopOnMobile({
        innerWidth: 980,
        screenWidth: 980,
        screenHeight: 1920,
        outerWidth: 412,
        maxTouchPoints: 5,
        coarsePointer: true,
      }),
    ).toBe(true);
  });

  it("returns false for normal mobile portrait view", () => {
    expect(
      isForcedDesktopOnMobile({
        innerWidth: 393,
        screenWidth: 393,
        screenHeight: 873,
        outerWidth: 393,
        maxTouchPoints: 5,
        coarsePointer: true,
      }),
    ).toBe(false);
  });

  it("returns false for normal mobile landscape view", () => {
    expect(
      isForcedDesktopOnMobile({
        innerWidth: 873,
        screenWidth: 873,
        screenHeight: 393,
        outerWidth: 873,
        maxTouchPoints: 5,
        coarsePointer: true,
      }),
    ).toBe(false);
  });

  it("returns false for tablets", () => {
    expect(
      isForcedDesktopOnMobile({
        innerWidth: 768,
        screenWidth: 768,
        screenHeight: 1024,
        outerWidth: 768,
        maxTouchPoints: 5,
        coarsePointer: true,
      }),
    ).toBe(false);
  });

  it("returns false for desktop browsers and touchscreen laptops", () => {
    expect(
      isForcedDesktopOnMobile({
        innerWidth: 1440,
        screenWidth: 1440,
        screenHeight: 900,
        outerWidth: 1440,
        maxTouchPoints: 0,
        coarsePointer: false,
      }),
    ).toBe(false);

    expect(
      isForcedDesktopOnMobile({
        innerWidth: 1366,
        screenWidth: 1366,
        screenHeight: 768,
        outerWidth: 1366,
        maxTouchPoints: 10,
        coarsePointer: false,
      }),
    ).toBe(false);
  });
});
