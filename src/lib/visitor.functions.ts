import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

function header(name: string): string | null {
  const v = getRequestHeader(name);
  if (!v) return null;
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}

/** Approximate visitor location from the hosting provider's IP headers (Vercel or Cloudflare). */
export const getVisitorLocation = createServerFn({ method: "GET" }).handler(async () => ({
  city: header("x-vercel-ip-city") ?? header("cf-ipcity"),
  region: header("x-vercel-ip-country-region") ?? header("cf-region"),
  country: header("x-vercel-ip-country") ?? header("cf-ipcountry"),
}));
