import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { browserName, deviceType, referrerSource, visitorOperation } from "@/lib/visitor-count";
import { getVisitorLocation } from "@/lib/visitor.functions";

const SESSION_KEY = "gavranfarm-visit-recorded";
const queryKey = ["visitor-count"];
// Created only in a browser effect, never during SSR. Coalesce StrictMode mounts.
let recording: Promise<number | null> | null = null;

export function useVisitorCount(record = true) {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_visit_count");
      if (error) throw error;
      return data;
    },
    staleTime: 30_000,
  });
  useEffect(() => {
    if (!record) return;
    let already: boolean;
    try {
      already = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      return;
    }
    if (visitorOperation(record, already) !== "record_visit") return;
    if (!recording)
      recording = (async () => {
        const loc = await getVisitorLocation().catch(() => ({
          city: null,
          region: null,
          country: null,
        }));
        const ua = navigator.userAgent;
        const { data, error } = await supabase.rpc("record_visit_details", {
          p_city: loc.city ?? "",
          p_region: loc.region ?? "",
          p_country: loc.country ?? "",
          p_device: deviceType(ua),
          p_browser: browserName(ua),
          p_page: window.location.pathname,
          p_referrer: referrerSource(document.referrer, window.location.hostname),
        });
        if (error) return null;
        try {
          window.sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          /* Browser storage may be disabled. */
        }
        return data;
      })().finally(() => {
        recording = null;
      });
    void recording.then((total) => {
      if (typeof total === "number") qc.setQueryData(queryKey, total);
    });
  }, [record, qc]);
  return data ?? null;
}
