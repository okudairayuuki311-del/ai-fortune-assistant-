import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { HistoryDeleteButton } from "@/components/history-delete-button";
import { ReadingResult } from "@/components/reading-result";
import { LuckScoreBadge } from "@/components/ui/LuckScoreBadge";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { LuckLineChart } from "@/components/charts/LuckLineChart";
import { LuckBalanceChart } from "@/components/charts/LuckBalanceChart";
import { CATEGORIES, DIVINATION_METHODS, labelFor } from "@/lib/constants";
import { readingResultSchema } from "@/lib/validators";
import { t } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/types/i18n";

export default async function ReadingDetailPage({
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

  const outputLocale: Locale = LOCALES.includes(reading.output_language as Locale)
    ? (reading.output_language as Locale)
    : "ja";

  const parsedResult = readingResultSchema.safeParse(reading.result_json);
  const result = parsedResult.success ? parsedResult.data : null;

  const categoryLabel = labelFor(CATEGORIES, reading.category, locale);
  const methodLabel = reading.divination_method
    ? labelFor(DIVINATION_METHODS, reading.divination_method, locale)
    : null;

  return (
    <div className="space-y-4">
      <div className="premium-bg rounded-3xl p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-gold-400 uppercase tracking-wide">
              {methodLabel ?? ""} {methodLabel && "・"} {categoryLabel}
            </p>
            <h1 className="text-xl font-semibold text-navy-50 mt-0.5">
              {reading.report_title ?? reading.customer_name}
            </h1>
            <p className="text-xs text-navy-300 mt-1">
              {new Date(reading.created_at).toLocaleString(locale)}
            </p>
          </div>
          <HistoryDeleteButton id={reading.id} />
        </div>

        {result && (
          <>
            <div>
              <SectionTitle title={t(locale, "overallScore")} />
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 justify-items-center">
                <LuckScoreBadge score={result.scores.overall} label={t(locale, "overallScore")} size={72} />
                <LuckScoreBadge score={result.scores.love} label={t(locale, "loveScore")} size={64} />
                <LuckScoreBadge score={result.scores.work} label={t(locale, "workScore")} size={64} />
                <LuckScoreBadge score={result.scores.money} label={t(locale, "moneyScore")} size={64} />
                <LuckScoreBadge score={result.scores.relationship} label={t(locale, "relationshipScore")} size={64} />
                <LuckScoreBadge score={result.scores.health} label={t(locale, "healthScore")} size={64} />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass-card border-t border-gold-400/20">
                <p className="text-xs font-medium text-navy-300 mb-1">
                  {t(locale, "todayKeyword")}
                </p>
                <p className="text-2xl font-bold text-gold-300">{result.todayKeyword}</p>
              </div>
              <div className="glass-card border-t border-gold-400/20">
                <p className="text-xs font-medium text-navy-300 mb-1">
                  {t(locale, "next3DaysFocus")}
                </p>
                <p className="text-sm text-navy-100 whitespace-pre-line">
                  {result.next3DaysFocus}
                </p>
              </div>
            </div>

            <div>
              <SectionTitle title={t(locale, "yearlyLuckChartTitle")} />
              <LuckLineChart data={result.yearlyLuck} />
            </div>

            <div>
              <SectionTitle title={t(locale, "balanceChartTitle")} />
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
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass-card">
                <p className="text-sm font-semibold text-gold-300 mb-2">
                  {t(locale, "luckyItem")}
                </p>
                <ul className="text-sm text-navy-100 space-y-1">
                  <li>
                    {t(locale, "luckyColor")}: {result.luckyItems.color}
                  </li>
                  <li>
                    {t(locale, "luckyNumber")}: {result.luckyItems.number}
                  </li>
                  <li>
                    {t(locale, "luckyDirection")}: {result.luckyItems.direction}
                  </li>
                  <li>
                    {t(locale, "luckyItem")}: {result.luckyItems.item}
                  </li>
                  <li>
                    {t(locale, "luckyAction")}: {result.luckyItems.action}
                  </li>
                </ul>
              </div>
              <div className="glass-card">
                <p className="text-sm font-semibold text-gold-300 mb-2">
                  {t(locale, "cautionPoints")}
                </p>
                <ul className="text-sm text-navy-100 space-y-1 list-disc list-inside">
                  {result.cautionPoints.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="text-xs text-navy-300 border-t border-white/10 pt-3">
              {t(locale, "disclaimer")}
            </p>

            <Link
              href={`/readings/${reading.id}/report`}
              target="_blank"
              className="premium-btn inline-flex"
            >
              {t(locale, "exportReport")}
            </Link>
          </>
        )}
      </div>

      <ReadingResult
        readingId={reading.id}
        readingText={reading.reading_text ?? ""}
        category={reading.category}
        outputLanguage={outputLocale}
        customerName={reading.customer_name ?? ""}
        question={reading.question ?? ""}
        initialSocialPost={reading.social_post_text}
        initialReply={reading.reply_text}
      />
    </div>
  );
}
