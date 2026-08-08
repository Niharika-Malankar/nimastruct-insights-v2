
-- ROLES
CREATE TYPE public.app_role AS ENUM ('admin', 'engineer', 'inspector', 'viewer');
CREATE TYPE public.inspection_status AS ENUM ('Draft', 'In Progress', 'Needs Review', 'Completed', 'High Priority', 'Critical');
CREATE TYPE public.severity_level AS ENUM ('Low', 'Moderate', 'High', 'Critical');
CREATE TYPE public.verification_status AS ENUM ('Pending', 'Accepted', 'Edited', 'Rejected');
CREATE TYPE public.report_status AS ENUM ('Draft', 'Pending Approval', 'Approved', 'Rejected');

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$
LANGUAGE plpgsql SET search_path = public;

-- PROFILES
CREATE TABLE public.profiless (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.profiless TO authenticated;
GRANT ALL ON public.profiless TO service_role;
ALTER TABLE public.profiless ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated can view profiles" ON public.profiless FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can insert own profile" ON public.profiless FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiless FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiless FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- USER ROLES
CREATE TABLE public.user_role (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_role TO authenticated;
GRANT ALL ON public.user_role TO service_role;
ALTER TABLE public.user_role ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_role WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Users can view own roles" ON public.user_role FOR SELECT TO authenticated USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

-- SIGNUP TRIGGER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiless (id, full_name, email)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''), NEW.email)
  ON CONFLICT (id) DO NOTHING;
  INSERT INTO public.user_role (user_id, role) VALUES (NEW.id, 'engineer') ON CONFLICT DO NOTHING;
  RETURN NEW;
END; $$;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- INSPECTIONS
CREATE TABLE public.inspections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  building_name TEXT NOT NULL,
  location TEXT,
  building_type TEXT,
  building_age TEXT,
  owner_name TEXT,
  inspection_type TEXT NOT NULL DEFAULT 'Structural Audit',
  inspection_date DATE NOT NULL DEFAULT CURRENT_DATE,
  inspector_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  inspector_name TEXT,
  status public.inspection_status NOT NULL DEFAULT 'Draft',
  created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.inspections TO authenticated;
GRANT ALL ON public.inspections TO service_role;
ALTER TABLE public.inspections ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated can view inspections" ON public.inspections FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can create inspections" ON public.inspections FOR INSERT TO authenticated WITH CHECK (auth.uid() = created_by);
CREATE POLICY "Owners and admins can update inspections" ON public.inspections FOR UPDATE TO authenticated USING (auth.uid() = created_by OR auth.uid() = inspector_id OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Owners and admins can delete inspections" ON public.inspections FOR DELETE TO authenticated USING (auth.uid() = created_by OR public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER update_inspections_updated_at BEFORE UPDATE ON public.inspections FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- INSPECTION IMAGES
CREATE TABLE public.inspection_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_id UUID NOT NULL REFERENCES public.inspections(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  component TEXT,
  description TEXT,
  uploaded_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.inspection_images TO authenticated;
GRANT ALL ON public.inspection_images TO service_role;
ALTER TABLE public.inspection_images ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated can view images" ON public.inspection_images FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can add images" ON public.inspection_images FOR INSERT TO authenticated WITH CHECK (auth.uid() = uploaded_by);
CREATE POLICY "Uploaders and admins can update images" ON public.inspection_images FOR UPDATE TO authenticated USING (auth.uid() = uploaded_by OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Uploaders and admins can delete images" ON public.inspection_images FOR DELETE TO authenticated USING (auth.uid() = uploaded_by OR public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER update_inspection_images_updated_at BEFORE UPDATE ON public.inspection_images FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- FINDINGS
CREATE TABLE public.findings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_id UUID NOT NULL REFERENCES public.inspections(id) ON DELETE CASCADE,
  image_id UUID REFERENCES public.inspection_images(id) ON DELETE SET NULL,
  ai_observation TEXT,
  verified_observation TEXT,
  defect_category TEXT,
  preliminary_severity public.severity_level,
  final_severity public.severity_level,
  ai_confidence INTEGER,
  recommendation TEXT,
  engineer_remarks TEXT,
  verification_status public.verification_status NOT NULL DEFAULT 'Pending',
  verified_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.findings TO authenticated;
GRANT ALL ON public.findings TO service_role;
ALTER TABLE public.findings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated can view findings" ON public.findings FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can create findings" ON public.findings FOR INSERT TO authenticated WITH CHECK (auth.uid() = created_by);
CREATE POLICY "Owners and admins can update findings" ON public.findings FOR UPDATE TO authenticated USING (auth.uid() = created_by OR auth.uid() = verified_by OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Owners and admins can delete findings" ON public.findings FOR DELETE TO authenticated USING (auth.uid() = created_by OR public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER update_findings_updated_at BEFORE UPDATE ON public.findings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- REPORTS
CREATE TABLE public.reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_id UUID NOT NULL REFERENCES public.inspections(id) ON DELETE CASCADE,
  report_url TEXT,
  generated_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  approval_status public.report_status NOT NULL DEFAULT 'Draft',
  generated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reports TO authenticated;
GRANT ALL ON public.reports TO service_role;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated can view reports" ON public.reports FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can create reports" ON public.reports FOR INSERT TO authenticated WITH CHECK (auth.uid() = generated_by);
CREATE POLICY "Owners and admins can update reports" ON public.reports FOR UPDATE TO authenticated USING (auth.uid() = generated_by OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Owners and admins can delete reports" ON public.reports FOR DELETE TO authenticated USING (auth.uid() = generated_by OR public.has_role(auth.uid(), 'admin'));

CREATE INDEX idx_images_inspection ON public.inspection_images(inspection_id);
CREATE INDEX idx_findings_inspection ON public.findings(inspection_id);
CREATE INDEX idx_reports_inspection ON public.reports(inspection_id);
