import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { farmSchema, emptyFarm } from "./farm";
import { z } from "zod";

export const getFarm = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("farm_records")
      .select("data, version")
      .eq("user_id", context.userId)
      .maybeSingle();
    if (error) throw new Error("Could not load farm records");
    return data
      ? { data: farmSchema.parse(data.data), version: data.version }
      : { data: emptyFarm(), version: 0 };
  });
export const saveFarm = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ data: farmSchema, version: z.number().int().min(0) }))
  .handler(async ({ data, context }) => {
    const { data: saved, error } = await context.supabase.rpc("save_farm_records", {
      p_data: JSON.parse(JSON.stringify(data.data)),
      p_version: data.version,
    });
    if (error) throw new Error("Could not save farm records");
    if (!saved) throw new Error("Records changed. Reload and try again.");
    return { data: data.data, version: data.version + 1 };
  });
