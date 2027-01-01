export const MOBILE_VIEWPORT_CONTENT = "width=device-width, initial-scale=1, viewport-fit=cover";

export type ViewportMetrics = {
  innerWidth: number;
  screenWidth: number;
  screenHeight: number;
  outerWidth: number;
  maxTouchPoints: number;
  coarsePointer: boolean;
};

/**
 * Detects when a phone-sized touch device is trapped in a browser's "Desktop site"
 * layout viewport (where innerWidth jumps to ~980px while physical width stays ~360-430px).
 * Normal mobile portrait/landscape, tablets, and desktop browsers all return false.
 */
export function isForcedDesktopOnMobile(input: ViewportMetrics): boolean {
  const isTouch = input.coarsePointer || input.maxTouchPoints > 0;
  if (!isTouch) return false;

  const widthCandidates = [input.screenWidth, input.outerWidth].filter((n) => n > 0);
  if (widthCandidates.length === 0) return false;

  const realWidth = Math.min(...widthCandidates);
  const shortCandidates = [input.screenWidth, input.screenHeight, input.outerWidth].filter(
    (n) => n > 0,
  );
  const shortSide = Math.min(...shortCandidates);

  return shortSide <= 540 && input.innerWidth >= 720 && input.innerWidth > realWidth + 100;
}

export function isStandaloneMode(): boolean {
  if (typeof window === "undefined") return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    window.matchMedia("(display-mode: minimal-ui)").matches ||
    nav.standalone === true
  );
}

export function ensureMobileViewportMeta(): void {
  if (typeof document === "undefined") return;
  let meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "viewport";
    document.head.appendChild(meta);
  }
  if (meta.getAttribute("content") !== MOBILE_VIEWPORT_CONTENT) {
    meta.setAttribute("content", MOBILE_VIEWPORT_CONTENT);
  }
}

export function readViewportMetrics(): ViewportMetrics {
  return {
    innerWidth: window.innerWidth,
    screenWidth: window.screen?.width ?? 0,
    screenHeight: window.screen?.height ?? 0,
    outerWidth: window.outerWidth ?? 0,
    maxTouchPoints: navigator.maxTouchPoints ?? 0,
    coarsePointer: window.matchMedia?.("(pointer: coarse)").matches ?? false,
  };
}
