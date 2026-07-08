import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { listGuides } from "@/lib/guide";
import { t } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/types/i18n";

export default async function GuidePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const profile = await ensureUserProfile(supabase, user!);
  const locale: Locale = LOCALES.includes(profile.ui_language as Locale)
    ? (profile.ui_language as Locale)
    : "ja";

  const guides = await listGuides(supabase, locale);

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="text-center mb-2">
        <span className="text-3xl">🧭</span>
        <h1 className="text-xl font-semibold text-gold-300 mt-2">{t(locale, "nav_guide")}</h1>
      </div>
      {guides.length === 0 && <p className="text-sm text-navy-300">{t(locale, "noResults")}</p>}
      {guides.map((guide) => (
        <div key={guide.id} className="glass-card glass-card-hover space-y-3">
          <p className="font-semibold text-gold-300">{guide.title}</p>
          {guide.content && (
            <div>
              <p className="text-xs font-medium text-navy-300 mb-1">
                {t(locale, "guidePointsToCheck")}
              </p>
              <p className="text-sm text-navy-100 whitespace-pre-line">{guide.content}</p>
            </div>
          )}
          {guide.questions_to_ask && (
            <div>
              <p className="text-xs font-medium text-navy-300 mb-1">
                {t(locale, "guideQuestionsToAsk")}
              </p>
              <p className="text-sm text-navy-100 whitespace-pre-line">
                {guide.questions_to_ask}
              </p>
            </div>
          )}
          {guide.caution_points && (
            <div>
              <p className="text-xs font-medium text-navy-300 mb-1">
                {t(locale, "guideCautionPoints")}
              </p>
              <p className="text-sm text-navy-100 whitespace-pre-line">
                {guide.caution_points}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
