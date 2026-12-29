// Generated from live Supabase project oltbkrvernfgymxtsfys on 2026-12-29.
// Includes public, private, bfstaff_recipes and bfstaff_nocodb schemas.
// Regenerate after reviewed schema changes; do not treat this file as a migration.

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
    PostgrestVersion: "14.17"
  }
  bfstaff_nocodb: {
    Tables: {
      artifacts: {
        Row: {
          body: string
          bytes: number
          path: string
          sha256: string
          snapshot_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          bytes: number
          path: string
          sha256: string
          snapshot_id: string
        }
        Update: {
          body?: string
          bytes?: number
          path?: string
          sha256?: string
          snapshot_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "artifacts_snapshot_id_fkey"
            columns: ["snapshot_id"]
            isOneToOne: false
            referencedRelation: "snapshots"
            referencedColumns: ["id"]
          },
        ]
      }
      file_refs: {
        Row: {
          fetched_url: string | null
          field_path: string[]
          original_url: string
          record_id: string
          resolution: string | null
          sha256: string
          snapshot_id: string
          table_id: string
        }
        ComputedFields: never
        Insert: {
          fetched_url?: string | null
          field_path: string[]
          original_url: string
          record_id: string
          resolution?: string | null
          sha256: string
          snapshot_id: string
          table_id: string
        }
        Update: {
          fetched_url?: string | null
          field_path?: string[]
          original_url?: string
          record_id?: string
          resolution?: string | null
          sha256?: string
          snapshot_id?: string
          table_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "file_refs_sha256_fkey"
            columns: ["sha256"]
            isOneToOne: false
            referencedRelation: "files"
            referencedColumns: ["sha256"]
          },
          {
            foreignKeyName: "file_refs_snapshot_id_table_id_record_id_fkey"
            columns: ["snapshot_id", "table_id", "record_id"]
            isOneToOne: false
            referencedRelation: "records"
            referencedColumns: ["snapshot_id", "table_id", "record_id"]
          },
        ]
      }
      files: {
        Row: {
          bucket: string
          bytes: number
          content_type: string
          sha256: string
          state: string
          storage_path: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          bucket?: string
          bytes: number
          content_type: string
          sha256: string
          state?: string
          storage_path: string
          verified_at?: string | null
        }
        Update: {
          bucket?: string
          bytes?: number
          content_type?: string
          sha256?: string
          state?: string
          storage_path?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      records: {
        Row: {
          app_id: string | null
          canonical_record: string
          raw_record: NonNullable<Json>
          record_id: string
          sha256: string
          snapshot_id: string
          source: string
          table_id: string
        }
        ComputedFields: never
        Insert: {
          app_id?: never
          canonical_record: string
          raw_record: NonNullable<Json>
          record_id: string
          sha256: string
          snapshot_id: string
          source: string
          table_id: string
        }
        Update: {
          app_id?: never
          canonical_record?: string
          raw_record?: NonNullable<Json>
          record_id?: string
          sha256?: string
          snapshot_id?: string
          source?: string
          table_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "records_snapshot_id_table_id_source_fkey"
            columns: ["snapshot_id", "table_id", "source"]
            isOneToOne: false
            referencedRelation: "sources"
            referencedColumns: ["snapshot_id", "table_id", "source"]
          },
        ]
      }
      snapshots: {
        Row: {
          base_id: string
          created_at: string
          id: string
          manifest: NonNullable<Json>
          review: NonNullable<Json>
          state: string
        }
        ComputedFields: never
        Insert: {
          base_id: string
          created_at?: string
          id: string
          manifest: NonNullable<Json>
          review: NonNullable<Json>
          state?: string
        }
        Update: {
          base_id?: string
          created_at?: string
          id?: string
          manifest?: NonNullable<Json>
          review?: NonNullable<Json>
          state?: string
        }
        Relationships: []
      }
      sources: {
        Row: {
          base_id: string
          definition: NonNullable<Json>
          expected_records: number
          snapshot_id: string
          source: string
          table_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          base_id: string
          definition: NonNullable<Json>
          expected_records: number
          snapshot_id: string
          source: string
          table_id: string
          title: string
        }
        Update: {
          base_id?: string
          definition?: NonNullable<Json>
          expected_records?: number
          snapshot_id?: string
          source?: string
          table_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "sources_snapshot_id_fkey"
            columns: ["snapshot_id"]
            isOneToOne: false
            referencedRelation: "snapshots"
            referencedColumns: ["id"]
          },
        ]
      }
      upload_sessions: {
        Row: {
          created_at: string
          expires_at: string
          revoked_at: string | null
          snapshot_id: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          revoked_at?: string | null
          snapshot_id: string
          token_hash: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          revoked_at?: string | null
          snapshot_id?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "upload_sessions_snapshot_id_fkey"
            columns: ["snapshot_id"]
            isOneToOne: false
            referencedRelation: "snapshots"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  bfstaff_recipes: {
    Tables: {
      cleanup_jobs: {
        Row: {
          attempts: number
          claim_token: string | null
          file_id: string
          id: string
          last_error: string | null
          lease_until: string | null
          not_before: string
          operation_id: string
          phase: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          claim_token?: string | null
          file_id: string
          id?: string
          last_error?: string | null
          lease_until?: string | null
          not_before?: string
          operation_id: string
          phase?: string
        }
        Update: {
          attempts?: number
          claim_token?: string | null
          file_id?: string
          id?: string
          last_error?: string | null
          lease_until?: string | null
          not_before?: string
          operation_id?: string
          phase?: string
        }
        Relationships: [
          {
            foreignKeyName: "cleanup_jobs_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cleanup_jobs_operation_id_fkey"
            columns: ["operation_id"]
            isOneToOne: false
            referencedRelation: "operations"
            referencedColumns: ["id"]
          },
        ]
      }
      configuration: {
        Row: {
          cleanup_ready: boolean
          cleanup_receipt: Json | null
          ever_writable: boolean
          freeze_receipt: Json | null
          singleton: boolean
          source_snapshot: string | null
          write_ready: boolean
        }
        ComputedFields: never
        Insert: {
          cleanup_ready?: boolean
          cleanup_receipt?: Json | null
          ever_writable?: boolean
          freeze_receipt?: Json | null
          singleton?: boolean
          source_snapshot?: string | null
          write_ready?: boolean
        }
        Update: {
          cleanup_ready?: boolean
          cleanup_receipt?: Json | null
          ever_writable?: boolean
          freeze_receipt?: Json | null
          singleton?: boolean
          source_snapshot?: string | null
          write_ready?: boolean
        }
        Relationships: []
      }
      files: {
        Row: {
          bytes: number
          content_type: string
          id: string
          owner_operation: string | null
          path: string
          phase: string
          sha256: string
        }
        ComputedFields: never
        Insert: {
          bytes: number
          content_type: string
          id: string
          owner_operation?: string | null
          path: string
          phase: string
          sha256: string
        }
        Update: {
          bytes?: number
          content_type?: string
          id?: string
          owner_operation?: string | null
          path?: string
          phase?: string
          sha256?: string
        }
        Relationships: [
          {
            foreignKeyName: "files_owner_operation_fkey"
            columns: ["owner_operation"]
            isOneToOne: false
            referencedRelation: "operations"
            referencedColumns: ["id"]
          },
        ]
      }
      material_source_state: {
        Row: {
          action: string
          kind: string
          source_ref: string
        }
        ComputedFields: never
        Insert: {
          action: string
          kind: string
          source_ref: string
        }
        Update: {
          action?: string
          kind?: string
          source_ref?: string
        }
        Relationships: []
      }
      operations: {
        Row: {
          action: string
          actor_id: string | null
          before_record: Json | null
          completed_at: string | null
          created_at: string
          file_id: string | null
          id: string
          phase: string
          recipe_id: string
          request: NonNullable<Json>
          reserved_until: string
          result: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          before_record?: Json | null
          completed_at?: string | null
          created_at?: string
          file_id?: string | null
          id: string
          phase?: string
          recipe_id: string
          request: NonNullable<Json>
          reserved_until?: string
          result?: NonNullable<Json>
        }
        Update: {
          action?: string
          actor_id?: string | null
          before_record?: Json | null
          completed_at?: string | null
          created_at?: string
          file_id?: string | null
          id?: string
          phase?: string
          recipe_id?: string
          request?: NonNullable<Json>
          reserved_until?: string
          result?: NonNullable<Json>
        }
        Relationships: []
      }
      photos: {
        Row: {
          file_id: string
          kind: string
          photo_index: number
          recipe_id: string
        }
        ComputedFields: never
        Insert: {
          file_id: string
          kind: string
          photo_index: number
          recipe_id: string
        }
        Update: {
          file_id?: string
          kind?: string
          photo_index?: number
          recipe_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "photos_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photos_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      recipes: {
        Row: {
          document: NonNullable<Json>
          id: string
          record_id: string
          source: string
          source_sha256: string | null
          source_snapshot: string | null
          updated_at: string
          version: number
          present: Json | null
        }
        ComputedFields: "present"
        Insert: {
          document: NonNullable<Json>
          id?: never
          record_id: string
          source: string
          source_sha256?: string | null
          source_snapshot?: string | null
          updated_at?: string
          version?: number
        }
        Update: {
          document?: NonNullable<Json>
          id?: never
          record_id?: string
          source?: string
          source_sha256?: string | null
          source_snapshot?: string | null
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
    }
    Views: {
      expected_source_photos: {
        Row: {
          file_id: string | null
          kind: string | null
          photo_index: number | null
          recipe_id: string | null
          snapshot_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      apply_lifecycle: {
        Args: {
          p_action: string
          p_actor: string
          p_kind: string
          p_ref: string
        }
        Returns: Json
      }
      assert_source_photos: { Args: { p_snapshot: string }; Returns: undefined }
      can_manage: { Args: { p_actor: string }; Returns: boolean }
      file_referenced: { Args: { p_id: string }; Returns: boolean }
      material_review: { Args: Record<PropertyKey, never>; Returns: Json }
      present: {
        Args: {
          p_row: Omit<
            Database["bfstaff_recipes"]["Tables"]["recipes"]["Row"],
            Database["bfstaff_recipes"]["Tables"]["recipes"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      question_matches: {
        Args: {
          p_kind: string
          p_question: Omit<
            Database["public"]["Tables"]["attestation_questions"]["Row"],
            Database["public"]["Tables"]["attestation_questions"]["ComputedFields"]
          >
          p_ref: string
        }
        Returns: boolean
      }
      question_ref: {
        Args: {
          p_question: Omit<
            Database["public"]["Tables"]["attestation_questions"]["Row"],
            Database["public"]["Tables"]["attestation_questions"]["ComputedFields"]
          >
        }
        Returns: string
      }
      reallocate_ticket: {
        Args: { p_actor: string; p_id: string }
        Returns: boolean
      }
      status_kind: { Args: { p_value: string }; Returns: string }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  private: {
    Tables: {
      bfstaff_attestation_r406_backup: {
        Row: {
          captured_at: string
          data: NonNullable<Json>
          routine_ddl: NonNullable<Json>
          snapshot_id: string
        }
        ComputedFields: never
        Insert: {
          captured_at?: string
          data: NonNullable<Json>
          routine_ddl: NonNullable<Json>
          snapshot_id: string
        }
        Update: {
          captured_at?: string
          data?: NonNullable<Json>
          routine_ddl?: NonNullable<Json>
          snapshot_id?: string
        }
        Relationships: []
      }
      login_rate_limits: {
        Row: {
          attempts: number
          blocked_until: string | null
          key: string
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          blocked_until?: string | null
          key: string
          window_started_at?: string
        }
        Update: {
          attempts?: number
          blocked_until?: string | null
          key?: string
          window_started_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      attestation_assert_topic_capacity: {
        Args: { p_category_id: string; p_topic: string }
        Returns: undefined
      }
      attestation_category_snapshot: {
        Args: {
          p_category: Omit<
            Database["public"]["Tables"]["attestation_categories"]["Row"],
            Database["public"]["Tables"]["attestation_categories"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      attestation_is_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      attestation_question_snapshot: {
        Args: {
          p_question: Omit<
            Database["public"]["Tables"]["attestation_questions"]["Row"],
            Database["public"]["Tables"]["attestation_questions"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      attestation_v3_assert_all: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      attestation_v3_assert_ticket: {
        Args: { p_id: string }
        Returns: undefined
      }
      attestation_v3_question_snapshot: {
        Args: {
          q: Omit<
            Database["public"]["Tables"]["attestation_questions"]["Row"],
            Database["public"]["Tables"]["attestation_questions"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      attestation_v3_ticket_snapshot: {
        Args: {
          c: Omit<
            Database["public"]["Tables"]["attestation_categories"]["Row"],
            Database["public"]["Tables"]["attestation_categories"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      attestation_validate_answers: {
        Args: { p_answers: Json }
        Returns: boolean
      }
      can_manage_checklists: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      can_manage_recipes: { Args: Record<PropertyKey, never>; Returns: boolean }
      can_manage_staff: { Args: Record<PropertyKey, never>; Returns: boolean }
      can_read_knowledge_media: {
        Args: { p_object_name: string }
        Returns: boolean
      }
      cleanup_handover_history: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      cleanup_portal_history: { Args: { p_dry_run?: boolean }; Returns: Json }
      current_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["staff_role"]
      }
      current_staff_position: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["staff_position"]
      }
      editable_checklist_positions: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["staff_position"][]
      }
      ensure_position_shift_state: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      expire_position_shifts: {
        Args: { p_position: Database["public"]["Enums"]["staff_position"] }
        Returns: undefined
      }
      finalize_position_shift_windows: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      is_active_staff: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_manager_or_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      knowledge_build_search_text: {
        Args: {
          p_article_id: string
          p_category: string
          p_description: string
          p_title: string
        }
        Returns: string
      }
      knowledge_is_privileged: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      knowledge_permission: { Args: { p_permission: string }; Returns: boolean }
      knowledge_utf16_length: { Args: { p_text: string }; Returns: number }
      portal_history_retention_candidates: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          kind: string
        }[]
      }
      position_label: {
        Args: { p_position: Database["public"]["Enums"]["staff_position"] }
        Returns: string
      }
      shift_window_context: { Args: Record<PropertyKey, never>; Returns: Json }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      attestation_categories: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          knowledge_type: string | null
          label: string
          questions_per_test: number
          sort_order: number
          specific_question_count: number | null
          updated_at: string
          updated_by: string | null
          venue: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          is_active?: boolean
          knowledge_type?: string | null
          label: string
          questions_per_test?: number
          sort_order?: number
          specific_question_count?: number | null
          updated_at?: string
          updated_by?: string | null
          venue?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          knowledge_type?: string | null
          label?: string
          questions_per_test?: number
          sort_order?: number
          specific_question_count?: number | null
          updated_at?: string
          updated_by?: string | null
          venue?: string
        }
        Relationships: [
          {
            foreignKeyName: "attestation_categories_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attestation_question_versions: {
        Row: {
          changed_at: string
          changed_by: string | null
          question_id: string
          revision: number
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          question_id: string
          revision: number
          snapshot: NonNullable<Json>
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          question_id?: string
          revision?: number
          snapshot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "attestation_question_versions_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attestation_questions: {
        Row: {
          answers: NonNullable<Json>
          category_id: string
          created_at: string
          created_by: string | null
          group_key: string
          id: string
          knowledge_type: string | null
          question_text: string
          review_label: string | null
          review_note: string | null
          review_url: string | null
          revision: number
          sort_order: number
          source: string | null
          source_ref: string | null
          status: string
          subcategory: string | null
          topic: string
          updated_at: string
          updated_by: string | null
          venue: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          category_id: string
          created_at?: string
          created_by?: string | null
          group_key: string
          id: string
          knowledge_type?: string | null
          question_text: string
          review_label?: string | null
          review_note?: string | null
          review_url?: string | null
          revision?: number
          sort_order?: number
          source?: string | null
          source_ref?: string | null
          status?: string
          subcategory?: string | null
          topic: string
          updated_at?: string
          updated_by?: string | null
          venue?: string
        }
        Update: {
          answers?: NonNullable<Json>
          category_id?: string
          created_at?: string
          created_by?: string | null
          group_key?: string
          id?: string
          knowledge_type?: string | null
          question_text?: string
          review_label?: string | null
          review_note?: string | null
          review_url?: string | null
          revision?: number
          sort_order?: number
          source?: string | null
          source_ref?: string | null
          status?: string
          subcategory?: string | null
          topic?: string
          updated_at?: string
          updated_by?: string | null
          venue?: string
        }
        Relationships: [
          {
            foreignKeyName: "attestation_questions_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "attestation_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attestation_questions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attestation_questions_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attestation_settings: {
        Row: {
          pass_percent: number
          questions_per_test: number
          revision: number
          singleton: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          pass_percent?: number
          questions_per_test?: number
          revision?: number
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          pass_percent?: number
          questions_per_test?: number
          revision?: number
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "attestation_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attestation_ticket_plan: {
        Row: {
          category_id: string
          question_count: number
          sort_order: number
          topic: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          question_count: number
          sort_order?: number
          topic: string
        }
        Update: {
          category_id?: string
          question_count?: number
          sort_order?: number
          topic?: string
        }
        Relationships: [
          {
            foreignKeyName: "attestation_ticket_plan_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "attestation_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          after_data: NonNullable<Json>
          before_data: NonNullable<Json>
          created_at: string
          entity_id: string
          entity_name: string | null
          entity_type: string
          id: string
          metadata: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          after_data?: NonNullable<Json>
          before_data?: NonNullable<Json>
          created_at?: string
          entity_id: string
          entity_name?: string | null
          entity_type: string
          id?: string
          metadata?: NonNullable<Json>
        }
        Update: {
          action?: string
          actor_id?: string | null
          after_data?: NonNullable<Json>
          before_data?: NonNullable<Json>
          created_at?: string
          entity_id?: string
          entity_name?: string | null
          entity_type?: string
          id?: string
          metadata?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "audit_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      feed_acknowledgements: {
        Row: {
          created_at: string
          note_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          note_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          note_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "feed_acknowledgements_note_id_fkey"
            columns: ["note_id"]
            isOneToOne: false
            referencedRelation: "notes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feed_acknowledgements_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_article_blocks: {
        Row: {
          alt_text: string
          article_id: string
          block_type: string
          caption: string
          heading_level: number | null
          id: string
          legacy_src: string | null
          list_items: Json | null
          list_ordered: boolean | null
          marks: NonNullable<Json>
          media_id: string | null
          media_name: string
          sort_order: number
          text_content: string | null
        }
        ComputedFields: never
        Insert: {
          alt_text?: string
          article_id: string
          block_type: string
          caption?: string
          heading_level?: number | null
          id: string
          legacy_src?: string | null
          list_items?: Json | null
          list_ordered?: boolean | null
          marks?: NonNullable<Json>
          media_id?: string | null
          media_name?: string
          sort_order: number
          text_content?: string | null
        }
        Update: {
          alt_text?: string
          article_id?: string
          block_type?: string
          caption?: string
          heading_level?: number | null
          id?: string
          legacy_src?: string | null
          list_items?: Json | null
          list_ordered?: boolean | null
          marks?: NonNullable<Json>
          media_id?: string | null
          media_name?: string
          sort_order?: number
          text_content?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_article_blocks_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "knowledge_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_article_blocks_media_id_fkey"
            columns: ["media_id"]
            isOneToOne: false
            referencedRelation: "knowledge_article_media"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_article_media: {
        Row: {
          article_id: string | null
          byte_size: number
          created_at: string
          created_by: string | null
          height: number
          id: string
          mime_type: string
          original_name: string
          storage_path: string
          width: number
        }
        ComputedFields: never
        Insert: {
          article_id?: string | null
          byte_size: number
          created_at?: string
          created_by?: string | null
          height: number
          id?: string
          mime_type: string
          original_name?: string
          storage_path: string
          width: number
        }
        Update: {
          article_id?: string | null
          byte_size?: number
          created_at?: string
          created_by?: string | null
          height?: number
          id?: string
          mime_type?: string
          original_name?: string
          storage_path?: string
          width?: number
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_article_media_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "knowledge_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_article_media_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_articles: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          dashboard_featured: boolean
          description: string
          id: string
          published_at: string | null
          revision: number
          search_text: string
          sort_order: number
          status: string
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          created_by?: string | null
          dashboard_featured?: boolean
          description?: string
          id: string
          published_at?: string | null
          revision?: number
          search_text?: string
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          dashboard_featured?: boolean
          description?: string
          id?: string
          published_at?: string | null
          revision?: number
          search_text?: string
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_articles_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_articles_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_editor_grants: {
        Row: {
          can_create: boolean
          can_edit: boolean
          can_publish: boolean
          profile_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          can_create?: boolean
          can_edit?: boolean
          can_publish?: boolean
          profile_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          can_create?: boolean
          can_edit?: boolean
          can_publish?: boolean
          profile_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_editor_grants_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_editor_grants_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          author_id: string
          body: string
          created_at: string
          id: string
          shift_id: string | null
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          id?: string
          shift_id?: string | null
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          id?: string
          shift_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      notes: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          author_id: string
          body: string
          category: Database["public"]["Enums"]["handover_category"]
          created_at: string
          id: string
          is_resolved: boolean
          notify_all: boolean
          notify_positions: Database["public"]["Enums"]["staff_position"][]
          priority: Database["public"]["Enums"]["note_priority"]
          resolved_at: string | null
          resolved_by: string | null
          shift_id: string | null
          status: Database["public"]["Enums"]["handover_status"]
          subject: string
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          author_id: string
          body: string
          category?: Database["public"]["Enums"]["handover_category"]
          created_at?: string
          id?: string
          is_resolved?: boolean
          notify_all?: boolean
          notify_positions?: Database["public"]["Enums"]["staff_position"][]
          priority?: Database["public"]["Enums"]["note_priority"]
          resolved_at?: string | null
          resolved_by?: string | null
          shift_id?: string | null
          status?: Database["public"]["Enums"]["handover_status"]
          subject: string
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          author_id?: string
          body?: string
          category?: Database["public"]["Enums"]["handover_category"]
          created_at?: string
          id?: string
          is_resolved?: boolean
          notify_all?: boolean
          notify_positions?: Database["public"]["Enums"]["staff_position"][]
          priority?: Database["public"]["Enums"]["note_priority"]
          resolved_at?: string | null
          resolved_by?: string | null
          shift_id?: string | null
          status?: Database["public"]["Enums"]["handover_status"]
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "notes_acknowledged_by_fkey"
            columns: ["acknowledged_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notes_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notes_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notes_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          read_at?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      position_shift_check_definitions: {
        Row: {
          active_iso_weekdays: number[]
          check_type: string
          created_at: string
          created_by: string | null
          critical: boolean
          group_key: string | null
          group_label: string | null
          is_active: boolean
          item_key: string
          label: string
          position_code: Database["public"]["Enums"]["staff_position"]
          revision: number
          sort_order: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          active_iso_weekdays?: number[]
          check_type: string
          created_at?: string
          created_by?: string | null
          critical?: boolean
          group_key?: string | null
          group_label?: string | null
          is_active?: boolean
          item_key: string
          label: string
          position_code: Database["public"]["Enums"]["staff_position"]
          revision?: number
          sort_order?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          active_iso_weekdays?: number[]
          check_type?: string
          created_at?: string
          created_by?: string | null
          critical?: boolean
          group_key?: string | null
          group_label?: string | null
          is_active?: boolean
          item_key?: string
          label?: string
          position_code?: Database["public"]["Enums"]["staff_position"]
          revision?: number
          sort_order?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "position_shift_check_definitions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "position_shift_check_definitions_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      position_shift_checks: {
        Row: {
          check_type: string
          completed: boolean
          completed_at: string | null
          completed_by: string | null
          id: string
          item_key: string
          label: string
          position_shift_id: string
        }
        ComputedFields: never
        Insert: {
          check_type: string
          completed?: boolean
          completed_at?: string | null
          completed_by?: string | null
          id?: string
          item_key: string
          label: string
          position_shift_id: string
        }
        Update: {
          check_type?: string
          completed?: boolean
          completed_at?: string | null
          completed_by?: string | null
          id?: string
          item_key?: string
          label?: string
          position_shift_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "position_shift_checks_completed_by_fkey"
            columns: ["completed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "position_shift_checks_position_shift_id_fkey"
            columns: ["position_shift_id"]
            isOneToOne: false
            referencedRelation: "position_shift_states"
            referencedColumns: ["id"]
          },
        ]
      }
      position_shift_states: {
        Row: {
          closed_at: string | null
          closed_by: string | null
          closing_unlocked_at: string | null
          closing_unlocked_by: string | null
          created_at: string
          expired_at: string | null
          final_audit_logged_at: string | null
          id: string
          opened_at: string | null
          opened_by: string | null
          position_code: Database["public"]["Enums"]["staff_position"]
          shift_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          closed_by?: string | null
          closing_unlocked_at?: string | null
          closing_unlocked_by?: string | null
          created_at?: string
          expired_at?: string | null
          final_audit_logged_at?: string | null
          id?: string
          opened_at?: string | null
          opened_by?: string | null
          position_code: Database["public"]["Enums"]["staff_position"]
          shift_id: string
          status?: string
        }
        Update: {
          closed_at?: string | null
          closed_by?: string | null
          closing_unlocked_at?: string | null
          closing_unlocked_by?: string | null
          created_at?: string
          expired_at?: string | null
          final_audit_logged_at?: string | null
          id?: string
          opened_at?: string | null
          opened_by?: string | null
          position_code?: Database["public"]["Enums"]["staff_position"]
          shift_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "position_shift_states_closed_by_fkey"
            columns: ["closed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "position_shift_states_closing_unlocked_by_fkey"
            columns: ["closing_unlocked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "position_shift_states_opened_by_fkey"
            columns: ["opened_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "position_shift_states_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          birth_date: string | null
          created_at: string
          first_name: string
          id: string
          is_active: boolean
          is_owner: boolean
          last_name: string
          last_seen_at: string | null
          personal_code_hash: string | null
          position: string | null
          position_code: Database["public"]["Enums"]["staff_position"] | null
          position_self_changed_operational_date: string | null
          recovery_code_hash: string | null
          recovery_set_at: string | null
          role: Database["public"]["Enums"]["staff_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          birth_date?: string | null
          created_at?: string
          first_name: string
          id: string
          is_active?: boolean
          is_owner?: boolean
          last_name: string
          last_seen_at?: string | null
          personal_code_hash?: string | null
          position?: string | null
          position_code?: Database["public"]["Enums"]["staff_position"] | null
          position_self_changed_operational_date?: string | null
          recovery_code_hash?: string | null
          recovery_set_at?: string | null
          role?: Database["public"]["Enums"]["staff_role"]
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          birth_date?: string | null
          created_at?: string
          first_name?: string
          id?: string
          is_active?: boolean
          is_owner?: boolean
          last_name?: string
          last_seen_at?: string | null
          personal_code_hash?: string | null
          position?: string | null
          position_code?: Database["public"]["Enums"]["staff_position"] | null
          position_self_changed_operational_date?: string | null
          recovery_code_hash?: string | null
          recovery_set_at?: string | null
          role?: Database["public"]["Enums"]["staff_role"]
          updated_at?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          failure_count: number
          id: string
          last_success_at: string | null
          p256dh: string
          updated_at: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          failure_count?: number
          id?: string
          last_success_at?: string | null
          p256dh: string
          updated_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          failure_count?: number
          id?: string
          last_success_at?: string | null
          p256dh?: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "push_subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      push_vapid_config: {
        Row: {
          created_at: string
          private_key: string
          public_key: string
          singleton: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          private_key: string
          public_key: string
          singleton?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          private_key?: string
          public_key?: string
          singleton?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      quiz_attempts: {
        Row: {
          category: string | null
          category_id: string | null
          category_results: NonNullable<Json>
          client_attempt_id: string | null
          correct_answers: number
          created_at: string
          finished_at: string | null
          id: string
          passed: boolean
          question_revisions: NonNullable<Json>
          score: number
          started_at: string | null
          synced_from_offline: boolean
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          category_id?: string | null
          category_results?: NonNullable<Json>
          client_attempt_id?: string | null
          correct_answers: number
          created_at?: string
          finished_at?: string | null
          id?: string
          passed: boolean
          question_revisions?: NonNullable<Json>
          score: number
          started_at?: string | null
          synced_from_offline?: boolean
          total_questions: number
          user_id: string
        }
        Update: {
          category?: string | null
          category_id?: string | null
          category_results?: NonNullable<Json>
          client_attempt_id?: string | null
          correct_answers?: number
          created_at?: string
          finished_at?: string | null
          id?: string
          passed?: boolean
          question_revisions?: NonNullable<Json>
          score?: number
          started_at?: string | null
          synced_from_offline?: boolean
          total_questions?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      recovery_attempts: {
        Row: {
          attempted_at: string
          fingerprint: string
          id: number
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          fingerprint: string
          id?: number
        }
        Update: {
          attempted_at?: string
          fingerprint?: string
          id?: number
        }
        Relationships: []
      }
      recovery_rate_limits: {
        Row: {
          attempts: number
          key: string
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          key: string
          window_started_at?: string
        }
        Update: {
          attempts?: number
          key?: string
          window_started_at?: string
        }
        Relationships: []
      }
      shift_check_definitions: {
        Row: {
          check_type: string
          critical: boolean
          is_active: boolean
          item_key: string
          label: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          check_type: string
          critical?: boolean
          is_active?: boolean
          item_key: string
          label: string
          sort_order?: number
        }
        Update: {
          check_type?: string
          critical?: boolean
          is_active?: boolean
          item_key?: string
          label?: string
          sort_order?: number
        }
        Relationships: []
      }
      shift_checks: {
        Row: {
          check_type: string
          completed: boolean
          completed_at: string | null
          completed_by: string | null
          id: string
          item_key: string
          label: string
          shift_id: string
        }
        ComputedFields: never
        Insert: {
          check_type: string
          completed?: boolean
          completed_at?: string | null
          completed_by?: string | null
          id?: string
          item_key: string
          label: string
          shift_id: string
        }
        Update: {
          check_type?: string
          completed?: boolean
          completed_at?: string | null
          completed_by?: string | null
          id?: string
          item_key?: string
          label?: string
          shift_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shift_checks_completed_by_fkey"
            columns: ["completed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shift_checks_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      shifts: {
        Row: {
          closed_at: string | null
          closed_by: string | null
          created_at: string
          id: string
          opened_at: string | null
          opened_by: string | null
          shift_date: string
          status: Database["public"]["Enums"]["shift_status"]
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          closed_by?: string | null
          created_at?: string
          id?: string
          opened_at?: string | null
          opened_by?: string | null
          shift_date?: string
          status?: Database["public"]["Enums"]["shift_status"]
        }
        Update: {
          closed_at?: string | null
          closed_by?: string | null
          created_at?: string
          id?: string
          opened_at?: string | null
          opened_by?: string | null
          shift_date?: string
          status?: Database["public"]["Enums"]["shift_status"]
        }
        Relationships: [
          {
            foreignKeyName: "shifts_closed_by_fkey"
            columns: ["closed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shifts_opened_by_fkey"
            columns: ["opened_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      training_progress: {
        Row: {
          article_id: string
          completed: boolean
          id: string
          progress_percent: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          completed?: boolean
          id?: string
          progress_percent?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          article_id?: string
          completed?: boolean
          id?: string
          progress_percent?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      acknowledge_feed_post: { Args: { p_note_id: string }; Returns: Json }
      acknowledge_handover: {
        Args: { p_note_id: string }
        Returns: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          author_id: string
          body: string
          category: Database["public"]["Enums"]["handover_category"]
          created_at: string
          id: string
          is_resolved: boolean
          notify_all: boolean
          notify_positions: Database["public"]["Enums"]["staff_position"][]
          priority: Database["public"]["Enums"]["note_priority"]
          resolved_at: string | null
          resolved_by: string | null
          shift_id: string | null
          status: Database["public"]["Enums"]["handover_status"]
          subject: string
        }
        SetofOptions: {
          from: "*"
          to: "notes"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      admin_prepare_user_deletion: {
        Args: { p_actor_id: string; p_target_id: string }
        Returns: Json
      }
      bfstaff_migration_authorize_upload: {
        Args: { p_sha: string; p_size: number; p_token: string }
        Returns: Json
      }
      bfstaff_migration_confirm_upload: {
        Args: { p_sha: string; p_size: number; p_token: string }
        Returns: Json
      }
      bfstaff_recipe_command: {
        Args: {
          p_actor: string
          p_command: string
          p_operation: string
          p_payload?: Json
        }
        Returns: Json
      }
      check_recovery_rate_limit: {
        Args: { p_fingerprint: string }
        Returns: boolean
      }
      cleanup_recovery_attempts: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      clear_login_failures: {
        Args: { p_fingerprint: string }
        Returns: undefined
      }
      confirm_close_shift: {
        Args: Record<PropertyKey, never>
        Returns: {
          closed_at: string | null
          closed_by: string | null
          created_at: string
          id: string
          opened_at: string | null
          opened_by: string | null
          shift_date: string
          status: Database["public"]["Enums"]["shift_status"]
        }
        SetofOptions: {
          from: "*"
          to: "shifts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      confirm_close_shift_for_date: {
        Args: { p_shift_date: string }
        Returns: {
          closed_at: string | null
          closed_by: string | null
          created_at: string
          id: string
          opened_at: string | null
          opened_by: string | null
          shift_date: string
          status: Database["public"]["Enums"]["shift_status"]
        }
        SetofOptions: {
          from: "*"
          to: "shifts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      confirm_open_shift: {
        Args: Record<PropertyKey, never>
        Returns: {
          closed_at: string | null
          closed_by: string | null
          created_at: string
          id: string
          opened_at: string | null
          opened_by: string | null
          shift_date: string
          status: Database["public"]["Enums"]["shift_status"]
        }
        SetofOptions: {
          from: "*"
          to: "shifts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      confirm_open_shift_for_date: {
        Args: { p_shift_date: string }
        Returns: {
          closed_at: string | null
          closed_by: string | null
          created_at: string
          id: string
          opened_at: string | null
          opened_by: string | null
          shift_date: string
          status: Database["public"]["Enums"]["shift_status"]
        }
        SetofOptions: {
          from: "*"
          to: "shifts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      confirm_position_shift: { Args: { p_action: string }; Returns: Json }
      create_feed_post: {
        Args: {
          p_body: string
          p_notify_all?: boolean
          p_notify_positions?: Database["public"]["Enums"]["staff_position"][]
          p_priority?: Database["public"]["Enums"]["note_priority"]
          p_subject: string
        }
        Returns: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          author_id: string
          body: string
          category: Database["public"]["Enums"]["handover_category"]
          created_at: string
          id: string
          is_resolved: boolean
          notify_all: boolean
          notify_positions: Database["public"]["Enums"]["staff_position"][]
          priority: Database["public"]["Enums"]["note_priority"]
          resolved_at: string | null
          resolved_by: string | null
          shift_id: string | null
          status: Database["public"]["Enums"]["handover_status"]
          subject: string
        }
        SetofOptions: {
          from: "*"
          to: "notes"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      create_handover: {
        Args: {
          p_body: string
          p_category?: Database["public"]["Enums"]["handover_category"]
          p_priority?: Database["public"]["Enums"]["note_priority"]
        }
        Returns: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          author_id: string
          body: string
          category: Database["public"]["Enums"]["handover_category"]
          created_at: string
          id: string
          is_resolved: boolean
          notify_all: boolean
          notify_positions: Database["public"]["Enums"]["staff_position"][]
          priority: Database["public"]["Enums"]["note_priority"]
          resolved_at: string | null
          resolved_by: string | null
          shift_id: string | null
          status: Database["public"]["Enums"]["handover_status"]
          subject: string
        }
        SetofOptions: {
          from: "*"
          to: "notes"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      delete_attestation_category_v3: {
        Args: { p_category_id: string; p_expected_updated_at: string }
        Returns: Json
      }
      delete_checklist_definition: {
        Args: {
          p_expected_revision?: number
          p_item_key: string
          p_position_code: Database["public"]["Enums"]["staff_position"]
        }
        Returns: Json
      }
      ensure_shift_for_date: {
        Args: { p_shift_date: string }
        Returns: {
          closed_at: string | null
          closed_by: string | null
          created_at: string
          id: string
          opened_at: string | null
          opened_by: string | null
          shift_date: string
          status: Database["public"]["Enums"]["shift_status"]
        }
        SetofOptions: {
          from: "*"
          to: "shifts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      ensure_today_shift: {
        Args: Record<PropertyKey, never>
        Returns: {
          closed_at: string | null
          closed_by: string | null
          created_at: string
          id: string
          opened_at: string | null
          opened_by: string | null
          shift_date: string
          status: Database["public"]["Enums"]["shift_status"]
        }
        SetofOptions: {
          from: "*"
          to: "shifts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_attestation_bank: { Args: Record<PropertyKey, never>; Returns: Json }
      get_attestation_bank_v3: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_attestation_editor_bank: {
        Args: { p_include_deleted?: boolean }
        Returns: Json
      }
      get_attestation_editor_bank_v3: {
        Args: { p_include_deleted?: boolean }
        Returns: Json
      }
      get_attestation_editor_context: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_checklist_editor_snapshot: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_dashboard_upcoming_birthdays: {
        Args: Record<PropertyKey, never>
        Returns: {
          age_years: number
          days_until: number
          first_name: string
          last_name: string
          position_code: string
          profile_id: string
        }[]
      }
      get_knowledge_article: { Args: { p_article_id: string }; Returns: Json }
      get_knowledge_articles: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_knowledge_editor_articles: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_knowledge_editor_context: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_own_position_shift_history_v1: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_position_shift_workflow: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_profile_position_self_service_context: {
        Args: { p_profile_id: string }
        Returns: Json
      }
      get_recent_attestation_attempts: {
        Args: { p_limit?: number }
        Returns: {
          attempted_at: string
          category: string
          category_id: string
          correct_answers: number
          display_name: string
          id: string
          passed: boolean
          score: number
          total_questions: number
          user_id: string
        }[]
      }
      hash_personal_code: { Args: { p_code: string }; Returns: string }
      hash_recovery_code: { Args: { p_code: string }; Returns: string }
      login_rate_limit_allowed: {
        Args: { p_fingerprint: string; p_limit?: number }
        Returns: boolean
      }
      portal_access_context: { Args: Record<PropertyKey, never>; Returns: Json }
      recipe_editor_access_context: {
        Args: Record<PropertyKey, never>
        Returns: {
          can_manage_recipes: boolean
          display_name: string
          is_active: boolean
          user_id: string
        }[]
      }
      record_login_failure: {
        Args: { p_fingerprint: string; p_limit?: number }
        Returns: undefined
      }
      recover_personal_code: {
        Args: {
          p_first_name: string
          p_last_name: string
          p_new_code: string
          p_recovery_code: string
        }
        Returns: Json
      }
      register_push_subscription: {
        Args: {
          p_auth: string
          p_endpoint: string
          p_p256dh: string
          p_user_agent?: string
        }
        Returns: {
          auth: string
          created_at: string
          endpoint: string
          failure_count: number
          id: string
          last_success_at: string | null
          p256dh: string
          updated_at: string
          user_agent: string | null
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "push_subscriptions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      reorder_checklist_definitions: {
        Args: {
          p_check_type: string
          p_item_keys: string[]
          p_position_code: Database["public"]["Enums"]["staff_position"]
        }
        Returns: Json
      }
      resolve_handover: {
        Args: { p_note_id: string }
        Returns: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          author_id: string
          body: string
          category: Database["public"]["Enums"]["handover_category"]
          created_at: string
          id: string
          is_resolved: boolean
          notify_all: boolean
          notify_positions: Database["public"]["Enums"]["staff_position"][]
          priority: Database["public"]["Enums"]["note_priority"]
          resolved_at: string | null
          resolved_by: string | null
          shift_id: string | null
          status: Database["public"]["Enums"]["handover_status"]
          subject: string
        }
        SetofOptions: {
          from: "*"
          to: "notes"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      save_attestation_category: {
        Args: { p_document: Json; p_expected_updated_at?: string }
        Returns: Json
      }
      save_attestation_category_v3: {
        Args: { p_document: Json; p_expected_updated_at?: string }
        Returns: Json
      }
      save_attestation_editor_settings: {
        Args: {
          p_expected_revision: number
          p_pass_percent: number
          p_questions_per_test: number
          p_ticket_plan: Json
        }
        Returns: Json
      }
      save_attestation_editor_settings_v2: {
        Args: {
          p_category_settings: Json
          p_expected_revision: number
          p_pass_percent: number
          p_ticket_plan: Json
        }
        Returns: Json
      }
      save_attestation_editor_settings_v3: {
        Args: {
          p_category_settings: Json
          p_expected_revision: number
          p_pass_percent: number
          p_ticket_plan: Json
        }
        Returns: Json
      }
      save_attestation_question: {
        Args: { p_document: Json; p_expected_revision?: number }
        Returns: Json
      }
      save_attestation_question_v3: {
        Args: { p_document: Json; p_expected_revision?: number }
        Returns: Json
      }
      save_attestation_settings: {
        Args: {
          p_pass_percent: number
          p_questions_per_test: number
          p_ticket_plan: Json
        }
        Returns: Json
      }
      save_checklist_definition: {
        Args: {
          p_active_iso_weekdays?: number[]
          p_check_type: string
          p_critical?: boolean
          p_expected_revision?: number
          p_group_key?: string
          p_group_label?: string
          p_is_active?: boolean
          p_item_key: string
          p_label: string
          p_position_code: Database["public"]["Enums"]["staff_position"]
        }
        Returns: Json
      }
      save_knowledge_article: {
        Args: { p_document: Json; p_expected_revision?: number }
        Returns: Json
      }
      set_attestation_category_status: {
        Args: {
          p_category_id: string
          p_expected_updated_at: string
          p_is_active: boolean
        }
        Returns: Json
      }
      set_attestation_category_status_v3: {
        Args: {
          p_category_id: string
          p_expected_updated_at: string
          p_is_active: boolean
        }
        Returns: Json
      }
      set_attestation_question_status: {
        Args: {
          p_expected_revision: number
          p_question_id: string
          p_status: string
        }
        Returns: Json
      }
      set_attestation_question_status_v3: {
        Args: {
          p_expected_revision: number
          p_question_id: string
          p_status: string
        }
        Returns: Json
      }
      set_position_shift_check: {
        Args: { p_check_type: string; p_completed: boolean; p_item_key: string }
        Returns: Json
      }
      set_position_shift_check_group: {
        Args: {
          p_check_type: string
          p_completed: boolean
          p_group_key: string
        }
        Returns: Json
      }
      set_profile_position_self_service: {
        Args: {
          p_position_code: Database["public"]["Enums"]["staff_position"]
          p_profile_id: string
        }
        Returns: Json
      }
      set_recovery_code: {
        Args: { p_code: string; p_user_id: string }
        Returns: boolean
      }
      set_shift_check: {
        Args: { p_check_type: string; p_completed: boolean; p_item_key: string }
        Returns: {
          check_type: string
          completed: boolean
          completed_at: string | null
          completed_by: string | null
          id: string
          item_key: string
          label: string
          shift_id: string
        }
        SetofOptions: {
          from: "*"
          to: "shift_checks"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      set_shift_check_for_date: {
        Args: {
          p_check_type: string
          p_completed: boolean
          p_item_key: string
          p_shift_date: string
        }
        Returns: {
          check_type: string
          completed: boolean
          completed_at: string | null
          completed_by: string | null
          id: string
          item_key: string
          label: string
          shift_id: string
        }
        SetofOptions: {
          from: "*"
          to: "shift_checks"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      submit_attestation_attempt: {
        Args: {
          p_category: string
          p_category_id: string
          p_category_results: Json
          p_client_attempt_id: string
          p_correct_answers: number
          p_finished_at: string
          p_question_revisions?: Json
          p_started_at: string
          p_synced_from_offline?: boolean
          p_total_questions: number
        }
        Returns: Json
      }
      unlock_position_shift_closing: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      unregister_push_subscription: {
        Args: { p_endpoint: string }
        Returns: boolean
      }
      verify_personal_code: {
        Args: { p_code: string; p_hash: string }
        Returns: boolean
      }
      verify_recovery_code: {
        Args: { p_code: string; p_hash: string }
        Returns: boolean
      }
    }
    Enums: {
      handover_category:
        | "bar"
        | "kitchen"
        | "hall"
        | "equipment"
        | "purchasing"
        | "other"
      handover_status: "new" | "acknowledged" | "resolved"
      note_priority: "normal" | "high" | "critical"
      shift_status: "not_started" | "active" | "closed"
      staff_position:
        | "bartender"
        | "waiter"
        | "manager"
        | "hostess"
        | "bartender_bb"
        | "waiter_bb"
      staff_role: "staff" | "senior" | "manager" | "admin"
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
  bfstaff_nocodb: {
    Enums: {},
  },
  bfstaff_recipes: {
    Enums: {},
  },
  private: {
    Enums: {},
  },
  public: {
    Enums: {
      handover_category: [
        "bar",
        "kitchen",
        "hall",
        "equipment",
        "purchasing",
        "other",
      ],
      handover_status: ["new", "acknowledged", "resolved"],
      note_priority: ["normal", "high", "critical"],
      shift_status: ["not_started", "active", "closed"],
      staff_position: [
        "bartender",
        "waiter",
        "manager",
        "hostess",
        "bartender_bb",
        "waiter_bb",
      ],
      staff_role: ["staff", "senior", "manager", "admin"],
    },
  },
} as const

