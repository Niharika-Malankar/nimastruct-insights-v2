export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15";
  };
  public: {
    Tables: {
      findings: {
        Row: {
          ai_confidence: number | null;
          ai_observation: string | null;
          created_at: string;
          created_by: string;
          defect_category: string | null;
          engineer_remarks: string | null;
          final_severity: Database["public"]["Enums"]["severity_level"] | null;
          id: string;
          image_id: string | null;
          inspection_id: string;
          preliminary_severity: Database["public"]["Enums"]["severity_level"] | null;
          recommendation: string | null;
          updated_at: string;
          verification_status: Database["public"]["Enums"]["verification_status"];
          verified_by: string | null;
          verified_observation: string | null;
        };
        Insert: {
          ai_confidence?: number | null;
          ai_observation?: string | null;
          created_at?: string;
          created_by: string;
          defect_category?: string | null;
          engineer_remarks?: string | null;
          final_severity?: Database["public"]["Enums"]["severity_level"] | null;
          id?: string;
          image_id?: string | null;
          inspection_id: string;
          preliminary_severity?: Database["public"]["Enums"]["severity_level"] | null;
          recommendation?: string | null;
          updated_at?: string;
          verification_status?: Database["public"]["Enums"]["verification_status"];
          verified_by?: string | null;
          verified_observation?: string | null;
        };
        Update: {
          ai_confidence?: number | null;
          ai_observation?: string | null;
          created_at?: string;
          created_by?: string;
          defect_category?: string | null;
          engineer_remarks?: string | null;
          final_severity?: Database["public"]["Enums"]["severity_level"] | null;
          id?: string;
          image_id?: string | null;
          inspection_id?: string;
          preliminary_severity?: Database["public"]["Enums"]["severity_level"] | null;
          recommendation?: string | null;
          updated_at?: string;
          verification_status?: Database["public"]["Enums"]["verification_status"];
          verified_by?: string | null;
          verified_observation?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "findings_image_id_fkey";
            columns: ["image_id"];
            isOneToOne: false;
            referencedRelation: "inspection_images";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "findings_inspection_id_fkey";
            columns: ["inspection_id"];
            isOneToOne: false;
            referencedRelation: "inspections";
            referencedColumns: ["id"];
          },
        ];
      };
      inspection_images: {
        Row: {
          component: string | null;
          created_at: string;
          description: string | null;
          id: string;
          image_url: string;
          inspection_id: string;
          updated_at: string;
          uploaded_by: string;
        };
        Insert: {
          component?: string | null;
          created_at?: string;
          description?: string | null;
          id?: string;
          image_url: string;
          inspection_id: string;
          updated_at?: string;
          uploaded_by: string;
        };
        Update: {
          component?: string | null;
          created_at?: string;
          description?: string | null;
          id?: string;
          image_url?: string;
          inspection_id?: string;
          updated_at?: string;
          uploaded_by?: string;
        };
        Relationships: [
          {
            foreignKeyName: "inspection_images_inspection_id_fkey";
            columns: ["inspection_id"];
            isOneToOne: false;
            referencedRelation: "inspections";
            referencedColumns: ["id"];
          },
        ];
      };
      inspections: {
        Row: {
          building_age: string | null;
          building_name: string;
          building_type: string | null;
          created_at: string;
          created_by: string;
          id: string;
          inspection_date: string;
          inspection_type: string;
          inspector_id: string | null;
          inspector_name: string | null;
          location: string | null;
          owner_name: string | null;
          status: Database["public"]["Enums"]["inspection_status"];
          updated_at: string;
        };
        Insert: {
          building_age?: string | null;
          building_name: string;
          building_type?: string | null;
          created_at?: string;
          created_by: string;
          id?: string;
          inspection_date?: string;
          inspection_type?: string;
          inspector_id?: string | null;
          inspector_name?: string | null;
          location?: string | null;
          owner_name?: string | null;
          status?: Database["public"]["Enums"]["inspection_status"];
          updated_at?: string;
        };
        Update: {
          building_age?: string | null;
          building_name?: string;
          building_type?: string | null;
          created_at?: string;
          created_by?: string;
          id?: string;
          inspection_date?: string;
          inspection_type?: string;
          inspector_id?: string | null;
          inspector_name?: string | null;
          location?: string | null;
          owner_name?: string | null;
          status?: Database["public"]["Enums"]["inspection_status"];
          updated_at?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          created_at: string;
          email: string | null;
          full_name: string | null;
          id: string;
          updated_at: string;
        };
        Insert: {
          avatar_url?: string | null;
          created_at?: string;
          email?: string | null;
          full_name?: string | null;
          id: string;
          updated_at?: string;
        };
        Update: {
          avatar_url?: string | null;
          created_at?: string;
          email?: string | null;
          full_name?: string | null;
          id?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      reports: {
        Row: {
          approval_status: Database["public"]["Enums"]["report_status"];
          generated_at: string;
          generated_by: string;
          id: string;
          inspection_id: string;
          report_url: string | null;
          updated_at: string;
        };
        Insert: {
          approval_status?: Database["public"]["Enums"]["report_status"];
          generated_at?: string;
          generated_by: string;
          id?: string;
          inspection_id: string;
          report_url?: string | null;
          updated_at?: string;
        };
        Update: {
          approval_status?: Database["public"]["Enums"]["report_status"];
          generated_at?: string;
          generated_by?: string;
          id?: string;
          inspection_id?: string;
          report_url?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "reports_inspection_id_fkey";
            columns: ["inspection_id"];
            isOneToOne: false;
            referencedRelation: "inspections";
            referencedColumns: ["id"];
          },
        ];
      };
      user_roles: {
        Row: {
          created_at: string;
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      can_access_inspection: {
        Args: { _inspection_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
    };
    Enums: {
      app_role: "admin" | "engineer" | "inspector" | "viewer";
      inspection_status:
        "Draft" | "In Progress" | "Needs Review" | "Completed" | "High Priority" | "Critical";
      report_status: "Draft" | "Pending Approval" | "Approved" | "Rejected";
      severity_level: "Low" | "Moderate" | "High" | "Critical";
      verification_status: "Pending" | "Accepted" | "Edited" | "Rejected";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "engineer", "inspector", "viewer"],
      inspection_status: [
        "Draft",
        "In Progress",
        "Needs Review",
        "Completed",
        "High Priority",
        "Critical",
      ],
      report_status: ["Draft", "Pending Approval", "Approved", "Rejected"],
      severity_level: ["Low", "Moderate", "High", "Critical"],
      verification_status: ["Pending", "Accepted", "Edited", "Rejected"],
    },
  },
} as const;
