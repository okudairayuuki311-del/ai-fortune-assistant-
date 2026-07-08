import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { SettingsForm } from "@/components/settings-form";
import { t } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/types/i18n";

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const profile = await ensureUserProfile(supabase, user!);

  const uiLanguage: Locale = LOCALES.includes(profile.ui_language as Locale)
    ? (profile.ui_language as Locale)
    : "ja";
  const outputLanguage: Locale = LOCALES.includes(profile.output_language as Locale)
    ? (profile.output_language as Locale)
    : "ja";

  return (
    <div>
      <div className="mb-6">
        <span className="text-3xl">⚙️</span>
        <h1 className="text-xl font-semibold text-gold-300 mt-2">{t(uiLanguage, "nav_settings")}</h1>
      </div>
      <SettingsForm
        initialDisplayName={profile.display_name ?? ""}
        initialBusinessName={profile.business_name ?? ""}
        initialUiLanguage={uiLanguage}
        initialOutputLanguage={outputLanguage}
        initialBirthDate={profile.birth_date ?? ""}
        initialGender={profile.gender ?? ""}
      />
    </div>
  );
}
