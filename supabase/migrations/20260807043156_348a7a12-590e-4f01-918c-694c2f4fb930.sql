CREATE OR REPLACE FUNCTION public.can_access_inspection(_inspection_id uuid, _user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.inspections i
    WHERE i.id = _inspection_id
      AND (i.created_by = _user_id OR i.inspector_id = _user_id)
  ) OR public.has_role(_user_id, 'admin'::app_role)
$$;

REVOKE EXECUTE ON FUNCTION public.can_access_inspection(uuid, uuid) FROM PUBLIC, anon;

DROP POLICY IF EXISTS "Authenticated can view profiles" ON public.profiless;
CREATE POLICY "Users can view own profile" ON public.profiless
FOR SELECT TO authenticated
USING (auth.uid() = id OR public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Authenticated can view inspections" ON public.inspections;
CREATE POLICY "Participants and admins can view inspections" ON public.inspections
FOR SELECT TO authenticated
USING (auth.uid() = created_by OR auth.uid() = inspector_id OR public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Authenticated can view images" ON public.inspection_images;
CREATE POLICY "Participants and admins can view images" ON public.inspection_images
FOR SELECT TO authenticated
USING (auth.uid() = uploaded_by OR public.can_access_inspection(inspection_id, auth.uid()));

DROP POLICY IF EXISTS "Authenticated can view findings" ON public.findings;
CREATE POLICY "Participants and admins can view findings" ON public.findings
FOR SELECT TO authenticated
USING (auth.uid() = created_by OR auth.uid() = verified_by OR public.can_access_inspection(inspection_id, auth.uid()));

DROP POLICY IF EXISTS "Authenticated can view reports" ON public.reports;
CREATE POLICY "Participants and admins can view reports" ON public.reports
FOR SELECT TO authenticated
USING (auth.uid() = generated_by OR public.can_access_inspection(inspection_id, auth.uid()));