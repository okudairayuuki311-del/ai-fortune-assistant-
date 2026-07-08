"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";
import { LoadingSpinner } from "@/components/loading-spinner";
import { LuckScoreBadge } from "@/components/ui/LuckScoreBadge";
import type { CalendarFortuneResult } from "@/types/calendar";
import type { Locale } from "@/types/i18n";

const DAILY_DIVINATION_METHOD = "oracle_card";

interface TodayFortuneCardProps {
  hasBirthDate: boolean;
  birthDate: string | null;
  gender: string | null;
  outputLanguage: Locale;
  initialResult: CalendarFortuneResult | null;
}

export function TodayFortuneCard({
  hasBirthDate,
  birthDate,
  gender,
  outputLanguage,
  initialResult,
}: TodayFortuneCardProps) {
  const { t } = useLocale();
  const [result, setResult] = useState<CalendarFortuneResult | null>(initialResult);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-daily-fortune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          birth_date: birthDate,
          gender,
          divination_method: DAILY_DIVINATION_METHOD,
          target_date: new Date().toISOString().slice(0, 10),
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
    <div>
      <p className="text-xs uppercase tracking-[0.2em] text-gold-400 flex items-center gap-2">
        <span>✨</span>
        {t("dailyFortuneShort")}
      </p>
      <p className="text-[11px] text-navy-300 mt-1">{t("dailyFortuneHint")}</p>
    </div>
  );

  if (!hasBirthDate) {
    return (
      <div className="glass-card !p-5 border-t border-gold-400/20 space-y-2">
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
      <div className="glass-card !p-5 border-t border-gold-400/20 flex flex-col gap-3">
        {header}
        {error && <p className="text-xs text-red-300">{error}</p>}
        {loading ? (
          <LoadingSpinner label={t("generating")} />
        ) : (
          <button onClick={handleGenerate} className="premium-btn text-sm self-start">
            {t("dailyFortune")} →
          </button>
        )}
      </div>
    );
  }

  const miniScores = [
    { key: "loveScore" as const, value: result.scores.love, icon: "💗" },
    { key: "workScore" as const, value: result.scores.work, icon: "💼" },
    { key: "moneyScore" as const, value: result.scores.money, icon: "💰" },
  ];

  return (
    <div className="glass-card !p-4 sm:!p-5 border-t border-gold-400/20 space-y-3">
      {header}
      <div className="flex items-center gap-3">
        <LuckScoreBadge score={result.scores.overall} label={t("overallScore")} size={64} />
        <p className="text-xs sm:text-sm text-navy-100 leading-relaxed whitespace-pre-line">
          {result.overallMessage}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {miniScores.map((s) => (
          <div
            key={s.key}
            className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2 text-center"
          >
            <p className="text-lg leading-none mb-1">{s.icon}</p>
            <p className="text-xs text-navy-300 mb-0.5">{t(s.key)}</p>
            <p className="text-sm font-semibold text-gold-300">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-navy-300 border-t border-white/10 pt-3">
        <span>{t("luckyColor")}: {result.luckyItems.color}</span>
        <span>{t("luckyDirection")}: {result.luckyItems.direction}</span>
      </div>
    </div>
  );
}
