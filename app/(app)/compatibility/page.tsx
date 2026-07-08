import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { CompatibilityForm } from "@/components/compatibility-form";
import { t } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/types/i18n";

export default async function CompatibilityPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const profile = await ensureUserProfile(supabase, user!);
  const outputLanguage: Locale = LOCALES.includes(profile.output_language as Locale)
    ? (profile.output_language as Locale)
    : "ja";
  const uiLanguage: Locale = LOCALES.includes(profile.ui_language as Locale)
    ? (profile.ui_language as Locale)
    : "ja";

  return (
    <div className="max-w-xl mx-auto">
      <div className="text-center mb-6">
        <span className="text-3xl">💞</span>
        <h1 className="text-xl font-semibold text-gold-300 mt-2">
          {t(uiLanguage, "compatibilityPage")}
        </h1>
        <p className="text-sm text-navy-300 mt-1">{t(uiLanguage, "compatibilitySubtitle")}</p>
      </div>
      <CompatibilityForm defaultOutputLanguage={outputLanguage} />
    </div>
  );
}
