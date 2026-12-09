CREATE TABLE public.site_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  city text, region text, country text,
  device text, browser text, page text, referrer text
);
GRANT SELECT ON public.site_visits TO authenticated;
GRANT ALL ON public.site_visits TO service_role;
ALTER TABLE public.site_visits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read visits" ON public.site_visits FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE INDEX site_visits_created_at_idx ON public.site_visits (created_at DESC);

CREATE OR REPLACE FUNCTION public.record_visit_details(p_city text, p_region text, p_country text, p_device text, p_browser text, p_page text, p_referrer text)
RETURNS bigint LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = public AS $$
DECLARE total bigint;
BEGIN
  INSERT INTO public.site_visits(city, region, country, device, browser, page, referrer)
  VALUES (left(p_city,80), left(p_region,80), left(p_country,8), left(p_device,20), left(p_browser,30), left(p_page,200), left(p_referrer,200));
  UPDATE public.site_stats SET total_visits = total_visits + 1 WHERE id = 1 RETURNING total_visits INTO total;
  RETURN total;
END $$;
REVOKE ALL ON FUNCTION public.record_visit_details(text,text,text,text,text,text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_visit_details(text,text,text,text,text,text,text) TO anon, authenticated;