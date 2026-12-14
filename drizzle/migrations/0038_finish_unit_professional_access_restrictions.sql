DROP POLICY "auth read uni" ON public.unidades;
CREATE POLICY app_user_read ON public.unidades
  FOR SELECT TO authenticated
  USING ((SELECT public.is_app_user((SELECT auth.uid()))));

DROP POLICY "auth read prof" ON public.profissionais;
CREATE POLICY app_user_read ON public.profissionais
  FOR SELECT TO authenticated
  USING ((SELECT public.is_app_user((SELECT auth.uid()))));

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND ((tablename = 'unidades' AND policyname = 'auth read uni')
        OR (tablename = 'profissionais' AND policyname = 'auth read prof'))
  ) THEN
    RAISE EXCEPTION 'A permissive unit or professional policy remains';
  END IF;
END $$;