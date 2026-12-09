CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;

-- Grant admin to the farm owner's confirmed email
CREATE OR REPLACE FUNCTION public.grant_owner_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF lower(NEW.email) = 'sheetalsurve0397@gmail.com' AND NEW.email_confirmed_at IS NOT NULL THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_owner_admin
AFTER INSERT OR UPDATE OF email_confirmed_at, email ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.grant_owner_admin();

-- Reviews
CREATE TABLE public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 80),
  place text NOT NULL CHECK (char_length(btrim(place)) BETWEEN 1 AND 80),
  rating int NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text NOT NULL CHECK (char_length(btrim(comment)) BETWEEN 3 AND 1000),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved')),
  created_at timestamptz NOT NULL DEFAULT now(),
  approved_at timestamptz
);
GRANT SELECT, INSERT ON public.reviews TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reviews TO authenticated;
GRANT ALL ON public.reviews TO service_role;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone reads approved reviews" ON public.reviews FOR SELECT TO anon, authenticated
  USING (status = 'approved');
CREATE POLICY "Admins read all reviews" ON public.reviews FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Anyone submits a pending review" ON public.reviews FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'pending' AND approved_at IS NULL);
CREATE POLICY "Admins update reviews" ON public.reviews FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete reviews" ON public.reviews FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Force new reviews to pending even if a client sends another status
CREATE OR REPLACE FUNCTION public.reviews_force_pending()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.status := 'pending';
  NEW.approved_at := NULL;
  NEW.created_at := now();
  RETURN NEW;
END;
$$;
CREATE TRIGGER reviews_force_pending BEFORE INSERT ON public.reviews
FOR EACH ROW EXECUTE FUNCTION public.reviews_force_pending();

CREATE INDEX reviews_status_created_idx ON public.reviews (status, created_at DESC);

-- Visitor counter
CREATE TABLE public.site_stats (
  id int PRIMARY KEY CHECK (id = 1),
  total_visits bigint NOT NULL DEFAULT 0
);
GRANT ALL ON public.site_stats TO service_role;
ALTER TABLE public.site_stats ENABLE ROW LEVEL SECURITY;
INSERT INTO public.site_stats (id, total_visits) VALUES (1, 0);

CREATE OR REPLACE FUNCTION public.record_visit()
RETURNS bigint LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = public AS $$
  UPDATE public.site_stats SET total_visits = total_visits + 1 WHERE id = 1 RETURNING total_visits
$$;
CREATE OR REPLACE FUNCTION public.get_visit_count()
RETURNS bigint LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT total_visits FROM public.site_stats WHERE id = 1
$$;
REVOKE ALL ON FUNCTION public.record_visit() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.get_visit_count() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_visit() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_visit_count() TO anon, authenticated;