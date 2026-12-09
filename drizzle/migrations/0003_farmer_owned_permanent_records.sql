DROP POLICY IF EXISTS "Administrators insert own farm records" ON public.farm_records;
DROP POLICY IF EXISTS "Administrators read own farm records" ON public.farm_records;
DROP POLICY IF EXISTS "Administrators update own farm records" ON public.farm_records;
GRANT SELECT, INSERT, UPDATE ON public.farm_records TO authenticated;
GRANT ALL ON public.farm_records TO service_role;
REVOKE ALL ON public.farm_records FROM anon;
ALTER TABLE public.farm_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Farmers read own records" ON public.farm_records FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Farmers insert own records" ON public.farm_records FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Farmers update own records" ON public.farm_records FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE OR REPLACE FUNCTION public.save_farm_records(p_data jsonb, p_version integer)
RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE changed integer;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Forbidden'; END IF;
 IF p_version < 0 OR p_version IS NULL OR jsonb_typeof(p_data) <> 'object' OR p_data IS NULL THEN RAISE EXCEPTION 'Invalid records'; END IF;
 IF p_version = 0 THEN
  INSERT INTO public.farm_records(user_id, data, version) VALUES(auth.uid(), p_data, 1) ON CONFLICT(user_id) DO NOTHING;
 ELSE
  UPDATE public.farm_records SET data = p_data, version = version + 1, updated_at = now() WHERE user_id = auth.uid() AND version = p_version;
 END IF;
 GET DIAGNOSTICS changed = ROW_COUNT;
 RETURN changed = 1;
END;
$$;
REVOKE ALL ON FUNCTION public.save_farm_records(jsonb, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.save_farm_records(jsonb, integer) TO authenticated;