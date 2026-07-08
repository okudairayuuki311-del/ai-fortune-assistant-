export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users_profile: {
        Row: {
          id: string;
          user_id: string;
          ui_language: string;
          output_language: string;
          display_name: string | null;
          business_name: string | null;
          birth_date: string | null;
          gender: string | null;
          plan: string;
          monthly_generation_limit: number;
          monthly_generation_count: number;
          usage_month: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          ui_language?: string;
          output_language?: string;
          display_name?: string | null;
          business_name?: string | null;
          birth_date?: string | null;
          gender?: string | null;
          plan?: string;
          monthly_generation_limit?: number;
          monthly_generation_count?: number;
          usage_month?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          ui_language?: string;
          output_language?: string;
          display_name?: string | null;
          business_name?: string | null;
          birth_date?: string | null;
          gender?: string | null;
          plan?: string;
          monthly_generation_limit?: number;
          monthly_generation_count?: number;
          usage_month?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      readings: {
        Row: {
          id: string;
          user_id: string;
          customer_name: string | null;
          birth_date: string | null;
          gender: string | null;
          category: string;
          question: string | null;
          tone: string;
          output_language: string;
          partner_birth_date: string | null;
          partner_gender: string | null;
          relationship_status: string | null;
          contact_frequency: string | null;
          current_problem: string | null;
          desired_future: string | null;
          reading_text: string | null;
          social_post_text: string | null;
          reply_text: string | null;
          divination_method: string | null;
          reading_type: string | null;
          result_json: Json | null;
          overall_score: number | null;
          report_title: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          customer_name?: string | null;
          birth_date?: string | null;
          gender?: string | null;
          category: string;
          question?: string | null;
          tone: string;
          output_language?: string;
          partner_birth_date?: string | null;
          partner_gender?: string | null;
          relationship_status?: string | null;
          contact_frequency?: string | null;
          current_problem?: string | null;
          desired_future?: string | null;
          reading_text?: string | null;
          social_post_text?: string | null;
          reply_text?: string | null;
          divination_method?: string | null;
          reading_type?: string | null;
          result_json?: Json | null;
          overall_score?: number | null;
          report_title?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["readings"]["Insert"]>;
        Relationships: [];
      };
      dictionary_terms: {
        Row: {
          id: string;
          language: string;
          term: string;
          category: string | null;
          simple_explanation: string | null;
          usage_example: string | null;
          customer_friendly_phrase: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          language?: string;
          term: string;
          category?: string | null;
          simple_explanation?: string | null;
          usage_example?: string | null;
          customer_friendly_phrase?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["dictionary_terms"]["Insert"]>;
        Relationships: [];
      };
      reading_templates: {
        Row: {
          id: string;
          language: string;
          category: string;
          title: string;
          template_text: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          language?: string;
          category: string;
          title: string;
          template_text: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["reading_templates"]["Insert"]>;
        Relationships: [];
      };
      guide_contents: {
        Row: {
          id: string;
          language: string;
          category: string;
          title: string;
          content: string | null;
          questions_to_ask: string | null;
          caution_points: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          language?: string;
          category: string;
          title: string;
          content?: string | null;
          questions_to_ask?: string | null;
          caution_points?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["guide_contents"]["Insert"]>;
        Relationships: [];
      };
      social_post_templates: {
        Row: {
          id: string;
          language: string;
          platform: string;
          category: string | null;
          title: string;
          template_text: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          language?: string;
          platform: string;
          category?: string | null;
          title: string;
          template_text: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["social_post_templates"]["Insert"]>;
        Relationships: [];
      };
      divination_methods: {
        Row: {
          id: string;
          code: string;
          language: string;
          name: string | null;
          description: string | null;
          suitable_for: string | null;
          required_inputs: string | null;
          beginner_guide: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          language?: string;
          name?: string | null;
          description?: string | null;
          suitable_for?: string | null;
          required_inputs?: string | null;
          beginner_guide?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["divination_methods"]["Insert"]>;
        Relationships: [];
      };
      compatibility_readings: {
        Row: {
          id: string;
          user_id: string;
          name: string | null;
          birth_date: string | null;
          birth_time: string | null;
          gender: string | null;
          partner_name: string | null;
          partner_birth_date: string | null;
          partner_birth_time: string | null;
          partner_gender: string | null;
          relationship_status: string | null;
          question: string | null;
          divination_method: string | null;
          output_language: string | null;
          result_json: Json | null;
          overall_score: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name?: string | null;
          birth_date?: string | null;
          birth_time?: string | null;
          gender?: string | null;
          partner_name?: string | null;
          partner_birth_date?: string | null;
          partner_birth_time?: string | null;
          partner_gender?: string | null;
          relationship_status?: string | null;
          question?: string | null;
          divination_method?: string | null;
          output_language?: string | null;
          result_json?: Json | null;
          overall_score?: number | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["compatibility_readings"]["Insert"]>;
        Relationships: [];
      };
      fortune_calendar_results: {
        Row: {
          id: string;
          user_id: string;
          birth_date: string | null;
          gender: string | null;
          divination_method: string | null;
          fortune_type: string | null;
          target_date: string | null;
          target_month: number | null;
          target_year: number | null;
          output_language: string | null;
          result_json: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          birth_date?: string | null;
          gender?: string | null;
          divination_method?: string | null;
          fortune_type?: string | null;
          target_date?: string | null;
          target_month?: number | null;
          target_year?: number | null;
          output_language?: string | null;
          result_json?: Json | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["fortune_calendar_results"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
}
