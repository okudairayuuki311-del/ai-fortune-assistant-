import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { MethodsSearch } from "@/components/methods-search";
import { t } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/types/i18n";

export default async function MethodsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const profile = await ensureUserProfile(supabase, user!);
  const language: Locale = LOCALES.includes(profile.ui_language as Locale)
    ? (profile.ui_language as Locale)
    : "ja";

  const { data } = await supabase
    .from("divination_methods")
    .select("id, code, name, description, suitable_for, required_inputs, beginner_guide")
    .eq("language", language)
    .order("name");

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <span className="text-3xl">🔮</span>
        <h1 className="text-xl font-semibold text-gold-300 mt-2">
          {t(language, "divinationMethods")}
        </h1>
        <p className="text-sm text-navy-300 mt-1">{t(language, "methodsPageSubtitle")}</p>
      </div>
      <MethodsSearch initialMethods={data ?? []} initialLanguage={language} />
    </div>
  );
}