import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { TemplateList } from "@/components/template-list";
import { t } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/types/i18n";

export default async function TemplatesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const profile = await ensureUserProfile(supabase, user!);
  const language: Locale = LOCALES.includes(profile.ui_language as Locale)
    ? (profile.ui_language as Locale)
    : "ja";

  const { data } = await supabase
    .from("reading_templates")
    .select("id, category, title, template_text")
    .eq("language", language)
    .order("category");

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <span className="text-3xl">📝</span>
        <h1 className="text-xl font-semibold text-gold-300 mt-2">{t(language, "nav_templates")}</h1>
      </div>
      <TemplateList initialTemplates={data ?? []} initialLanguage={language} />
    </div>
  );
}
