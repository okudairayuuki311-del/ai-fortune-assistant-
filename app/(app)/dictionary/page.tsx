import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { DictionarySearch } from "@/components/dictionary-search";
import { t } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/types/i18n";

export default async function DictionaryPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const profile = await ensureUserProfile(supabase, user!);
  const language: Locale = LOCALES.includes(profile.ui_language as Locale)
    ? (profile.ui_language as Locale)
    : "ja";

  const { data } = await supabase
    .from("dictionary_terms")
    .select("id, term, category, simple_explanation, usage_example, customer_friendly_phrase")
    .eq("language", language)
    .order("term");

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <span className="text-3xl">📚</span>
        <h1 className="text-xl font-semibold text-gold-300 mt-2">{t(language, "nav_dictionary")}</h1>
      </div>
      <DictionarySearch initialTerms={data ?? []} initialLanguage={language} />
    </div>
  );
}
