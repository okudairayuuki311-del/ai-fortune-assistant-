import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { CalendarPanel } from "@/components/calendar-panel";
import { t } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/types/i18n";
import type { FortuneType } from "@/types/calendar";

const VALID_MODES: FortuneType[] = ["daily", "monthly", "yearly"];

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const { mode } = await searchParams;
  const initialMode = VALID_MODES.includes(mode as FortuneType)
    ? (mode as FortuneType)
    : undefined;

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

  const { data: history } = await supabase
    .from("fortune_calendar_results")
    .select("id, fortune_type, target_date, target_month, target_year, divination_method, created_at, result_json")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })
    .limit(20);

  return (
    <div className="max-w-xl mx-auto">
      <div className="text-center mb-6">
        <span className="text-3xl">📅</span>
        <h1 className="text-xl font-semibold text-gold-300 mt-2">
          {t(uiLanguage, "fortuneCalendar")}
        </h1>
      </div>
      <CalendarPanel
        key={initialMode ?? "daily"}
        defaultOutputLanguage={outputLanguage}
        initialMode={initialMode}
        initialHistory={history ?? []}
      />
    </div>
  );
}
