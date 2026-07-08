import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { ReadingForm } from "@/components/reading-form";
import { TodayFortuneCard } from "@/components/today-fortune-card";
import { MonthlyFortuneCard } from "@/components/monthly-fortune-card";
import { StatCard } from "@/components/ui/StatCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CATEGORIES, labelFor } from "@/lib/constants";
import { calendarResultSchema } from "@/lib/validators";
import { t } from "@/lib/i18n";
import type { Locale } from "@/types/i18n";
import { LOCALES } from "@/types/i18n";

const CATEGORY_ICON: Record<string, string> = {
  general: "🔮",
  love: "💗",
  reconciliation: "💔",
  one_sided_love: "🌙",
  marriage: "💍",
  work: "💼",
  career_change: "🧭",
  money: "💰",
  relationships: "🤝",
  family: "🏡",
  compatibility: "💞",
};

const CATEGORY_MENU_ITEMS = [
  { category: "general", descKey: "menuDescGeneral" as const },
  { category: "love", descKey: "menuDescLove" as const },
] as const;

const CATEGORY_MENU_ITEMS_2 = [
  { category: "work", descKey: "menuDescWork" as const },
  { category: "money", descKey: "menuDescMoney" as const },
] as const;

const CALENDAR_MENU_ITEMS = [
  { mode: "daily", icon: "☀️", labelKey: "dailyFortune" as const, descKey: "menuDescDaily" as const },
  { mode: "monthly", icon: "🌙", labelKey: "monthlyFortune" as const, descKey: "menuDescMonthly" as const },
  { mode: "yearly", icon: "🌟", labelKey: "yearlyFortune" as const, descKey: "menuDescYearly" as const },
] as const;

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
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

  const { count: readingCount } = await supabase
    .from("readings")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user!.id);

  const { data: recentReadings } = await supabase
    .from("readings")
    .select("id, customer_name, category, created_at")
    .order("created_at", { ascending: false })
    .limit(3);

  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  const { data: todayFortuneRow } = await supabase
    .from("fortune_calendar_results")
    .select("result_json")
    .eq("user_id", user!.id)
    .eq("fortune_type", "daily")
    .eq("target_date", today)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { data: monthlyFortuneRow } = await supabase
    .from("fortune_calendar_results")
    .select("result_json")
    .eq("user_id", user!.id)
    .eq("fortune_type", "monthly")
    .eq("target_month", currentMonth)
    .eq("target_year", currentYear)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const parsedTodayFortune = calendarResultSchema.safeParse(todayFortuneRow?.result_json);
  const parsedMonthlyFortune = calendarResultSchema.safeParse(monthlyFortuneRow?.result_json);

  const remaining = Math.max(
    0,
    profile.monthly_generation_limit - profile.monthly_generation_count
  );

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-3">
        <TodayFortuneCard
          hasBirthDate={Boolean(profile.birth_date)}
          birthDate={profile.birth_date}
          gender={profile.gender}
          outputLanguage={outputLanguage}
          initialResult={parsedTodayFortune.success ? parsedTodayFortune.data : null}
        />
        <MonthlyFortuneCard
          hasBirthDate={Boolean(profile.birth_date)}
          birthDate={profile.birth_date}
          gender={profile.gender}
          outputLanguage={outputLanguage}
          initialResult={parsedMonthlyFortune.success ? parsedMonthlyFortune.data : null}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard label={t(uiLanguage, "remainingGenerations")} value={remaining} />
        <StatCard label={t(uiLanguage, "recentReadingsCount")} value={readingCount ?? 0} />
      </div>

      <Link
        href="/guide"
        className="glass-card glass-card-hover !p-3 flex items-center gap-3 border-t border-gold-400/20"
      >
        <span className="text-xl shrink-0">🧭</span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-gold-300">
            {t(uiLanguage, "beginnerHelpLinkTitle")}
          </p>
          <p className="text-xs text-navy-300">{t(uiLanguage, "beginnerHelpLinkDesc")}</p>
        </div>
      </Link>

      <div>
        <SectionTitle title={t(uiLanguage, "createMenuTitle")} />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CATEGORY_MENU_ITEMS.map((item) => (
            <Link
              key={item.category}
              href={`/dashboard?category=${item.category}#reading-form`}
              className="glass-card glass-card-hover !p-4 flex flex-col items-center gap-1.5 text-center"
            >
              <span className="text-3xl">{CATEGORY_ICON[item.category]}</span>
              <span className="text-sm font-medium text-navy-50">
                {labelFor(CATEGORIES, item.category, uiLanguage)}
              </span>
              <span className="text-xs text-navy-300">{t(uiLanguage, item.descKey)}</span>
            </Link>
          ))}
          <Link
            href="/compatibility"
            className="glass-card glass-card-hover !p-4 flex flex-col items-center gap-1.5 text-center"
          >
            <span className="text-3xl">💞</span>
            <span className="text-sm font-medium text-navy-50">
              {t(uiLanguage, "compatibilityReading")}
            </span>
            <span className="text-xs text-navy-300">{t(uiLanguage, "menuDescCompatibility")}</span>
          </Link>
          {CATEGORY_MENU_ITEMS_2.map((item) => (
            <Link
              key={item.category}
              href={`/dashboard?category=${item.category}#reading-form`}
              className="glass-card glass-card-hover !p-4 flex flex-col items-center gap-1.5 text-center"
            >
              <span className="text-3xl">{CATEGORY_ICON[item.category]}</span>
              <span className="text-sm font-medium text-navy-50">
                {labelFor(CATEGORIES, item.category, uiLanguage)}
              </span>
              <span className="text-xs text-navy-300">{t(uiLanguage, item.descKey)}</span>
            </Link>
          ))}
          {CALENDAR_MENU_ITEMS.map((item) => (
            <Link
              key={item.mode}
              href={`/calendar?mode=${item.mode}`}
              className="glass-card glass-card-hover !p-4 flex flex-col items-center gap-1.5 text-center"
            >
              <span className="text-3xl">{item.icon}</span>
              <span className="text-sm font-medium text-navy-50">
                {t(uiLanguage, item.labelKey)}
              </span>
              <span className="text-xs text-navy-300">{t(uiLanguage, item.descKey)}</span>
            </Link>
          ))}
        </div>
      </div>

      <div id="reading-form" className="max-w-xl mx-auto w-full scroll-mt-4">
        <ReadingForm
          key={category ?? "__default__"}
          defaultOutputLanguage={outputLanguage}
          initialCategory={category}
        />
      </div>

      <div className="max-w-xl mx-auto w-full space-y-3">
        <SectionTitle title={t(uiLanguage, "recentHistory")} />
        {recentReadings && recentReadings.length > 0 ? (
          <div className="space-y-2">
            {recentReadings.map((r) => (
              <Link
                key={r.id}
                href={`/readings/${r.id}`}
                className="glass-card glass-card-hover !p-4 flex items-center justify-between gap-3"
              >
                <span className="flex items-center gap-2 text-sm text-navy-50 min-w-0">
                  <span className="text-lg shrink-0">{CATEGORY_ICON[r.category] ?? "🔮"}</span>
                  <span className="truncate">
                    {r.customer_name || "—"} ・ {labelFor(CATEGORIES, r.category, uiLanguage)}
                  </span>
                </span>
                <span className="text-xs text-navy-300 shrink-0">
                  {new Date(r.created_at).toLocaleDateString(uiLanguage)}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-navy-300">{t(uiLanguage, "noResults")}</p>
        )}
        <div className="flex gap-4 pt-1">
          <Link href="/history" className="text-sm text-gold-300 hover:underline">
            {t(uiLanguage, "viewAll")}
          </Link>
          <Link href="/dictionary" className="text-sm text-gold-300 hover:underline">
            {t(uiLanguage, "nav_dictionary")}
          </Link>
          <Link href="/guide" className="text-sm text-gold-300 hover:underline">
            {t(uiLanguage, "nav_guide")}
          </Link>
        </div>
      </div>
    </div>
  );
}
