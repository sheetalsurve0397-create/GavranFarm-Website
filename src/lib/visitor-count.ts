/** Count a browser session once; dashboard reads never create a visit. */
export function visitorOperation(record: boolean, alreadyRecorded: boolean) {
  return record && !alreadyRecorded ? "record_visit" : "get_visit_count";
}

export function deviceType(ua: string): string {
  if (/iPad|Tablet/i.test(ua)) return "Tablet";
  return /Mobi|Android|iPhone/i.test(ua) ? "Mobile" : "Computer";
}

export function browserName(ua: string): string {
  if (/Edg\//.test(ua)) return "Edge";
  if (/SamsungBrowser/.test(ua)) return "Samsung Internet";
  if (/OPR\/|Opera/.test(ua)) return "Opera";
  if (/FBAN|FBAV|Instagram/.test(ua)) return "Facebook/Instagram";
  if (/Chrome|CriOS/.test(ua)) return "Chrome";
  if (/Firefox|FxiOS/.test(ua)) return "Firefox";
  if (/Safari/.test(ua)) return "Safari";
  return "Other";
}

/** Where the visitor came from, as a short name. */
export function referrerSource(referrer: string, ownHost: string): string {
  if (!referrer) return "Direct";
  let host: string;
  try {
    host = new URL(referrer).hostname.replace(/^www\./, "");
  } catch {
    return "Direct";
  }
  if (host === ownHost.replace(/^www\./, "")) return "Direct";
  if (/google\./.test(host)) return "Google";
  if (/whatsapp|wa\.me/.test(host)) return "WhatsApp";
  if (/facebook|fb\.|instagram/.test(host)) return "Facebook/Instagram";
  if (/youtube/.test(host)) return "YouTube";
  return host;
}
