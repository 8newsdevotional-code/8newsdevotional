export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      articles: {
        Row: {
          id: string;
          slug: string;
          title: string;
          subtitle: string | null;
          excerpt: string;
          content: Json;
          hero_image_url: string;
          image_alt: string;
          category_id: string;
          author_id: string;
          status: string;
          published_at: string | null;
          updated_at: string;
          reading_time: number;
          featured: boolean;
          breaking: boolean;
          trending_score: number;
          seo_title: string | null;
          seo_description: string | null;
        };
        Insert: Record<string, unknown>;
        Update: Record<string, unknown>;
      };
      categories: {
        Row: {
          id: string;
          name: string;
          name_en: string;
          slug: string;
          description: string;
          color: string;
        };
        Insert: Record<string, unknown>;
        Update: Record<string, unknown>;
      };
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          role_id: string;
          avatar_url: string | null;
          is_active: boolean;
        };
        Insert: Record<string, unknown>;
        Update: Record<string, unknown>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
