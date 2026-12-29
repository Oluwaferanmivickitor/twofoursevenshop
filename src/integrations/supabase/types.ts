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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      categories: {
        Row: {
          created_at: string
          id: string
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      delivery_locations: {
        Row: {
          created_at: string
          estimated_days: string
          fee_ngn: number
          id: string
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          estimated_days?: string
          fee_ngn?: number
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          estimated_days?: string
          fee_ngn?: number
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      hero_slides: {
        Row: {
          alt: string
          caption: string
          created_at: string
          id: string
          image_url: string
          is_active: boolean
          link_url: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alt?: string
          caption?: string
          created_at?: string
          id?: string
          image_url: string
          is_active?: boolean
          link_url?: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          alt?: string
          caption?: string
          created_at?: string
          id?: string
          image_url?: string
          is_active?: boolean
          link_url?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      order_activity: {
        Row: {
          action: string
          actor_id: string | null
          actor_label: string
          created_at: string
          from_status: string | null
          id: string
          order_id: string
          to_status: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_label?: string
          created_at?: string
          from_status?: string | null
          id?: string
          order_id: string
          to_status?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_label?: string
          created_at?: string
          from_status?: string | null
          id?: string
          order_id?: string
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_activity_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address: string
          city: string
          country: string
          courier_name: string
          created_at: string
          delivery_location: string
          email: string
          full_name: string
          id: string
          internal_notes: string
          items: NonNullable<Json>
          lifecycle_status: string
          notified: boolean
          payment_method: string
          payment_status: string
          phone: string
          postal: string
          receipt_path: string | null
          reference: string
          shipping_ngn: number
          stage_timestamps: NonNullable<Json>
          state: string
          status: string
          subtotal_ngn: number
          total_ngn: number
          tracking_number: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          city: string
          country: string
          courier_name?: string
          created_at?: string
          delivery_location?: string
          email: string
          full_name: string
          id?: string
          internal_notes?: string
          items?: NonNullable<Json>
          lifecycle_status?: string
          notified?: boolean
          payment_method?: string
          payment_status?: string
          phone: string
          postal?: string
          receipt_path?: string | null
          reference: string
          shipping_ngn?: number
          stage_timestamps?: NonNullable<Json>
          state?: string
          status?: string
          subtotal_ngn?: number
          total_ngn?: number
          tracking_number?: string
          updated_at?: string
        }
        Update: {
          address?: string
          city?: string
          country?: string
          courier_name?: string
          created_at?: string
          delivery_location?: string
          email?: string
          full_name?: string
          id?: string
          internal_notes?: string
          items?: NonNullable<Json>
          lifecycle_status?: string
          notified?: boolean
          payment_method?: string
          payment_status?: string
          phone?: string
          postal?: string
          receipt_path?: string | null
          reference?: string
          shipping_ngn?: number
          stage_timestamps?: NonNullable<Json>
          state?: string
          status?: string
          subtotal_ngn?: number
          total_ngn?: number
          tracking_number?: string
          updated_at?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          category: string
          colors: NonNullable<Json>
          created_at: string
          description: string
          discount_percent: number
          gallery: NonNullable<Json>
          id: string
          image: string
          in_stock: boolean
          is_archived: boolean
          name: string
          price_ngn: number
          size_stock: NonNullable<Json>
          sizes: NonNullable<Json>
          slug: string
          sort_order: number
          stock_quantity: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          colors?: NonNullable<Json>
          created_at?: string
          description?: string
          discount_percent?: number
          gallery?: NonNullable<Json>
          id?: string
          image?: string
          in_stock?: boolean
          is_archived?: boolean
          name: string
          price_ngn: number
          size_stock?: NonNullable<Json>
          sizes?: NonNullable<Json>
          slug: string
          sort_order?: number
          stock_quantity?: number
          updated_at?: string
        }
        Update: {
          category?: string
          colors?: NonNullable<Json>
          created_at?: string
          description?: string
          discount_percent?: number
          gallery?: NonNullable<Json>
          id?: string
          image?: string
          in_stock?: boolean
          is_archived?: boolean
          name?: string
          price_ngn?: number
          size_stock?: NonNullable<Json>
          sizes?: NonNullable<Json>
          slug?: string
          sort_order?: number
          stock_quantity?: number
          updated_at?: string
        }
        Relationships: []
      }
      store_settings: {
        Row: {
          free_delivery_threshold_ngn: number
          id: string
        }
        ComputedFields: never
        Insert: {
          free_delivery_threshold_ngn?: number
          id?: string
        }
        Update: {
          free_delivery_threshold_ngn?: number
          id?: string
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
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin"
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
      app_role: ["admin"],
    },
  },
} as const
