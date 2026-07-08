import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { compatibilityResultSchema } from "@/lib/validators";
import { DIVINATION_METHODS, GENDERS, RELATIONSHIP_STATUSES, labelFor } from "@/lib/constants";
import { PrintableReport } from "@/components/report/PrintableReport";
import { ReportCover } from "@/components/report/ReportCover";
import { ReportSection } from "@/components/report/ReportSection";
import { ReportMiniCard } from "@/components/report/ReportMiniCard";
import { CompatibilityRadar } from "@/components/charts/CompatibilityRadar";
import { paragraphize } from "@/lib/reading-insights";
import { describeCompatibilityBalance, describeFutureOutlook } from "@/lib/compatibility-insights";
import { t } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/types/i18n";

export default async function CompatibilityReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data: compat } = await supabase
    .from("compatibility_readings")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!compat) {
    notFound();
  }

  const profile = await ensureUserProfile(supabase, user!);
  const locale: Locale = LOCALES.includes(profile.ui_language as Locale)
    ? (profile.ui_language as Locale)
    : "ja";

  const parsed = compatibilityResultSchema.safeParse(compat.result_json);
  if (!parsed.success) {
    notFound();
  }
  const result = parsed.data;
  const outputLocale: Locale = LOCALES.includes(compat.output_language as Locale)
    ? (compat.output_language as Locale)
    : locale;

  const methodLabel = compat.divination_method
    ? labelFor(DIVINATION_METHODS, compat.divination_method, locale)
    : null;
  const fortuneTellerName = profile.business_name || profile.display_name || null;

  const genderLabel = compat.gender ? labelFor(GENDERS, compat.gender, locale) : null;
  const partnerGenderLabel = compat.partner_gender
    ? labelFor(GENDERS, compat.partner_gender, locale)
    : null;
  const relationshipStatusLabel = compat.relationship_status
    ? labelFor(RELATIONSHIP_STATUSES, compat.relationship_status, locale)
    : null;

  const balanceCommentary = describeCompatibilityBalance(result.scores, outputLocale);
  const futureOutlook = describeFutureOutlook(result.scores.future, outputLocale);

  return (
    <PrintableReport printLabel={t(locale, "printButton")}>
      <ReportCover
        brandTitle="Premium Compatibility Report"
        emoji="💞"
        title={t(locale, "compatibilityPage")}
        customerName={compat.name ?? ""}
        partnerName={compat.partner_name ?? ""}
        date={new Date(compat.created_at).toLocaleDateString(locale)}
        methodLabel={methodLabel}
        fortuneTellerName={fortuneTellerName}
      />

      <div className="report-page">
        {/* 1. 相性診断サマリー */}
        <ReportSection
          title={t(locale, "compatibilitySummaryTitle")}
          intro={t(locale, "introCompatSummary")}
        >
          <p className="text-sm leading-relaxed whitespace-pre-line break-inside-avoid break-words">
            {paragraphize(result.summary, outputLocale)}
          </p>
          {result.closingMessage && (
            <div className="break-inside-avoid rounded-lg border-l-4 border-gold-400 bg-gold-50/50 pl-4 py-3">
              <p className="text-sm leading-relaxed whitespace-pre-line italic text-gray-700 break-words">
                {result.closingMessage}
              </p>
            </div>
          )}
        </ReportSection>

        {/* 2. 2人の基本情報 */}
        <ReportSection title={t(locale, "basicInfoTitle")} intro={t(locale, "introBasicInfo")}>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="break-inside-avoid rounded-xl border border-gold-200 bg-gold-50/40 p-4 space-y-2">
              <p className="text-xs font-semibold text-gold-700 uppercase tracking-wide">
                {t(locale, "yourInfo")}
              </p>
              <p className="text-sm font-semibold text-gray-800 break-words">{compat.name}</p>
              <div className="text-sm text-gray-600 space-y-1">
                {compat.birth_date && (
                  <p>
                    {t(locale, "birthDate")}: {compat.birth_date}
                  </p>
                )}
                {compat.birth_time && (
                  <p>
                    {t(locale, "birthTime")}: {compat.birth_time}
                  </p>
                )}
                {genderLabel && (
                  <p>
                    {t(locale, "gender")}: {genderLabel}
                  </p>
                )}
              </div>
            </div>
            <div className="break-inside-avoid rounded-xl border border-gold-200 bg-gold-50/40 p-4 space-y-2">
              <p className="text-xs font-semibold text-gold-700 uppercase tracking-wide">
                {t(locale, "partnerInfo")}
              </p>
              <p className="text-sm font-semibold text-gray-800 break-words">{compat.partner_name}</p>
              <div className="text-sm text-gray-600 space-y-1">
                {compat.partner_birth_date && (
                  <p>
                    {t(locale, "birthDate")}: {compat.partner_birth_date}
                  </p>
                )}
                {compat.partner_birth_time && (
                  <p>
                    {t(locale, "birthTime")}: {compat.partner_birth_time}
                  </p>
                )}
                {partnerGenderLabel && (
                  <p>
                    {t(locale, "gender")}: {partnerGenderLabel}
                  </p>
                )}
              </div>
            </div>
          </div>
          {relationshipStatusLabel && (
            <div className="break-inside-avoid">
              <ReportMiniCard label={t(locale, "relationshipStatus")} value={relationshipStatusLabel} />
            </div>
          )}
          {compat.question && (
            <div className="break-inside-avoid">
              <p className="text-sm font-semibold text-gray-500 mb-1">{t(locale, "question")}</p>
              <p className="text-sm leading-relaxed whitespace-pre-line break-words">
                {paragraphize(compat.question, outputLocale)}
              </p>
            </div>
          )}
        </ReportSection>

        {/* 3. 総合相性スコア */}
        <ReportSection
          title={t(locale, "overallCompatibilityScoreTitle")}
          intro={t(locale, "introOverallCompatScore")}
        >
          <div className="break-inside-avoid flex flex-col items-center justify-center rounded-2xl border-2 border-gold-400 bg-gold-50/50 py-8">
            <p className="text-5xl font-bold text-gold-600 leading-none">{result.scores.overall}</p>
            <p className="text-xs tracking-[0.3em] text-gray-500 uppercase mt-2">/ 100</p>
          </div>
        </ReportSection>

        {/* 4. 相性バランス */}
        <ReportSection
          title={t(locale, "compatibilityBalanceTitle")}
          intro={t(locale, "introCompatBalance")}
        >
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 break-inside-avoid">
            <ReportMiniCard label={t(locale, "valuesScore")} value={`${result.scores.values}`} />
            <ReportMiniCard label={t(locale, "loveScore")} value={`${result.scores.love}`} />
            <ReportMiniCard label={t(locale, "marriageScore")} value={`${result.scores.marriage}`} />
            <ReportMiniCard label={t(locale, "communicationScore")} value={`${result.scores.communication}`} />
            <ReportMiniCard label={t(locale, "moneySenseScore")} value={`${result.scores.moneySense}`} />
          </div>
          <div className="break-inside-avoid">
            <div className="flex justify-center">
              <CompatibilityRadar
                scores={result.scores}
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
            <p className="text-sm font-semibold text-gold-700 mt-2 mb-1">
              {t(locale, "balanceCommentaryTitle")}
            </p>
            <p className="text-sm leading-relaxed text-gray-700">{balanceCommentary}</p>
          </div>
        </ReportSection>

        {/* 5. 2人の強み */}
        <ReportSection title={t(locale, "strengths")} intro={t(locale, "introStrengths")}>
          <div className="grid sm:grid-cols-2 gap-2 break-inside-avoid">
            {result.strengths.map((point, idx) => (
              <ReportMiniCard key={idx} label={`${t(locale, "strengths")} ${idx + 1}`} value={point} />
            ))}
          </div>
        </ReportSection>

        {/* 6. すれ違いやすいポイント */}
        <ReportSection
          title={t(locale, "misalignmentPointsTitle")}
          intro={t(locale, "introMisalignment")}
        >
          <div className="grid sm:grid-cols-2 gap-2 break-inside-avoid">
            {result.cautionPoints.map((point, idx) => (
              <ReportMiniCard key={idx} label={`${t(locale, "cautionPoints")} ${idx + 1}`} value={point} />
            ))}
          </div>
        </ReportSection>

        {/* 7. 関係を良くするためのアドバイス */}
        <ReportSection
          title={t(locale, "improvementAdvice")}
          intro={t(locale, "introImprovementAdvice")}
        >
          <p className="text-sm leading-relaxed whitespace-pre-line break-inside-avoid break-words">
            {paragraphize(result.improvementAdvice, outputLocale)}
          </p>
        </ReportSection>

        {/* 8. 今後3か月の関係運 */}
        <ReportSection title={t(locale, "futureOutlookTitle")} intro={t(locale, "introFutureOutlook")}>
          <div className="break-inside-avoid rounded-lg border-l-4 border-gold-400 bg-gold-50/50 pl-4 py-3">
            <p className="text-sm leading-relaxed text-gray-700">{futureOutlook}</p>
          </div>
        </ReportSection>

        {/* 9. 注意事項・免責文 */}
        <ReportSection title={t(locale, "cautionDisclaimerTitle")} intro={t(locale, "introCaution")}>
          <p className="text-xs text-gray-500 border-t border-gray-200 pt-4 break-inside-avoid">
            {t(locale, "disclaimer")}
          </p>
        </ReportSection>
      </div>
    </PrintableReport>
  );
}
