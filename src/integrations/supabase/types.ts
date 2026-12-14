export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      agendamentos: {
        Row: {
          agendado_em: string | null
          agendado_por: string | null
          agendamento_id: number
          canal_id: number | null
          convenio_id: number | null
          created_at: string
          data: string
          duracao_min: number
          encaixe: boolean
          especialidade_id: number | null
          hora_fim_real: string | null
          hora_inicio_real: string | null
          horario: string | null
          local_id: number | null
          notas: string | null
          paciente_id: number | null
          plano_id: number | null
          primeiro_agendamento: boolean
          procedimento_id: number | null
          procedimentos_detalhe: NonNullable<Json>
          profissional_id: number | null
          qtd_procedimentos: number
          retorno: boolean
          status_id: number | null
          tabela_id: number | null
          telemedicina: boolean
          tempo_permanencia_min: number | null
          unidade_id: number | null
          updated_at: string
          valor_estimado: number
          valor_origem: string | null
          valor_total: number
        }
        ComputedFields: never
        Insert: {
          agendado_em?: string | null
          agendado_por?: string | null
          agendamento_id: number
          canal_id?: number | null
          convenio_id?: number | null
          created_at?: string
          data: string
          duracao_min?: number
          encaixe?: boolean
          especialidade_id?: number | null
          hora_fim_real?: string | null
          hora_inicio_real?: string | null
          horario?: string | null
          local_id?: number | null
          notas?: string | null
          paciente_id?: number | null
          plano_id?: number | null
          primeiro_agendamento?: boolean
          procedimento_id?: number | null
          procedimentos_detalhe?: NonNullable<Json>
          profissional_id?: number | null
          qtd_procedimentos?: number
          retorno?: boolean
          status_id?: number | null
          tabela_id?: number | null
          telemedicina?: boolean
          tempo_permanencia_min?: number | null
          unidade_id?: number | null
          updated_at?: string
          valor_estimado?: number
          valor_origem?: string | null
          valor_total?: number
        }
        Update: {
          agendado_em?: string | null
          agendado_por?: string | null
          agendamento_id?: number
          canal_id?: number | null
          convenio_id?: number | null
          created_at?: string
          data?: string
          duracao_min?: number
          encaixe?: boolean
          especialidade_id?: number | null
          hora_fim_real?: string | null
          hora_inicio_real?: string | null
          horario?: string | null
          local_id?: number | null
          notas?: string | null
          paciente_id?: number | null
          plano_id?: number | null
          primeiro_agendamento?: boolean
          procedimento_id?: number | null
          procedimentos_detalhe?: NonNullable<Json>
          profissional_id?: number | null
          qtd_procedimentos?: number
          retorno?: boolean
          status_id?: number | null
          tabela_id?: number | null
          telemedicina?: boolean
          tempo_permanencia_min?: number | null
          unidade_id?: number | null
          updated_at?: string
          valor_estimado?: number
          valor_origem?: string | null
          valor_total?: number
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          chave: string
          updated_at: string
          valor: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          chave: string
          updated_at?: string
          valor: NonNullable<Json>
        }
        Update: {
          chave?: string
          updated_at?: string
          valor?: NonNullable<Json>
        }
        Relationships: []
      }
      ceps_geocodificados: {
        Row: {
          bairro: string | null
          cep: string
          cidade: string | null
          estado: string | null
          geocoded_at: string
          latitude: number | null
          longitude: number | null
        }
        ComputedFields: never
        Insert: {
          bairro?: string | null
          cep: string
          cidade?: string | null
          estado?: string | null
          geocoded_at?: string
          latitude?: number | null
          longitude?: number | null
        }
        Update: {
          bairro?: string | null
          cep?: string
          cidade?: string | null
          estado?: string | null
          geocoded_at?: string
          latitude?: number | null
          longitude?: number | null
        }
        Relationships: []
      }
      convenios: {
        Row: {
          convenio_id: number
          created_at: string
          nome: string
          planos: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          convenio_id: number
          created_at?: string
          nome: string
          planos?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          convenio_id?: number
          created_at?: string
          nome?: string
          planos?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      dim_categoria_dre: {
        Row: {
          categoria_origem: string
          grupo_dre: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          categoria_origem: string
          grupo_dre: string
          tipo: string
        }
        Update: {
          categoria_origem?: string
          grupo_dre?: string
          tipo?: string
        }
        Relationships: []
      }
      dim_grupo_procedimento_manual: {
        Row: {
          atualizado_em: string
          grupo_nome: string
          procedimento_chave: string | null
          procedimento_nome: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          grupo_nome: string
          procedimento_chave?: never
          procedimento_nome: string
        }
        Update: {
          atualizado_em?: string
          grupo_nome?: string
          procedimento_chave?: never
          procedimento_nome?: string
        }
        Relationships: []
      }
      dre_feegow_linha: {
        Row: {
          condicao: string
          descricao: string
          ordem: number
        }
        ComputedFields: never
        Insert: {
          condicao: string
          descricao: string
          ordem: number
        }
        Update: {
          condicao?: string
          descricao?: string
          ordem?: number
        }
        Relationships: []
      }
      dre_feegow_linha_item: {
        Row: {
          categoria_id: number | null
          grupo_id: number | null
          id: number
          linha_descricao: string
          nome: string
          tipo_item: string
        }
        ComputedFields: never
        Insert: {
          categoria_id?: number | null
          grupo_id?: number | null
          id?: number
          linha_descricao: string
          nome: string
          tipo_item: string
        }
        Update: {
          categoria_id?: number | null
          grupo_id?: number | null
          id?: number
          linha_descricao?: string
          nome?: string
          tipo_item?: string
        }
        Relationships: []
      }
      dre_feegow_referencia: {
        Row: {
          ano: number | null
          linha: string | null
          mes: number | null
          ordem: number | null
          valor: number | null
        }
        ComputedFields: never
        Insert: {
          ano?: number | null
          linha?: string | null
          mes?: number | null
          ordem?: number | null
          valor?: number | null
        }
        Update: {
          ano?: number | null
          linha?: string | null
          mes?: number | null
          ordem?: number | null
          valor?: number | null
        }
        Relationships: []
      }
      especialidades: {
        Row: {
          codigo_tiss: string | null
          created_at: string
          especialidade_id: number
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          codigo_tiss?: string | null
          created_at?: string
          especialidade_id: number
          nome: string
          updated_at?: string
        }
        Update: {
          codigo_tiss?: string | null
          created_at?: string
          especialidade_id?: number
          nome?: string
          updated_at?: string
        }
        Relationships: []
      }
      fin_conta_pessoa: {
        Row: {
          atualizado_em: string
          conta_id: number
          documento: string | null
          nome: string | null
          tipo_conta: number
          tipo_descricao: string | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          conta_id: number
          documento?: string | null
          nome?: string | null
          tipo_conta: number
          tipo_descricao?: string | null
        }
        Update: {
          atualizado_em?: string
          conta_id?: number
          documento?: string | null
          nome?: string | null
          tipo_conta?: number
          tipo_descricao?: string | null
        }
        Relationships: []
      }
      fin_itens: {
        Row: {
          acrescimo: number
          agendamento_id: number | null
          atualizado_em: string
          categoria_id: number | null
          centro_custo_id: number | null
          data_competencia: string | null
          data_pagamento: string | null
          desconto: number
          invoice_id: number | null
          is_cancelado: boolean
          item_id: number
          payload_raw: NonNullable<Json>
          procedimento_id: number | null
          quantidade: number
          tipo_transacao: string
          unidade_id: number | null
          valor: number
          valor_pago: number
        }
        ComputedFields: never
        Insert: {
          acrescimo?: number
          agendamento_id?: number | null
          atualizado_em?: string
          categoria_id?: number | null
          centro_custo_id?: number | null
          data_competencia?: string | null
          data_pagamento?: string | null
          desconto?: number
          invoice_id?: number | null
          is_cancelado?: boolean
          item_id: number
          payload_raw?: NonNullable<Json>
          procedimento_id?: number | null
          quantidade?: number
          tipo_transacao: string
          unidade_id?: number | null
          valor?: number
          valor_pago?: number
        }
        Update: {
          acrescimo?: number
          agendamento_id?: number | null
          atualizado_em?: string
          categoria_id?: number | null
          centro_custo_id?: number | null
          data_competencia?: string | null
          data_pagamento?: string | null
          desconto?: number
          invoice_id?: number | null
          is_cancelado?: boolean
          item_id?: number
          payload_raw?: NonNullable<Json>
          procedimento_id?: number | null
          quantidade?: number
          tipo_transacao?: string
          unidade_id?: number | null
          valor?: number
          valor_pago?: number
        }
        Relationships: []
      }
      fin_plano_contas: {
        Row: {
          atualizado_em: string
          id: number
          nivel: number
          nome: string
          parent_id: number | null
          payload_raw: NonNullable<Json>
          posicao: string | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          id: number
          nivel?: number
          nome: string
          parent_id?: number | null
          payload_raw?: NonNullable<Json>
          posicao?: string | null
          tipo: string
        }
        Update: {
          atualizado_em?: string
          id?: number
          nivel?: number
          nome?: string
          parent_id?: number | null
          payload_raw?: NonNullable<Json>
          posicao?: string | null
          tipo?: string
        }
        Relationships: []
      }
      financeiro_lancamentos: {
        Row: {
          agendamento_id: number | null
          categoria: string | null
          centro_custo: string | null
          convenio_id: number | null
          created_at: string
          data_pagamento: string | null
          data_vencimento: string | null
          descricao_item: string | null
          id: number
          procedimento_id: number | null
          status: string | null
          tipo: string
          unidade_id: number | null
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          agendamento_id?: number | null
          categoria?: string | null
          centro_custo?: string | null
          convenio_id?: number | null
          created_at?: string
          data_pagamento?: string | null
          data_vencimento?: string | null
          descricao_item?: string | null
          id: number
          procedimento_id?: number | null
          status?: string | null
          tipo: string
          unidade_id?: number | null
          updated_at?: string
          valor?: number
        }
        Update: {
          agendamento_id?: number | null
          categoria?: string | null
          centro_custo?: string | null
          convenio_id?: number | null
          created_at?: string
          data_pagamento?: string | null
          data_vencimento?: string | null
          descricao_item?: string | null
          id?: number
          procedimento_id?: number | null
          status?: string | null
          tipo?: string
          unidade_id?: number | null
          updated_at?: string
          valor?: number
        }
        Relationships: []
      }
      financeiro_recebimentos_baixados: {
        Row: {
          categoria: string | null
          conta_id: number | null
          data_baixa: string
          descricao: string | null
          forma_pagamento: number | null
          invoice_id: number | null
          origem: string
          pagamento_id: number
          payload_raw: NonNullable<Json>
          synced_at: string
          tipo_conta: number | null
          valor: number
        }
        ComputedFields: never
        Insert: {
          categoria?: string | null
          conta_id?: number | null
          data_baixa: string
          descricao?: string | null
          forma_pagamento?: number | null
          invoice_id?: number | null
          origem?: string
          pagamento_id: number
          payload_raw: NonNullable<Json>
          synced_at?: string
          tipo_conta?: number | null
          valor: number
        }
        Update: {
          categoria?: string | null
          conta_id?: number | null
          data_baixa?: string
          descricao?: string | null
          forma_pagamento?: number | null
          invoice_id?: number | null
          origem?: string
          pagamento_id?: number
          payload_raw?: NonNullable<Json>
          synced_at?: string
          tipo_conta?: number | null
          valor?: number
        }
        Relationships: []
      }
      geo_bairros: {
        Row: {
          bairro: string
          cidade: string
          created_at: string
          estado: string
          geocoded_at: string
          id: string
          latitude: number | null
          longitude: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bairro: string
          cidade: string
          created_at?: string
          estado?: string
          geocoded_at?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          updated_at?: string
        }
        Update: {
          bairro?: string
          cidade?: string
          created_at?: string
          estado?: string
          geocoded_at?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      ia_conversas: {
        Row: {
          criado_em: string
          duracao_ms: number | null
          ferramentas_usadas: NonNullable<Json>
          id: string
          pergunta: string
          resposta: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          duracao_ms?: number | null
          ferramentas_usadas?: NonNullable<Json>
          id?: string
          pergunta: string
          resposta?: string | null
          user_id: string
        }
        Update: {
          criado_em?: string
          duracao_ms?: number | null
          ferramentas_usadas?: NonNullable<Json>
          id?: string
          pergunta?: string
          resposta?: string | null
          user_id?: string
        }
        Relationships: []
      }
      lab_agendamento_enriquecido: {
        Row: {
          agendamento_id: number
          atualizado_em: string | null
          canal_id: number | null
          categoria_receita: string
          convenio_id: number | null
          especialidade_id: number | null
          grupo_procedimento_id: number | null
          plano_id: number
          primeiro_agendamento: boolean | null
          procedimento_id: number | null
          profissional_id: number | null
          retorno: boolean | null
          sem_dados_agendamento: boolean | null
          status_id: number | null
          telemedicina: boolean | null
          unidade_id: number | null
        }
        ComputedFields: never
        Insert: {
          agendamento_id: number
          atualizado_em?: string | null
          canal_id?: number | null
          categoria_receita: string
          convenio_id?: number | null
          especialidade_id?: number | null
          grupo_procedimento_id?: number | null
          plano_id: number
          primeiro_agendamento?: boolean | null
          procedimento_id?: number | null
          profissional_id?: number | null
          retorno?: boolean | null
          sem_dados_agendamento?: boolean | null
          status_id?: number | null
          telemedicina?: boolean | null
          unidade_id?: number | null
        }
        Update: {
          agendamento_id?: number
          atualizado_em?: string | null
          canal_id?: number | null
          categoria_receita?: string
          convenio_id?: number | null
          especialidade_id?: number | null
          grupo_procedimento_id?: number | null
          plano_id?: number
          primeiro_agendamento?: boolean | null
          procedimento_id?: number | null
          profissional_id?: number | null
          retorno?: boolean | null
          sem_dados_agendamento?: boolean | null
          status_id?: number | null
          telemedicina?: boolean | null
          unidade_id?: number | null
        }
        Relationships: []
      }
      lab_backfill_jobs: {
        Row: {
          batch_id: string
          created_at: string
          data_fim: string
          data_inicio: string
          erro: string | null
          etapa: string
          id: string
          processado_em: string | null
          registros: number
          status: string
          tentativas: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          created_at?: string
          data_fim: string
          data_inicio: string
          erro?: string | null
          etapa?: string
          id?: string
          processado_em?: string | null
          registros?: number
          status?: string
          tentativas?: number
          updated_at?: string
        }
        Update: {
          batch_id?: string
          created_at?: string
          data_fim?: string
          data_inicio?: string
          erro?: string | null
          etapa?: string
          id?: string
          processado_em?: string | null
          registros?: number
          status?: string
          tentativas?: number
          updated_at?: string
        }
        Relationships: []
      }
      lab_convenios: {
        Row: {
          atualizado_em: string | null
          cnpj: string | null
          convenio_id: number
          nome: string
          registro_ans: string | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string | null
          cnpj?: string | null
          convenio_id: number
          nome: string
          registro_ans?: string | null
        }
        Update: {
          atualizado_em?: string | null
          cnpj?: string | null
          convenio_id?: number
          nome?: string
          registro_ans?: string | null
        }
        Relationships: []
      }
      lab_cron_token: {
        Row: {
          created_at: string
          id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          token?: string
        }
        Update: {
          created_at?: string
          id?: string
          token?: string
        }
        Relationships: []
      }
      lab_dim_agendamento: {
        Row: {
          agendamento_id: number
          canal_id: number | null
          convenio_id: number | null
          criado_em: string | null
          data: string | null
          especialidade_id: number | null
          paciente_id: number | null
          plano_id: number | null
          profissional_id: number | null
          status_id: number | null
          unidade_id: number | null
        }
        ComputedFields: never
        Insert: {
          agendamento_id: number
          canal_id?: number | null
          convenio_id?: number | null
          criado_em?: string | null
          data?: string | null
          especialidade_id?: number | null
          paciente_id?: number | null
          plano_id?: number | null
          profissional_id?: number | null
          status_id?: number | null
          unidade_id?: number | null
        }
        Update: {
          agendamento_id?: number
          canal_id?: number | null
          convenio_id?: number | null
          criado_em?: string | null
          data?: string | null
          especialidade_id?: number | null
          paciente_id?: number | null
          plano_id?: number | null
          profissional_id?: number | null
          status_id?: number | null
          unidade_id?: number | null
        }
        Relationships: []
      }
      lab_dim_categoria: {
        Row: {
          id: number
          nome: string | null
        }
        ComputedFields: never
        Insert: {
          id: number
          nome?: string | null
        }
        Update: {
          id?: number
          nome?: string | null
        }
        Relationships: []
      }
      lab_dim_centro_custo: {
        Row: {
          id: number
          nome: string | null
        }
        ComputedFields: never
        Insert: {
          id: number
          nome?: string | null
        }
        Update: {
          id?: number
          nome?: string | null
        }
        Relationships: []
      }
      lab_dim_procedimento: {
        Row: {
          criado_em: string | null
          grupo_id: number | null
          grupo_nome: string | null
          nome: string | null
          procedimento_id: number
          tipo: string | null
        }
        ComputedFields: never
        Insert: {
          criado_em?: string | null
          grupo_id?: number | null
          grupo_nome?: string | null
          nome?: string | null
          procedimento_id: number
          tipo?: string | null
        }
        Update: {
          criado_em?: string | null
          grupo_id?: number | null
          grupo_nome?: string | null
          nome?: string | null
          procedimento_id?: number
          tipo?: string | null
        }
        Relationships: []
      }
      lab_faturamento_legado: {
        Row: {
          acrescimo: number | null
          agendamento_id: number | null
          atendimento_id: number | null
          categoria_id: number | null
          centro_custo_id: number | null
          codigo_procedimento: string | null
          convenio_id: number | null
          convenio_nome: string | null
          data_atendimento: string | null
          data_competencia: string | null
          data_vencimento: string | null
          desconto: number | null
          documento_id: number
          especialidade_id: number | null
          glosado: number | null
          grupo_id: number | null
          grupo_nome: string | null
          guia_status: string | null
          id: string
          is_cancelado: boolean | null
          item_id: number | null
          local_nome: string | null
          lote_id: number | null
          motivo_glosa: string | null
          origem: string
          paciente_id: number | null
          paciente_nome: string | null
          payload_raw: Json | null
          plano_id: number | null
          procedimento_id: number | null
          procedimento_nome: string | null
          profissional_id: number | null
          prontuario: string | null
          synced_at: string | null
          tabela_id: number | null
          tipo_transacao: string | null
          unidade_id: number | null
          unidade_nome: string | null
          valor_bruto: number | null
          valor_faturado: number | null
        }
        ComputedFields: never
        Insert: {
          acrescimo?: number | null
          agendamento_id?: number | null
          atendimento_id?: number | null
          categoria_id?: number | null
          centro_custo_id?: number | null
          codigo_procedimento?: string | null
          convenio_id?: number | null
          convenio_nome?: string | null
          data_atendimento?: string | null
          data_competencia?: string | null
          data_vencimento?: string | null
          desconto?: number | null
          documento_id: number
          especialidade_id?: number | null
          glosado?: number | null
          grupo_id?: number | null
          grupo_nome?: string | null
          guia_status?: string | null
          id?: string
          is_cancelado?: boolean | null
          item_id?: number | null
          local_nome?: string | null
          lote_id?: number | null
          motivo_glosa?: string | null
          origem: string
          paciente_id?: number | null
          paciente_nome?: string | null
          payload_raw?: Json | null
          plano_id?: number | null
          procedimento_id?: number | null
          procedimento_nome?: string | null
          profissional_id?: number | null
          prontuario?: string | null
          synced_at?: string | null
          tabela_id?: number | null
          tipo_transacao?: string | null
          unidade_id?: number | null
          unidade_nome?: string | null
          valor_bruto?: number | null
          valor_faturado?: number | null
        }
        Update: {
          acrescimo?: number | null
          agendamento_id?: number | null
          atendimento_id?: number | null
          categoria_id?: number | null
          centro_custo_id?: number | null
          codigo_procedimento?: string | null
          convenio_id?: number | null
          convenio_nome?: string | null
          data_atendimento?: string | null
          data_competencia?: string | null
          data_vencimento?: string | null
          desconto?: number | null
          documento_id?: number
          especialidade_id?: number | null
          glosado?: number | null
          grupo_id?: number | null
          grupo_nome?: string | null
          guia_status?: string | null
          id?: string
          is_cancelado?: boolean | null
          item_id?: number | null
          local_nome?: string | null
          lote_id?: number | null
          motivo_glosa?: string | null
          origem?: string
          paciente_id?: number | null
          paciente_nome?: string | null
          payload_raw?: Json | null
          plano_id?: number | null
          procedimento_id?: number | null
          procedimento_nome?: string | null
          profissional_id?: number | null
          prontuario?: string | null
          synced_at?: string | null
          tabela_id?: number | null
          tipo_transacao?: string | null
          unidade_id?: number | null
          unidade_nome?: string | null
          valor_bruto?: number | null
          valor_faturado?: number | null
        }
        Relationships: []
      }
      lab_geo_cidades: {
        Row: {
          atualizado_em: string
          chave: string
          cidade: string
          estado: string
          latitude: number | null
          longitude: number | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          chave: string
          cidade: string
          estado: string
          latitude?: number | null
          longitude?: number | null
        }
        Update: {
          atualizado_em?: string
          chave?: string
          cidade?: string
          estado?: string
          latitude?: number | null
          longitude?: number | null
        }
        Relationships: []
      }
      lab_grupo_catalogo_cache: {
        Row: {
          chave: string
          grupo_nome: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          grupo_nome: string
          tipo: string
        }
        Update: {
          chave?: string
          grupo_nome?: string
          tipo?: string
        }
        Relationships: []
      }
      lab_invoice_header: {
        Row: {
          criado_em: string | null
          data: string | null
          invoice_id: number
          paciente_id: number | null
          unidade_id: number | null
          valor_total: number | null
        }
        ComputedFields: never
        Insert: {
          criado_em?: string | null
          data?: string | null
          invoice_id: number
          paciente_id?: number | null
          unidade_id?: number | null
          valor_total?: number | null
        }
        Update: {
          criado_em?: string | null
          data?: string | null
          invoice_id?: number
          paciente_id?: number | null
          unidade_id?: number | null
          valor_total?: number | null
        }
        Relationships: []
      }
      lab_paciente_geo_fila: {
        Row: {
          atualizado_em: string
          erro: string | null
          paciente_id: number
          status: string
          tentativas: number
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          erro?: string | null
          paciente_id: number
          status?: string
          tentativas?: number
        }
        Update: {
          atualizado_em?: string
          erro?: string | null
          paciente_id?: number
          status?: string
          tentativas?: number
        }
        Relationships: []
      }
      lab_paciente_sync_estado: {
        Row: {
          erro: string | null
          paciente_id: number
          tentado_em: string
        }
        ComputedFields: never
        Insert: {
          erro?: string | null
          paciente_id: number
          tentado_em?: string
        }
        Update: {
          erro?: string | null
          paciente_id?: number
          tentado_em?: string
        }
        Relationships: []
      }
      lab_paciente_sync_fila: {
        Row: {
          paciente_id: number
        }
        ComputedFields: never
        Insert: {
          paciente_id: number
        }
        Update: {
          paciente_id?: number
        }
        Relationships: []
      }
      lab_producao_feegow: {
        Row: {
          agendamento_id: number
          convenio_id: number | null
          convenio_nome: string | null
          created_at: string | null
          data_execucao: string | null
          feegow_id: number | null
          forma_pagamento: string | null
          grupo_exibicao: string | null
          grupo_fonte: string | null
          grupo_id: number | null
          grupo_nome: string | null
          hora_inicio: string | null
          id: string
          id_transacao: string
          n_guia_prestador: string
          paciente_id: number | null
          paciente_nome: string | null
          payload_raw: Json | null
          procedimento_id: number
          procedimento_nome: string | null
          profissional_id: number | null
          profissional_nome: string | null
          prontuario: string | null
          situacao: string | null
          situacao_conta: string | null
          tipo_guia: string | null
          tipo_procedimento: string | null
          unidade_id: number | null
          valor: number | null
          valor_pago: number | null
        }
        ComputedFields: never
        Insert: {
          agendamento_id?: number
          convenio_id?: number | null
          convenio_nome?: string | null
          created_at?: string | null
          data_execucao?: string | null
          feegow_id?: number | null
          forma_pagamento?: string | null
          grupo_exibicao?: never
          grupo_fonte?: string | null
          grupo_id?: number | null
          grupo_nome?: string | null
          hora_inicio?: string | null
          id?: string
          id_transacao?: string
          n_guia_prestador?: string
          paciente_id?: number | null
          paciente_nome?: string | null
          payload_raw?: Json | null
          procedimento_id?: number
          procedimento_nome?: string | null
          profissional_id?: number | null
          profissional_nome?: string | null
          prontuario?: string | null
          situacao?: string | null
          situacao_conta?: string | null
          tipo_guia?: string | null
          tipo_procedimento?: string | null
          unidade_id?: number | null
          valor?: number | null
          valor_pago?: number | null
        }
        Update: {
          agendamento_id?: number
          convenio_id?: number | null
          convenio_nome?: string | null
          created_at?: string | null
          data_execucao?: string | null
          feegow_id?: number | null
          forma_pagamento?: string | null
          grupo_exibicao?: never
          grupo_fonte?: string | null
          grupo_id?: number | null
          grupo_nome?: string | null
          hora_inicio?: string | null
          id?: string
          id_transacao?: string
          n_guia_prestador?: string
          paciente_id?: number | null
          paciente_nome?: string | null
          payload_raw?: Json | null
          procedimento_id?: number
          procedimento_nome?: string | null
          profissional_id?: number | null
          profissional_nome?: string | null
          prontuario?: string | null
          situacao?: string | null
          situacao_conta?: string | null
          tipo_guia?: string | null
          tipo_procedimento?: string | null
          unidade_id?: number | null
          valor?: number | null
          valor_pago?: number | null
        }
        Relationships: []
      }
      lab_recebimento: {
        Row: {
          bandeira_id: number | null
          conta_destino_id: number | null
          data_pagamento: string | null
          documento_id: number
          forma_pagamento: number | null
          id: string
          origem: string
          pagamento_id: number | null
          parcelas: number | null
          payload_raw: Json | null
          synced_at: string | null
          valor_recebido: number | null
        }
        ComputedFields: never
        Insert: {
          bandeira_id?: number | null
          conta_destino_id?: number | null
          data_pagamento?: string | null
          documento_id: number
          forma_pagamento?: number | null
          id?: string
          origem: string
          pagamento_id?: number | null
          parcelas?: number | null
          payload_raw?: Json | null
          synced_at?: string | null
          valor_recebido?: number | null
        }
        Update: {
          bandeira_id?: number | null
          conta_destino_id?: number | null
          data_pagamento?: string | null
          documento_id?: number
          forma_pagamento?: number | null
          id?: string
          origem?: string
          pagamento_id?: number | null
          parcelas?: number | null
          payload_raw?: Json | null
          synced_at?: string | null
          valor_recebido?: number | null
        }
        Relationships: []
      }
      lab_repasse_feegow: {
        Row: {
          convenio_id: number | null
          convenio_nome: string | null
          created_at: string
          data_repasse: string | null
          especialidade_id: number | null
          forma_pagamento: string | null
          grupo_id: number | null
          id: string
          id_transacao: string
          item_id: string
          paciente_id: number | null
          paciente_nome: string | null
          payload_raw: Json | null
          percentual: number | null
          procedimento_id: number
          procedimento_nome: string | null
          profissional_id: number
          profissional_nome: string | null
          quantidade: number | null
          regra_repasse: string | null
          situacao_repasse: string | null
          tipo_lancamento: string | null
          unidade_id: number | null
          unidade_nome: string | null
          updated_at: string
          valor: number
          valor_liquido: number
          valor_repassado: number
        }
        ComputedFields: never
        Insert: {
          convenio_id?: number | null
          convenio_nome?: string | null
          created_at?: string
          data_repasse?: string | null
          especialidade_id?: number | null
          forma_pagamento?: string | null
          grupo_id?: number | null
          id?: string
          id_transacao?: string
          item_id?: string
          paciente_id?: number | null
          paciente_nome?: string | null
          payload_raw?: Json | null
          percentual?: number | null
          procedimento_id?: number
          procedimento_nome?: string | null
          profissional_id?: number
          profissional_nome?: string | null
          quantidade?: number | null
          regra_repasse?: string | null
          situacao_repasse?: string | null
          tipo_lancamento?: string | null
          unidade_id?: number | null
          unidade_nome?: string | null
          updated_at?: string
          valor?: number
          valor_liquido?: number
          valor_repassado?: number
        }
        Update: {
          convenio_id?: number | null
          convenio_nome?: string | null
          created_at?: string
          data_repasse?: string | null
          especialidade_id?: number | null
          forma_pagamento?: string | null
          grupo_id?: number | null
          id?: string
          id_transacao?: string
          item_id?: string
          paciente_id?: number | null
          paciente_nome?: string | null
          payload_raw?: Json | null
          percentual?: number | null
          procedimento_id?: number
          procedimento_nome?: string | null
          profissional_id?: number
          profissional_nome?: string | null
          quantidade?: number | null
          regra_repasse?: string | null
          situacao_repasse?: string | null
          tipo_lancamento?: string | null
          unidade_id?: number | null
          unidade_nome?: string | null
          updated_at?: string
          valor?: number
          valor_liquido?: number
          valor_repassado?: number
        }
        Relationships: []
      }
      lab_sync_lock: {
        Row: {
          consecutive_failures: number
          created_at: string
          id: string
          last_error: string | null
          last_result: Json | null
          last_run_at: string | null
          last_success_at: string | null
          lease_until: string | null
          pause_reason: string | null
          paused: boolean
          paused_until: string | null
          running: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          consecutive_failures?: number
          created_at?: string
          id: string
          last_error?: string | null
          last_result?: Json | null
          last_run_at?: string | null
          last_success_at?: string | null
          lease_until?: string | null
          pause_reason?: string | null
          paused?: boolean
          paused_until?: string | null
          running?: boolean
          updated_at?: string
        }
        Update: {
          consecutive_failures?: number
          created_at?: string
          id?: string
          last_error?: string | null
          last_result?: Json | null
          last_run_at?: string | null
          last_success_at?: string | null
          lease_until?: string | null
          pause_reason?: string | null
          paused?: boolean
          paused_until?: string | null
          running?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      lab_sync_log: {
        Row: {
          amostra_raw: Json | null
          api_success: boolean | null
          endpoint: string | null
          erro: string | null
          executado_em: string | null
          http_status: number | null
          id: string
          parametros: Json | null
          registros: number | null
        }
        ComputedFields: never
        Insert: {
          amostra_raw?: Json | null
          api_success?: boolean | null
          endpoint?: string | null
          erro?: string | null
          executado_em?: string | null
          http_status?: number | null
          id?: string
          parametros?: Json | null
          registros?: number | null
        }
        Update: {
          amostra_raw?: Json | null
          api_success?: boolean | null
          endpoint?: string | null
          erro?: string | null
          executado_em?: string | null
          http_status?: number | null
          id?: string
          parametros?: Json | null
          registros?: number | null
        }
        Relationships: []
      }
      lab_tabela_precos_convenio: {
        Row: {
          atualizado_em: string | null
          codigo_tuss: string | null
          convenio_id: number
          fonte: string | null
          id: number
          procedimento_id: number
          valor: number
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string | null
          codigo_tuss?: string | null
          convenio_id: number
          fonte?: string | null
          id?: number
          procedimento_id: number
          valor: number
        }
        Update: {
          atualizado_em?: string | null
          codigo_tuss?: string | null
          convenio_id?: number
          fonte?: string | null
          id?: number
          procedimento_id?: number
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "lab_tabela_precos_convenio_convenio_id_fkey"
            columns: ["convenio_id"]
            isOneToOne: false
            referencedRelation: "lab_convenios"
            referencedColumns: ["convenio_id"]
          },
          {
            foreignKeyName: "lab_tabela_precos_convenio_procedimento_id_fkey"
            columns: ["procedimento_id"]
            isOneToOne: false
            referencedRelation: "procedimentos"
            referencedColumns: ["procedimento_id"]
          },
        ]
      }
      pacientes: {
        Row: {
          ano_nascimento: number | null
          bairro: string | null
          cadastro_raw: Json | null
          cadastro_sincronizado_em: string | null
          celular: string | null
          cep: string | null
          cidade: string | null
          contato_sincronizado_em: string | null
          convenio_id: number | null
          created_at: string
          estado: string | null
          latitude: number | null
          longitude: number | null
          metricas: NonNullable<Json>
          nascimento: string | null
          nome: string | null
          origem_id: number | null
          paciente_id: number
          prontuario: string | null
          sexo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ano_nascimento?: number | null
          bairro?: string | null
          cadastro_raw?: Json | null
          cadastro_sincronizado_em?: string | null
          celular?: string | null
          cep?: string | null
          cidade?: string | null
          contato_sincronizado_em?: string | null
          convenio_id?: number | null
          created_at?: string
          estado?: string | null
          latitude?: number | null
          longitude?: number | null
          metricas?: NonNullable<Json>
          nascimento?: string | null
          nome?: string | null
          origem_id?: number | null
          paciente_id: number
          prontuario?: string | null
          sexo?: string | null
          updated_at?: string
        }
        Update: {
          ano_nascimento?: number | null
          bairro?: string | null
          cadastro_raw?: Json | null
          cadastro_sincronizado_em?: string | null
          celular?: string | null
          cep?: string | null
          cidade?: string | null
          contato_sincronizado_em?: string | null
          convenio_id?: number | null
          created_at?: string
          estado?: string | null
          latitude?: number | null
          longitude?: number | null
          metricas?: NonNullable<Json>
          nascimento?: string | null
          nome?: string | null
          origem_id?: number | null
          paciente_id?: number
          prontuario?: string | null
          sexo?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      procedimentos: {
        Row: {
          created_at: string
          grupo: string | null
          nome: string
          procedimento_id: number
          tipo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          grupo?: string | null
          nome: string
          procedimento_id: number
          tipo?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          grupo?: string | null
          nome?: string
          procedimento_id?: number
          tipo?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      profissionais: {
        Row: {
          ativo: boolean
          created_at: string
          especialidades: NonNullable<Json>
          nome: string
          profissional_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          especialidades?: NonNullable<Json>
          nome: string
          profissional_id: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          especialidades?: NonNullable<Json>
          nome?: string
          profissional_id?: number
          updated_at?: string
        }
        Relationships: []
      }
      status_agendamento: {
        Row: {
          categoria: string
          created_at: string
          descricao: string
          status_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categoria?: string
          created_at?: string
          descricao: string
          status_id: number
          updated_at?: string
        }
        Update: {
          categoria?: string
          created_at?: string
          descricao?: string
          status_id?: number
          updated_at?: string
        }
        Relationships: []
      }
      sync_logs: {
        Row: {
          endpoint: string
          erro: string | null
          finalizado_em: string | null
          id: number
          iniciado_em: string
          registros: number
          sucesso: boolean
        }
        ComputedFields: never
        Insert: {
          endpoint: string
          erro?: string | null
          finalizado_em?: string | null
          id?: number
          iniciado_em?: string
          registros?: number
          sucesso?: boolean
        }
        Update: {
          endpoint?: string
          erro?: string | null
          finalizado_em?: string | null
          id?: number
          iniciado_em?: string
          registros?: number
          sucesso?: boolean
        }
        Relationships: []
      }
      unidades: {
        Row: {
          bairro: string | null
          cep: string | null
          cidade: string | null
          created_at: string
          estado: string | null
          latitude: number | null
          longitude: number | null
          nome_fantasia: string
          unidade_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          created_at?: string
          estado?: string | null
          latitude?: number | null
          longitude?: number | null
          nome_fantasia: string
          unidade_id: number
          updated_at?: string
        }
        Update: {
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          created_at?: string
          estado?: string | null
          latitude?: number | null
          longitude?: number | null
          nome_fantasia?: string
          unidade_id?: number
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      heatmap_agenda: {
        Row: {
          dia_semana: number | null
          especialidade_id: number | null
          faixa_horaria: number | null
          no_shows: number | null
          receita: number | null
          total: number | null
          unidade_id: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      kpis_mensais: {
        Row: {
          mes: string | null
          no_shows: number | null
          pacientes_novos: number | null
          realizados: number | null
          receita_prevista: number | null
          receita_realizada: number | null
          taxa_no_show: number | null
          ticket_medio: number | null
          total_agendamentos: number | null
          unidade_id: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      lab_sync_status: {
        Row: {
          atrasada: boolean | null
          etapa: string | null
          nome: string | null
          registros_ultimo_sucesso: number | null
          ultima_tentativa: string | null
          ultimo_sucesso: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      lab_vw_catalogo_grupos: {
        Row: {
          grupo_nome: string | null
          procedimento_id: number | null
          procedimento_nome: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      lab_vw_faturado_x_recebido: {
        Row: {
          grupo_nome: string | null
          mes: string | null
          origem: string | null
          saldo_a_receber: number | null
          total_faturado: number | null
          total_recebido: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      lab_vw_grupo_por_id: {
        Row: {
          grupo_nome: string | null
          procedimento_id: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      lab_vw_grupo_por_nome: {
        Row: {
          grupo_nome: string | null
          procedimento_chave: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      lab_vw_pacientes_pendentes: {
        Row: {
          paciente_id: number | null
          sem_cadastro: boolean | null
        }
        ComputedFields: never
        Relationships: []
      }
      lab_vw_sync_etapas: {
        Row: {
          atrasada: boolean | null
          etapa: string | null
          nome: string | null
          registros_ultimo_sucesso: number | null
          ultima_tentativa: string | null
          ultimo_sucesso: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      pacientes_por_regiao: {
        Row: {
          bairro: string | null
          cidade: string | null
          especialidade_id: number | null
          pacientes: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_analytics_abc_procedimentos: {
        Row: {
          classe: string | null
          pct_acumulado: number | null
          procedimento: string | null
          procedimento_id: number | null
          receita: number | null
          volume: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_analytics_lead_time: {
        Row: {
          data: string | null
          especialidade: string | null
          especialidade_id: number | null
          lead_days: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_analytics_ocupacao_prof: {
        Row: {
          agendamentos: number | null
          data: string | null
          minutos_ocupados: number | null
          profissional: string | null
          profissional_id: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_analytics_receita_mensal: {
        Row: {
          despesa: number | null
          mes: string | null
          receita: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_analytics_ticket_medio_esp: {
        Row: {
          especialidade: string | null
          especialidade_id: number | null
          receita: number | null
          ticket_medio: number | null
          volume: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_contas_receber: {
        Row: {
          categoria: string | null
          convenio_id: number | null
          convenio_nome: string | null
          data_execucao: string | null
          data_pagamento: string | null
          data_vencimento: string | null
          descricao_item: string | null
          id: number | null
          is_convenio: boolean | null
          status: string | null
          valor: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_demanda_especialidade_por_regiao: {
        Row: {
          atendimentos: number | null
          bairro: string | null
          cidade: string | null
          demanda: number | null
          especialidade: string | null
          estado: string | null
          no_shows: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_dre_categorias: {
        Row: {
          categoria_origem: string | null
          grupo_dre: string | null
          qtd: number | null
          tipo: string | null
          total: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_dre_itens_tela: {
        Row: {
          ajustar_operacional: boolean | null
          categoria_id: number | null
          categoria_nome: string | null
          data_competencia: string | null
          data_pagamento: string | null
          descricao: string | null
          grupo_chave: string | null
          grupo_linha: string | null
          invoice_id: number | null
          item_id: number | null
          ordem_dre: number | null
          pessoa_conta_id: number | null
          pessoa_documento: string | null
          pessoa_nome: string | null
          pessoa_tipo: string | null
          pessoa_tipo_conta: number | null
          posicao: string | null
          procedimento_grupo: string | null
          receita_procedimento: boolean | null
          secao: string | null
          tipo_transacao: string | null
          unidade_id: number | null
          valor_item: number | null
          valor_linha: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_dre_mensal: {
        Row: {
          grupo_dre: string | null
          mes: string | null
          tipo: string | null
          valor: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_dre_mensal_caixa: {
        Row: {
          grupo_dre: string | null
          mes: string | null
          tipo: string | null
          valor: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_faturamento_categorizado: {
        Row: {
          acrescimo: number | null
          agendamento_id: number | null
          atendimento_id: number | null
          categoria_id: number | null
          categoria_receita: string | null
          centro_custo_id: number | null
          codigo_procedimento: string | null
          convenio_id: number | null
          convenio_nome: string | null
          data_atendimento: string | null
          data_competencia: string | null
          data_vencimento: string | null
          desconto: number | null
          documento_id: number | null
          e_convenio_id: number | null
          e_especialidade_id: number | null
          e_grupo_procedimento_id: number | null
          e_profissional_id: number | null
          e_unidade_id: number | null
          especialidade_id: number | null
          glosado: number | null
          grupo_id: number | null
          grupo_nome: string | null
          guia_status: string | null
          id: string | null
          is_cancelado: boolean | null
          item_id: number | null
          local_nome: string | null
          lote_id: number | null
          motivo_glosa: string | null
          nome_convenio: string | null
          origem: string | null
          paciente_id: number | null
          paciente_nome: string | null
          payload_raw: Json | null
          plano_id: number | null
          procedimento_id: number | null
          procedimento_nome: string | null
          profissional_id: number | null
          prontuario: string | null
          sem_dados_agendamento: boolean | null
          synced_at: string | null
          tabela_id: number | null
          tipo_transacao: string | null
          unidade_id: number | null
          unidade_nome: string | null
          valor_bruto: number | null
          valor_faturado: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_fin_conta_pares: {
        Row: {
          conta_id: number | null
          tipo_conta: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_heatmap_agenda: {
        Row: {
          dia_semana: number | null
          especialidade_id: number | null
          faixa_horaria: number | null
          no_shows: number | null
          receita: number | null
          total: number | null
          unidade_id: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_heatmap_pacientes: {
        Row: {
          bairros: string[] | null
          cidade: string | null
          densidade: number | null
          latitude: number | null
          longitude: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_kpis_mensais: {
        Row: {
          mes: string | null
          no_shows: number | null
          pacientes_novos: number | null
          realizados: number | null
          receita_prevista: number | null
          receita_realizada: number | null
          taxa_no_show: number | null
          ticket_medio: number | null
          total_agendamentos: number | null
          unidade_id: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_lab_producao_classificada: {
        Row: {
          agendamento_id: number | null
          convenio_id: number | null
          convenio_nome: string | null
          created_at: string | null
          data_execucao: string | null
          feegow_id: number | null
          forma_pagamento: string | null
          grupo_fonte: string | null
          grupo_id: number | null
          grupo_nome: string | null
          grupo_nome_original: string | null
          hora_inicio: string | null
          id: string | null
          id_transacao: string | null
          n_guia_prestador: string | null
          paciente_id: number | null
          paciente_nome: string | null
          procedimento_id: number | null
          procedimento_nome: string | null
          profissional_id: number | null
          profissional_nome: string | null
          prontuario: string | null
          situacao: string | null
          situacao_conta: string | null
          tipo_guia: string | null
          tipo_procedimento: string | null
          unidade_id: number | null
          valor: number | null
          valor_pago: number | null
        }
        ComputedFields: never
        Insert: {
          agendamento_id?: number | null
          convenio_id?: number | null
          convenio_nome?: string | null
          created_at?: string | null
          data_execucao?: string | null
          feegow_id?: number | null
          forma_pagamento?: string | null
          grupo_fonte?: string | null
          grupo_id?: number | null
          grupo_nome?: never
          grupo_nome_original?: string | null
          hora_inicio?: string | null
          id?: string | null
          id_transacao?: string | null
          n_guia_prestador?: string | null
          paciente_id?: number | null
          paciente_nome?: string | null
          procedimento_id?: number | null
          procedimento_nome?: string | null
          profissional_id?: number | null
          profissional_nome?: string | null
          prontuario?: string | null
          situacao?: string | null
          situacao_conta?: string | null
          tipo_guia?: string | null
          tipo_procedimento?: string | null
          unidade_id?: number | null
          valor?: number | null
          valor_pago?: number | null
        }
        Update: {
          agendamento_id?: number | null
          convenio_id?: number | null
          convenio_nome?: string | null
          created_at?: string | null
          data_execucao?: string | null
          feegow_id?: number | null
          forma_pagamento?: string | null
          grupo_fonte?: string | null
          grupo_id?: number | null
          grupo_nome?: never
          grupo_nome_original?: string | null
          hora_inicio?: string | null
          id?: string | null
          id_transacao?: string | null
          n_guia_prestador?: string | null
          paciente_id?: number | null
          paciente_nome?: string | null
          procedimento_id?: number | null
          procedimento_nome?: string | null
          profissional_id?: number | null
          profissional_nome?: string | null
          prontuario?: string | null
          situacao?: string | null
          situacao_conta?: string | null
          tipo_guia?: string | null
          tipo_procedimento?: string | null
          unidade_id?: number | null
          valor?: number | null
          valor_pago?: number | null
        }
        Relationships: []
      }
      vw_pacientes_por_regiao: {
        Row: {
          bairro: string | null
          cidade: string | null
          especialidade_id: number | null
          pacientes: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_plano_contas_dre: {
        Row: {
          categoria_id: number | null
          categoria_nome: string | null
          grupo_dre_nome: string | null
          grupo_dre_posicao: string | null
          ordem_dre: number | null
          posicao: string | null
          tipo: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_producao_duplicados: {
        Row: {
          agendamento_id: number | null
          data_execucao: string | null
          id: string | null
          id_transacao: string | null
          motivo: string | null
          procedimento_id: number | null
          valor: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_producao_sem_grupo: {
        Row: {
          procedimento_id: number | null
          procedimento_nome: string | null
          qtd: number | null
          valor: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_producao_sem_grupo_mensal: {
        Row: {
          mes: string | null
          qtd: number | null
          valor: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      vw_saude_sync: {
        Row: {
          agendamentos: number | null
          alerta: boolean | null
          atendidos: number | null
          dia: string | null
          media_dia_semana: number | null
          producao_qtd: number | null
          producao_valor: number | null
          receita_itens: number | null
          repasse_valor: number | null
          repasses: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      dre_classificar: { Args: { cat: string }; Returns: string }
      dre_feegow_normalizar_nome: { Args: { s: string }; Returns: string }
      dre_normalizar: { Args: { s: string }; Returns: string }
      dre_tipo_grupo: { Args: { g: string }; Returns: string }
      feegow_detectar_buracos: { Args: { p_dias?: number }; Returns: number }
      fin_pessoa_identifier: { Args: { v: string }; Returns: number }
      fin_pessoas_pendentes: {
        Args: { p_limite?: number }
        Returns: {
          conta_id: number
          paciente_nome: string
          tipo_conta: number
        }[]
      }
      fin_pessoas_pendentes_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      fin_repasse_medico: {
        Args: { p_from: string; p_to: string }
        Returns: {
          apurado: number
          especialidade: string
          nome: string
          pago: number
          pendente: number
          profissional_id: number
          qtd_atend: number
          receita: number
        }[]
      }
      financeiro_dre_periodo: {
        Args: { p_fim: string; p_inicio: string }
        Returns: {
          grupo_dre: string
          mes: string
          tipo: string
          valor: number
        }[]
      }
      fn_dre: {
        Args: { ano: number; regime?: string }
        Returns: {
          linha: string
          mes: number
          nivel: number
          ordem: number
          valor: number
        }[]
      }
      fn_dre_feegow: {
        Args: { p_ano: number; p_regime?: string }
        Returns: {
          linha: string
          mes: number
          ordem: number
          tipo: string
          valor: number
        }[]
      }
      fn_dre_tela: {
        Args: { p_ano: number; p_regime?: string; p_unidade?: number }
        Returns: {
          ajustes: number
          categoria_id: number
          categoria_nome: string
          despesas: number
          grupo_chave: string
          grupo_linha: string
          mes: number
          ordem_dre: number
          posicao: string
          procedimento_grupo: string
          qtd: number
          receita_procedimento: boolean
          receitas: number
          secao: string
          valor: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      ia_agenda: {
        Args: { p_agrupar?: string; p_fim: string; p_inicio: string }
        Returns: {
          cancelados: number
          chave: string
          faltas: number
          qtd: number
          realizados: number
          taxa_no_show: number
        }[]
      }
      ia_buscar_pessoa: {
        Args: { p_texto: string }
        Returns: {
          documento: string
          id: number
          nome: string
          tipo: string
        }[]
      }
      ia_dre: {
        Args: { p_ano: number; p_regime?: string }
        Returns: {
          despesas: number
          grupo: string
          margem_pct: number
          mes: number
          receitas: number
          resultado: number
          resultado_operacional: number
          secao: string
          valor: number
        }[]
      }
      ia_financeiro: {
        Args: {
          p_agrupar?: string
          p_categoria?: string
          p_fim: string
          p_grupo?: string
          p_inicio: string
          p_pessoa?: string
          p_regime?: string
          p_tipo?: string
        }
        Returns: {
          chave: string
          percentual: number
          qtd: number
          total: number
        }[]
      }
      ia_financeiro_itens: {
        Args: {
          p_categoria?: string
          p_fim: string
          p_grupo?: string
          p_inicio: string
          p_limite?: number
          p_pessoa?: string
          p_regime?: string
          p_tipo?: string
        }
        Returns: {
          categoria_nome: string
          data: string
          descricao: string
          grupo_linha: string
          invoice_id: number
          pessoa_nome: string
          pessoa_tipo: string
          valor_item: number
        }[]
      }
      ia_pacientes: {
        Args: { p_fim: string; p_inicio: string; p_tipo?: string }
        Returns: {
          bairro: string
          cidade: string
          nome: string
          paciente_id: number
          primeira_consulta: string
          qtd: number
          ultima_consulta: string
        }[]
      }
      ia_producao: {
        Args: {
          p_agrupar?: string
          p_convenio?: string
          p_fim: string
          p_grupo?: string
          p_inicio: string
          p_profissional?: string
        }
        Returns: {
          chave: string
          faturado: number
          nao_faturado: number
          produzido: number
          qtd: number
          recebido: number
          ticket_medio: number
        }[]
      }
      is_app_user: { Args: { _user_id: string }; Returns: boolean }
      lab_apply_cached_patient_geo: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      lab_comparativo_mensal: {
        Args: {
          p_convenio?: string
          p_from: string
          p_profissionais?: number[]
          p_to: string
          p_unidades?: number[]
        }
        Returns: {
          convenio_nome: string
          grupo_nome: string
          mes: string
          procedimento_nome: string
          profissional_nome: string
          qtd: number
          valor: number
        }[]
      }
      lab_coordinate_near: {
        Args: { city_lat: number; city_lng: number; lat: number; lng: number }
        Returns: boolean
      }
      lab_dias_com_producao: {
        Args: {
          p_from: string
          p_profissionais?: number[]
          p_to: string
          p_unidades?: number[]
        }
        Returns: {
          dia: string
        }[]
      }
      lab_enriquecer_faturamento: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      lab_grupo_exibicao: { Args: { s: string }; Returns: string }
      lab_patient_city_key: { Args: { c: string; s: string }; Returns: string }
      lab_popular_dimensoes: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      lab_producao_origem: {
        Args: { p_convenio_id?: number; p_nome: string }
        Returns: string
      }
      lab_producao_texto: { Args: { s: string }; Returns: string }
      lab_refresh_grupo_catalogo: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      normalizar_nome_medico: { Args: { s: string }; Returns: string }
      refresh_dashboard_views: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "gestor" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "gestor", "user"],
    },
  },
} as const
