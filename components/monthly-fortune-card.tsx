"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";
import { LoadingSpinner } from "@/components/loading-spinner";
import { LuckScoreBadge } from "@/components/ui/LuckScoreBadge";
import type { CalendarFortuneResult } from "@/types/calendar";
import type { Locale } from "@/types/i18n";

const MONTHLY_DIVINATION_METHOD = "oracle_card";

interface MonthlyFortuneCardProps {
  hasBirthDate: boolean;
  birthDate: string | null;
  gender: string | null;
  outputLanguage: Locale;
  initialResult: CalendarFortuneResult | null;
}

export function MonthlyFortuneCard({
  hasBirthDate,
  birthDate,
  gender,
  outputLanguage,
  initialResult,
}: MonthlyFortuneCardProps) {
  const { t } = useLocale();
  const [result, setResult] = useState<CalendarFortuneResult | null>(initialResult);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    try {
      const now = new Date();
      const res = await fetch("/api/generate-monthly-fortune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          birth_date: birthDate,
          gender,
          divination_method: MONTHLY_DIVINATION_METHOD,
          target_month: now.getMonth() + 1,
          target_year: now.getFullYear(),
          output_language: outputLanguage,
        }),
      });
      if (res.status === 429) {
        setError(t("limit_reached"));
        return;
      }
      if (!res.ok) throw new Error("failed");
      const data = await res.json();
      setResult(data.result);
    } catch {
      setError(t("error_generic"));
    } finally {
      setLoading(false);
    }
  }

  const header = (
    <p className="text-xs uppercase tracking-[0.2em] text-gold-400 flex items-center gap-2">
      <span>🌙</span>
      {t("monthlyFortune")}
    </p>
  );

  if (!hasBirthDate) {
    return (
      <div className="glass-card !p-4 border-t border-gold-400/20 space-y-2">
        {header}
        <p className="text-sm text-navy-200">
          <Link href="/settings" className="text-gold-300 hover:underline font-medium">
            {t("nav_settings")}
          </Link>
        </p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="glass-card !p-4 border-t border-gold-400/20 flex flex-col gap-3">
        {header}
        {error && <p className="text-xs text-red-300">{error}</p>}
        {loading ? (
          <LoadingSpinner label={t("generating")} />
        ) : (
          <button onClick={handleGenerate} className="premium-btn text-sm self-start">
            {t("monthlyFortune")} →
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="glass-card !p-4 border-t border-gold-400/20 space-y-3">
      {header}
      <div className="flex items-center gap-3">
        <LuckScoreBadge score={result.scores.overall} label={t("overallScore")} size={64} />
        <p className="text-xs sm:text-sm text-navy-100 leading-relaxed whitespace-pre-line">
          {result.overallMessage}
        </p>
      </div>
      <Link href="/calendar?mode=monthly" className="text-xs text-gold-300 hover:underline">
        {t("fortuneCalendar")} →
      </Link>
    </div>
  );
}
