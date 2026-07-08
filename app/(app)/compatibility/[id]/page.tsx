import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ensureUserProfile } from "@/lib/profile";
import { HistoryDeleteButton } from "@/components/history-delete-button";
import { CopyButton } from "@/components/copy-button";
import { LuckScoreBadge } from "@/components/ui/LuckScoreBadge";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CompatibilityRadar } from "@/components/charts/CompatibilityRadar";
import { compatibilityResultSchema } from "@/lib/validators";
import { DIVINATION_METHODS, labelFor } from "@/lib/constants";
import { t } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/types/i18n";

export default async function CompatibilityResultPage({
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
  const result = parsed.success ? parsed.data : null;

  const methodLabel = compat.divination_method
    ? labelFor(DIVINATION_METHODS, compat.divination_method, locale)
    : null;

  const copyText = result
    ? [
        result.summary,
        `${t(locale, "strengths")}:`,
        ...result.strengths.map((s) => `・${s}`),
        `${t(locale, "cautionPoints")}:`,
        ...result.cautionPoints.map((c) => `・${c}`),
        `${t(locale, "relationshipAdvice")}:`,
        result.improvementAdvice,
        result.closingMessage,
      ]
        .filter(Boolean)
        .join("\n")
    : "";

  return (
    <div className="space-y-4">
      <div className="premium-bg rounded-3xl p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-gold-400 uppercase tracking-wide">
              {methodLabel ?? ""} {methodLabel && "・"} {t(locale, "compatibilityResult")}
            </p>
            <h1 className="text-xl font-semibold text-navy-50 mt-0.5">
              {compat.name} <span className="text-gold-400">×</span> {compat.partner_name}
            </h1>
            <p className="text-xs text-navy-300 mt-1">
              {t(locale, "reportCreatedAt")}: {new Date(compat.created_at).toLocaleString(locale)}
            </p>
            {(profile.business_name || profile.display_name) && (
              <p className="text-xs text-navy-300">
                {t(locale, "consultantName")}: {profile.business_name || profile.display_name}
              </p>
            )}
          </div>
          <HistoryDeleteButton id={compat.id} table="compatibility_readings" />
        </div>

        {result && (
          <>
            <div>
              <SectionTitle title={t(locale, "overallCompatibility")} />
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 justify-items-center">
                <LuckScoreBadge score={result.scores.overall} label={t(locale, "overallCompatibility")} size={72} />
                <LuckScoreBadge score={result.scores.values} label={t(locale, "valuesScore")} size={64} />
                <LuckScoreBadge score={result.scores.love} label={t(locale, "loveCompatibility")} size={64} />
                <LuckScoreBadge score={result.scores.marriage} label={t(locale, "marriageCompatibility")} size={64} />
                <LuckScoreBadge score={result.scores.communication} label={t(locale, "communicationScore")} size={64} />
                <LuckScoreBadge score={result.scores.moneySense} label={t(locale, "moneySense")} size={64} />
              </div>
            </div>

            <div>
              <SectionTitle title={t(locale, "compatibilityChartTitle")} />
              <CompatibilityRadar
                scores={result.scores}
                labels={{
                  values: t(locale, "valuesScore"),
                  love: t(locale, "loveCompatibility"),
                  marriage: t(locale, "marriageCompatibility"),
                  communication: t(locale, "communicationScore"),
                  moneySense: t(locale, "moneySense"),
                  future: t(locale, "futureScore"),
                }}
              />
            </div>

            <div className="glass-card space-y-2">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-gold-300">{t(locale, "compatibilityResult")}</p>
                <CopyButton
                  text={copyText}
                  className="inline-flex items-center justify-center rounded-xl border border-gold-400/40 px-3 py-2 text-sm text-gold-300 transition hover:bg-gold-400/10"
                />
              </div>
              <p className="text-sm text-navy-100 whitespace-pre-line">{result.summary}</p>
            </div>

            <div className="glass-card space-y-2">
              <p className="font-semibold text-gold-300">{t(locale, "strengths")}</p>
              <ul className="text-sm text-navy-100 space-y-1 list-disc list-inside">
                {result.strengths.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="glass-card space-y-2">
              <p className="font-semibold text-gold-300">{t(locale, "cautionPoints")}</p>
              <ul className="text-sm text-navy-100 space-y-1 list-disc list-inside">
                {result.cautionPoints.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="glass-card space-y-2">
              <p className="font-semibold text-gold-300">{t(locale, "relationshipAdvice")}</p>
              <p className="text-sm text-navy-100 whitespace-pre-line">{result.improvementAdvice}</p>
            </div>

            {result.closingMessage && (
              <p className="text-sm text-navy-100 italic border-t border-white/10 pt-3">
                {result.closingMessage}
              </p>
            )}

            <p className="text-xs text-navy-300 border-t border-white/10 pt-3">
              {t(locale, "reportDisclaimer")}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href={`/compatibility/${compat.id}/report`}
                target="_blank"
                className="premium-btn inline-flex"
              >
                {t(locale, "viewReport")}
              </Link>
              <Link
                href={`/compatibility/${compat.id}/report`}
                target="_blank"
                className="inline-flex items-center justify-center rounded-xl border border-gold-400/40 px-5 py-3 text-sm text-gold-300 transition hover:bg-gold-400/10"
              >
                {t(locale, "printReport")} / {t(locale, "saveAsPdf")}
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
