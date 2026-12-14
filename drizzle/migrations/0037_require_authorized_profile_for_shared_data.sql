CREATE OR REPLACE FUNCTION public.is_app_user(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
  );
$$;

REVOKE ALL ON FUNCTION public.is_app_user(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_app_user(uuid) TO authenticated, service_role;

DO $$
DECLARE
  item record;
  target text;
  targets text[] := ARRAY[
    'financeiro_lancamentos', 'lab_agendamento_enriquecido', 'fin_conta_pessoa',
    'agendamentos', 'lab_repasse_feegow', 'lab_dim_categoria', 'fin_itens',
    'lab_recebimento', 'lab_convenios', 'lab_dim_procedimento',
    'lab_faturamento_legado', 'lab_dim_centro_custo', 'lab_sync_log',
    'dim_categoria_dre', 'lab_invoice_header', 'lab_dim_agendamento',
    'lab_paciente_geo_fila', 'lab_backfill_jobs', 'dre_feegow_linha_item',
    'lab_producao_feegow', 'sync_logs', 'lab_paciente_sync_fila', 'pacientes',
    'financeiro_recebimentos_baixados', 'dre_feegow_linha',
    'lab_paciente_sync_estado', 'fin_plano_contas', 'dre_feegow_referencia',
    'app_settings', 'lab_grupo_catalogo_cache', 'geo_bairros',
    'lab_tabela_precos_convenio', 'convenios', 'dim_grupo_procedimento_manual',
    'ceps_geocodificados', 'lab_sync_lock'
  ];
  permissive_policies text[] := ARRAY[
    'signed_in_read', 'grupo_cache_read', 'auth read geo_bairros',
    'Permitir leitura para usuários autenticados', 'auth read conv',
    'manual_grupo_leitura', 'auth read cep', 'lab_sync_lock_read'
  ];
BEGIN
  FOREACH target IN ARRAY targets LOOP
    IF NOT EXISTS (SELECT 1 FROM pg_tables WHERE schemaname = 'public' AND tablename = target) THEN
      RAISE EXCEPTION 'Selected table public.% is missing', target;
    END IF;

    FOR item IN
      SELECT policyname
      FROM pg_policies
      WHERE schemaname = 'public'
        AND tablename = target
        AND policyname = ANY(permissive_policies)
    LOOP
      EXECUTE format('DROP POLICY %I ON public.%I', item.policyname, target);
    END LOOP;

    EXECUTE format(
      'CREATE POLICY app_user_read ON public.%I FOR SELECT TO authenticated USING ((SELECT public.is_app_user((SELECT auth.uid()))))',
      target
    );
  END LOOP;
END $$;

DROP POLICY "Allow anon read for public dashboard" ON public.unidades;
DROP POLICY "Allow anon read for public dashboard" ON public.especialidades;
DROP POLICY "Allow anon read for public dashboard" ON public.profissionais;

REVOKE SELECT ON public.unidades FROM anon;
REVOKE SELECT ON public.especialidades FROM anon;
REVOKE SELECT ON public.profissionais FROM anon;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND policyname = 'app_user_read'
      AND (cmd <> 'SELECT' OR roles <> ARRAY['authenticated']::name[] OR qual NOT ILIKE '%is_app_user%')
  ) THEN
    RAISE EXCEPTION 'An authorized-profile read policy is incorrect';
  END IF;

  IF (SELECT count(*) FROM pg_policies WHERE schemaname = 'public' AND policyname = 'app_user_read') <> 36 THEN
    RAISE EXCEPTION 'Expected 36 authorized-profile read policies';
  END IF;

  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename IN ('unidades', 'especialidades', 'profissionais')
      AND policyname = 'Allow anon read for public dashboard'
  ) THEN
    RAISE EXCEPTION 'An anonymous read policy remains';
  END IF;
END $$;