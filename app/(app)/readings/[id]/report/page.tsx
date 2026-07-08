import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { readingResultSchema } from "@/lib/validators";
import { CATEGORIES, DIVINATION_METHODS, labelFor } from "@/lib/constants";
import { PrintableReport } from "@/components/report/PrintableReport";
import { ReportCover } from "@/components/report/ReportCover";
import { ReportSection } from "@/components/report/ReportSection";
import { ReportMiniCard } from "@/components/report/ReportMiniCard";
import { LuckLineChart } from "@/components/charts/LuckLineChart";
import { LuckBalanceChart } from "@/components/charts/LuckBalanceChart";
import { CompatibilityRadar } from "@/components/charts/CompatibilityRadar";
import { describeBalance, paragraphize } from "@/lib/reading-insights";
import { t } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/types/i18n";

export default async function ReadingReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data: reading } = await supabase
    .from("readings")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!reading) {
    notFound();
  }

  const profile = await ensureUserProfile(supabase, user!);
  const locale: Locale = LOCALES.includes(profile.ui_language as Locale)
    ? (profile.ui_language as Locale)
    : "ja";

  const parsed = readingResultSchema.safeParse(reading.result_json);
  if (!parsed.success) {
    notFound();
  }
  const result = parsed.data;
  const outputLocale: Locale = LOCALES.includes(reading.output_language as Locale)
    ? (reading.output_language as Locale)
    : locale;

  const categoryLabel = labelFor(CATEGORIES, reading.category, locale);
  const methodLabel = reading.divination_method
    ? labelFor(DIVINATION_METHODS, reading.divination_method, locale)
    : null;

  const sortedByScore = [...result.yearlyLuck].sort((a, b) => b.score - a.score);
  const goodPeriods = sortedByScore.slice(0, 3);
  const cautionPeriodsList = [...sortedByScore].reverse().slice(0, 3);
  const balanceCommentary = describeBalance(result.scores, outputLocale);

  const fortuneTellerName = profile.business_name || profile.display_name || null;

  return (
    <PrintableReport printLabel={t(locale, "printButton")}>
      <ReportCover
        title={reading.report_title ?? `${reading.customer_name} 様の鑑定書`}
        customerName={reading.customer_name ?? ""}
        date={new Date(reading.created_at).toLocaleDateString(locale)}
        categoryLabel={categoryLabel}
        methodLabel={methodLabel}
        fortuneTellerName={fortuneTellerName}
      />

      <div className="report-page">
        {/* 1. 鑑定サマリー */}
        <ReportSection title={t(locale, "readingSummaryTitle")} intro={t(locale, "introSummary")}>
          <div className="break-inside-avoid">
            <p className="text-sm font-semibold text-gray-500 mb-1">{t(locale, "overallReading")}</p>
            <p className="text-sm leading-relaxed whitespace-pre-line break-words">
              {paragraphize(result.summary, outputLocale)}
            </p>
          </div>
          <div className="break-inside-avoid">
            <p className="text-sm font-semibold text-gray-500 mb-1">{t(locale, "basicPersonality")}</p>
            <p className="text-sm leading-relaxed whitespace-pre-line break-words">
              {paragraphize(result.personality, outputLocale)}
            </p>
          </div>
          <div className="break-inside-avoid">
            <p className="text-sm font-semibold text-gray-500 mb-1">{t(locale, "currentLuckSection")}</p>
            <p className="text-sm leading-relaxed whitespace-pre-line break-words">
              {paragraphize(result.currentLuck, outputLocale)}
            </p>
          </div>
          <div className="break-inside-avoid rounded-lg border-l-4 border-gold-400 bg-gold-50/50 pl-4 py-3">
            <p className="text-sm leading-relaxed whitespace-pre-line italic text-gray-700 break-words">
              {result.closingMessage}
            </p>
          </div>
        </ReportSection>

        {/* 2. 運気バランス */}
        <ReportSection title={t(locale, "balanceChartTitle")} intro={t(locale, "introBalance")}>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 break-inside-avoid">
            <ReportMiniCard label={t(locale, "overallScore")} value={`${result.scores.overall}`} />
            <ReportMiniCard label={t(locale, "loveScore")} value={`${result.scores.love}`} />
            <ReportMiniCard label={t(locale, "workScore")} value={`${result.scores.work}`} />
            <ReportMiniCard label={t(locale, "moneyScore")} value={`${result.scores.money}`} />
            <ReportMiniCard label={t(locale, "relationshipScore")} value={`${result.scores.relationship}`} />
            <ReportMiniCard label={t(locale, "healthScore")} value={`${result.scores.health}`} />
          </div>

          <div className="break-inside-avoid">
            <div className="flex justify-center">
              <LuckBalanceChart
                scores={{
                  love: result.scores.love,
                  work: result.scores.work,
                  money: result.scores.money,
                  relationship: result.scores.relationship,
                  health: result.scores.health,
                }}
                labels={{
                  love: t(locale, "loveScore"),
                  work: t(locale, "workScore"),
                  money: t(locale, "moneyScore"),
                  relationship: t(locale, "relationshipScore"),
                  health: t(locale, "healthScore"),
                }}
                dark={false}
              />
            </div>
            <p className="text-sm font-semibold text-gold-700 mt-2 mb-1">
              {t(locale, "balanceCommentaryTitle")}
            </p>
            <p className="text-sm leading-relaxed text-gray-700">{balanceCommentary}</p>
          </div>
        </ReportSection>

        {/* 3. 詳細鑑定 */}
        <ReportSection title={t(locale, "detailedReadingTitle")} intro={t(locale, "introDetailed")}>
          <div className="break-inside-avoid">
            <p className="text-sm font-semibold text-gray-500 mb-1">{t(locale, "categoryReadingTitle")}</p>
            <p className="text-sm leading-relaxed whitespace-pre-line break-words">
              {paragraphize(result.categoryReading, outputLocale)}
            </p>
          </div>
          <div className="break-inside-avoid">
            <p className="text-sm font-semibold text-gray-500 mb-1">{t(locale, "adviceTitle")}</p>
            <p className="text-sm leading-relaxed whitespace-pre-line break-words">
              {paragraphize(result.advice, outputLocale)}
            </p>
          </div>

          <div className="break-inside-avoid">
            <p className="text-sm font-semibold text-gold-700 mb-2">
              {t(locale, "yearlyLuckChartTitle")}
            </p>
            <LuckLineChart data={result.yearlyLuck} dark={false} />
            <div className="grid grid-cols-2 gap-6 text-sm mt-3">
              <div>
                <p className="font-semibold text-gray-500 mb-1">{t(locale, "goodPeriods")}</p>
                <ul className="list-disc list-inside space-y-0.5">
                  {goodPeriods.map((p) => (
                    <li key={p.month}>{p.month}（{p.score}）</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-gray-500 mb-1">{t(locale, "cautionPeriods")}</p>
                <ul className="list-disc list-inside space-y-0.5">
                  {cautionPeriodsList.map((p) => (
                    <li key={p.month}>{p.month}（{p.score}）</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <table className="w-full text-xs break-inside-avoid">
            <tbody>
              {result.yearlyLuck.map((p) => (
                <tr key={p.month} className="border-b border-gray-100">
                  <td className="py-1.5 pr-3 text-gray-500 whitespace-nowrap align-top">
                    {p.month}（{p.score}）
                  </td>
                  <td className="py-1.5 text-gray-700 break-words">{p.message}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="break-inside-avoid">
            <p className="text-sm font-semibold text-gold-700 mb-2">
              {t(locale, "compatibilityChartTitle")}
            </p>
            <div className="flex justify-center">
              <CompatibilityRadar
                scores={result.compatibility}
                labels={{
                  values: t(locale, "valuesScore"),
                  love: t(locale, "loveScore"),
                  marriage: t(locale, "marriageScore"),
                  communication: t(locale, "communicationScore"),
                  moneySense: t(locale, "moneySenseScore"),
                  future: t(locale, "futureScore"),
                }}
                dark={false}
              />
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-gold-700 mb-2">{t(locale, "luckyItem")}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 break-inside-avoid">
              <ReportMiniCard label={t(locale, "luckyColor")} value={result.luckyItems.color} />
              <ReportMiniCard label={t(locale, "luckyNumber")} value={result.luckyItems.number} />
              <ReportMiniCard label={t(locale, "luckyDirection")} value={result.luckyItems.direction} />
              <ReportMiniCard label={t(locale, "luckyItem")} value={result.luckyItems.item} />
              <ReportMiniCard label={t(locale, "luckyAction")} value={result.luckyItems.action} />
            </div>
          </div>
        </ReportSection>

        {/* 4. 今日の開運キーワード */}
        <ReportSection title={t(locale, "todayKeyword")} intro={t(locale, "introKeyword")}>
          <div className="break-inside-avoid rounded-xl border border-gold-300 bg-gold-50/60 py-6 text-center">
            <p className="text-2xl font-bold text-gold-700 break-words px-4">{result.todayKeyword}</p>
          </div>
        </ReportSection>

        {/* 5. 3日以内に意識すること */}
        <ReportSection title={t(locale, "next3DaysFocus")} intro={t(locale, "introFocus")}>
          <p className="text-sm leading-relaxed whitespace-pre-line break-inside-avoid break-words">
            {result.next3DaysFocus}
          </p>
        </ReportSection>

        {/* 6. DM返信文 */}
        {reading.reply_text && (
          <ReportSection title={t(locale, "dmReplyTitle")} intro={t(locale, "introReply")}>
            <p className="text-sm leading-relaxed whitespace-pre-line break-inside-avoid break-words">
              {reading.reply_text}
            </p>
          </ReportSection>
        )}

        {/* 7. 注意事項・免責文 */}
        <ReportSection title={t(locale, "cautionDisclaimerTitle")} intro={t(locale, "introCaution")}>
          <div className="grid sm:grid-cols-2 gap-2 break-inside-avoid">
            {result.cautionPoints.map((point, idx) => (
              <ReportMiniCard key={idx} label={`${t(locale, "cautionPoints")} ${idx + 1}`} value={point} />
            ))}
          </div>
          <p className="text-xs text-gray-500 border-t border-gray-200 pt-4 break-inside-avoid">
            {t(locale, "disclaimer")}
          </p>
        </ReportSection>
      </div>
    </PrintableReport>
  );
}
