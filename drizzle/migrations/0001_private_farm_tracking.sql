CREATE TABLE public.farm_records (
 user_id uuid PRIMARY KEY,
 data jsonb NOT NULL,
 version integer NOT NULL DEFAULT 1,
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.farm_records TO authenticated;
GRANT ALL ON public.farm_records TO service_role;
ALTER TABLE public.farm_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Administrators read own farm records" ON public.farm_records FOR SELECT TO authenticated USING (user_id = auth.uid() AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Administrators insert own farm records" ON public.farm_records FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid() AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Administrators update own farm records" ON public.farm_records FOR UPDATE TO authenticated USING (user_id = auth.uid() AND public.has_role(auth.uid(), 'admin')) WITH CHECK (user_id = auth.uid() AND public.has_role(auth.uid(), 'admin'));
CREATE FUNCTION public.save_farm_records(p_data jsonb, p_version integer) RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE changed integer;
BEGIN
 IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Forbidden'; END IF;
 INSERT INTO public.farm_records(user_id, data, version) VALUES(auth.uid(), p_data, 1)
 ON CONFLICT(user_id) DO UPDATE SET data = EXCLUDED.data, version = farm_records.version + 1, updated_at = now() WHERE farm_records.version = p_version;
 GET DIAGNOSTICS changed = ROW_COUNT;
 RETURN changed = 1;
END;
$$;
REVOKE ALL ON FUNCTION public.save_farm_records(jsonb, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.save_farm_records(jsonb, integer) TO authenticated, service_role;