import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

type Client = SupabaseClient<Database>;

export async function getGuideByCategory(
  supabase: Client,
  language: string,
  category: string
) {
  const { data } = await supabase
    .from("guide_contents")
    .select("*")
    .eq("language", language)
    .eq("category", category)
    .maybeSingle();

  return data;
}

export async function listGuides(supabase: Client, language: string) {
  const { data } = await supabase
    .from("guide_contents")
    .select("*")
    .eq("language", language)
    .order("category");

  return data ?? [];
}
