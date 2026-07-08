"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale-context";
import { GENDERS, DIVINATION_METHODS, labelFor } from "@/lib/constants";
import { LOCALES, LOCALE_LABELS } from "@/types/i18n";
import type { Locale } from "@/types/i18n";
import type { FortuneType, CalendarFortuneResult } from "@/types/calendar";
import { calendarResultSchema } from "@/lib/validators";
import { LoadingSpinner } from "@/components/loading-spinner";
import { LuckScoreBadge } from "@/components/ui/LuckScoreBadge";
import { LuckLineChart } from "@/components/charts/LuckLineChart";
import { createClient } from "@/lib/supabase/client";
import type { TranslationKey } from "@/lib/i18n";

const MODES: FortuneType[] = ["daily", "monthly", "yearly"];
const MODE_KEY: Record<FortuneType, "dailyFortune" | "monthlyFortune" | "yearlyFortune"> = {
  daily: "dailyFortune",
  monthly: "monthlyFortune",
  yearly: "yearlyFortune",
};
const MODE_ENDPOINT: Record<FortuneType, string> = {
  daily: "/api/generate-daily-fortune",
  monthly: "/api/generate-monthly-fortune",
  yearly: "/api/generate-yearly-fortune",
};

const today = new Date();

export interface CalendarHistoryItem {
  id: string;
  fortune_type: string | null;
  target_date: string | null;
  target_month: number | null;
  target_year: number | null;
  divination_method: string | null;
  created_at: string;
  result_json: unknown;
}

function MonthGrid({
  year,
  month,
  goodDays,
  cautionDays,
  loveDays,
  moneyDays,
  workDays,
  dailyMessages,
}: {
  year: number;
  month: number;
  goodDays: number[];
  cautionDays: number[];
  loveDays: number[];
  moneyDays: number[];
  workDays: number[];
  dailyMessages: CalendarFortuneResult["dailyMessages"];
}) {
  const goodSet = new Set(goodDays);
  const cautionSet = new Set(cautionDays);
  const loveSet = new Set(loveDays);
  const moneySet = new Set(moneyDays);
  const workSet = new Set(workDays);
  const messageByDay = new Map(dailyMessages.map((m) => [m.day, m]));

  const firstDay = new Date(year, month - 1, 1);
  const daysInMonth = new Date(year, month, 0).getDate();
  const startWeekday = firstDay.getDay();
  const cells: (number | null)[] = [
    ...Array.from({ length: startWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
      {cells.map((day, idx) => {
        if (day === null) return <div key={`empty-${idx}`} />;
        const isGood = goodSet.has(day);
        const isCaution = cautionSet.has(day);
        const isLove = loveSet.has(day);
        const isMoney = moneySet.has(day);
        const isWork = workSet.has(day);
        const detail = messageByDay.get(day);
        return (
          <div
            key={day}
            title={detail ? `${detail.label}: ${detail.message}` : undefined}
            className={`aspect-square rounded-lg flex flex-col items-center justify-center gap-0.5 text-[10px] sm:text-xs border overflow-hidden ${
              isCaution
                ? "bg-red-500/10 border-red-400/30 text-red-200"
                : isGood
                  ? "bg-gold-400/20 border-gold-400/50 text-gold-200 font-semibold"
                  : "bg-white/[0.03] border-white/10 text-navy-200"
            }`}
          >
            <span className="leading-tight">{day}</span>
            {detail && <span className="leading-tight opacity-70 text-[9px]">{detail.score}</span>}
            {(isLove || isMoney || isWork) && (
              <span className="flex gap-0.5">
                {isLove && <span className="w-1 h-1 rounded-full bg-pink-400 inline-block" />}
                {isMoney && <span className="w-1 h-1 rounded-full bg-gold-300 inline-block" />}
                {isWork && <span className="w-1 h-1 rounded-full bg-blue-400 inline-block" />}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ResultDisplay({
  result,
  mode,
  targetYear,
  targetMonth,
  t,
}: {
  result: CalendarFortuneResult;
  mode: FortuneType;
  targetYear: number;
  targetMonth: number;
  t: (key: TranslationKey) => string;
}) {
  return (
    <div className="glass-card border-t border-gold-400/20 space-y-4">
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 justify-items-center">
        <LuckScoreBadge
          score={result.scores.overall}
          label={t(mode === "monthly" ? "monthlyScore" : mode === "yearly" ? "yearlyScore" : "overallScore")}
          size={72}
        />
        <LuckScoreBadge score={result.scores.love} label={t("loveScore")} size={64} />
        <LuckScoreBadge score={result.scores.work} label={t("workScore")} size={64} />
        <LuckScoreBadge score={result.scores.money} label={t("moneyScore")} size={64} />
        <LuckScoreBadge score={result.scores.relationship} label={t("relationshipScore")} size={64} />
        <LuckScoreBadge score={result.scores.health} label={t("healthScore")} size={64} />
      </div>

      <p className="text-sm text-navy-100 whitespace-pre-line">{result.overallMessage}</p>

      {mode === "yearly" && result.monthlyBreakdown.length > 0 && (
        <>
          <LuckLineChart data={result.monthlyBreakdown} />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {result.bestMonths.length > 0 && (
              <div className="glass-card !p-3">
                <p className="text-xs font-semibold text-gold-300 mb-1">{t("bestMonths")}</p>
                <p className="text-sm text-navy-100">{result.bestMonths.join(", ")}</p>
              </div>
            )}
            {result.cautionMonths.length > 0 && (
              <div className="glass-card !p-3">
                <p className="text-xs font-semibold text-gold-300 mb-1">{t("cautionMonths")}</p>
                <p className="text-sm text-navy-100">{result.cautionMonths.join(", ")}</p>
              </div>
            )}
            {result.lovePeakMonths.length > 0 && (
              <div className="glass-card !p-3">
                <p className="text-xs font-semibold text-gold-300 mb-1">{t("lovePeakMonths")}</p>
                <p className="text-sm text-navy-100">{result.lovePeakMonths.join(", ")}</p>
              </div>
            )}
            {result.moneyPeakMonths.length > 0 && (
              <div className="glass-card !p-3">
                <p className="text-xs font-semibold text-gold-300 mb-1">{t("moneyPeakMonths")}</p>
                <p className="text-sm text-navy-100">{result.moneyPeakMonths.join(", ")}</p>
              </div>
            )}
            {result.workPeakMonths.length > 0 && (
              <div className="glass-card !p-3">
                <p className="text-xs font-semibold text-gold-300 mb-1">{t("workPeakMonths")}</p>
                <p className="text-sm text-navy-100">{result.workPeakMonths.join(", ")}</p>
              </div>
            )}
          </div>
        </>
      )}

      {mode === "monthly" && (
        <div className="glass-card">
          <p className="text-sm font-semibold text-gold-300 mb-3">
            {targetYear}-{String(targetMonth).padStart(2, "0")}
          </p>
          <MonthGrid
            year={targetYear}
            month={targetMonth}
            goodDays={result.goodDays}
            cautionDays={result.cautionDays}
            loveDays={result.loveDays}
            moneyDays={result.moneyDays}
            workDays={result.workDays}
            dailyMessages={result.dailyMessages}
          />
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-xs text-navy-300">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-gold-400/20 border border-gold-400/50 inline-block" />
              {t("goodDaysLabel")}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-red-500/10 border border-red-400/30 inline-block" />
              {t("cautionDaysLabel")}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-pink-400 inline-block" />
              {t("loveDays")}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-gold-300 inline-block" />
              {t("moneyDays")}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
              {t("workDays")}
            </span>
          </div>
          <p className="text-[11px] text-navy-400 mt-2">💡 {t("dailyMessage")}</p>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="glass-card">
          <p className="text-sm font-semibold text-gold-300 mb-2">{t("luckyItem")}</p>
          <ul className="text-sm text-navy-100 space-y-1">
            <li>{t("luckyColor")}: {result.luckyItems.color}</li>
            <li>{t("luckyNumber")}: {result.luckyItems.number}</li>
            <li>{t("luckyDirection")}: {result.luckyItems.direction}</li>
            <li>{t("luckyItem")}: {result.luckyItems.item}</li>
            <li>{t("luckyAction")}: {result.luckyItems.action}</li>
          </ul>
        </div>
        <div className="glass-card">
          <p className="text-sm font-semibold text-gold-300 mb-2">{t("cautionPoints")}</p>
          <ul className="text-sm text-navy-100 space-y-1 list-disc list-inside">
            {result.cautionPoints.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>
      </div>

      {result.advice && (
        <div className="glass-card">
          <p className="text-sm font-semibold text-gold-300 mb-2">{t("advice")}</p>
          <p className="text-sm text-navy-100 whitespace-pre-line">{result.advice}</p>
        </div>
      )}

      {result.closingMessage && (
        <p className="text-sm text-navy-100 italic border-t border-white/10 pt-3">
          {result.closingMessage}
        </p>
      )}

      <p className="text-xs text-navy-300 border-t border-white/10 pt-3">{t("disclaimer")}</p>
    </div>
  );
}

export function CalendarPanel({
  defaultOutputLanguage,
  initialMode,
  initialHistory,
}: {
  defaultOutputLanguage: Locale;
  initialMode?: FortuneType;
  initialHistory?: CalendarHistoryItem[];
}) {
  const { locale, t } = useLocale();
  const [mode, setMode] = useState<FortuneType>(initialMode ?? "daily");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState(GENDERS[0].value);
  const [divinationMethod, setDivinationMethod] = useState(DIVINATION_METHODS[0].value);
  const [outputLanguage, setOutputLanguage] = useState<Locale>(defaultOutputLanguage);
  const [targetDate, setTargetDate] = useState(today.toISOString().slice(0, 10));
  const [targetMonth, setTargetMonth] = useState(today.getMonth() + 1);
  const [targetYear, setTargetYear] = useState(today.getFullYear());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CalendarFortuneResult | null>(null);
  const [history, setHistory] = useState<CalendarHistoryItem[]>(initialHistory ?? []);

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(MODE_ENDPOINT[mode], {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          birth_date: birthDate || null,
          gender: gender || null,
          divination_method: divinationMethod,
          target_date: mode === "daily" ? targetDate : null,
          target_month: mode === "monthly" ? targetMonth : null,
          target_year: mode !== "daily" ? targetYear : null,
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
      if (data.calendar_result_id) {
        setHistory((prev) => [
          {
            id: data.calendar_result_id,
            fortune_type: mode,
            target_date: mode === "daily" ? targetDate : null,
            target_month: mode === "monthly" ? targetMonth : null,
            target_year: mode !== "daily" ? targetYear : null,
            divination_method: divinationMethod,
            created_at: new Date().toISOString(),
            result_json: data.result,
          },
          ...prev,
        ]);
      }
    } catch {
      setError(t("error_generic"));
    } finally {
      setLoading(false);
    }
  }

  function handleViewHistory(item: CalendarHistoryItem) {
    const parsed = calendarResultSchema.safeParse(item.result_json);
    if (!parsed.success) return;
    const historyMode = (item.fortune_type as FortuneType) ?? "daily";
    setMode(historyMode);
    if (item.target_date) setTargetDate(item.target_date);
    if (item.target_month) setTargetMonth(item.target_month);
    if (item.target_year) setTargetYear(item.target_year);
    setResult(parsed.data);
  }

  async function handleDeleteHistory(id: string) {
    const supabase = createClient();
    await supabase.from("fortune_calendar_results").delete().eq("id", id);
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-6">
      <div className="glass-card border-t border-gold-400/20 space-y-4">
        <div className="flex gap-2">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setResult(null);
              }}
              className={`text-sm px-3 py-1.5 rounded-lg transition ${
                mode === m
                  ? "bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-semibold"
                  : "bg-white/5 text-navy-300 hover:bg-white/10"
              }`}
            >
              {t(MODE_KEY[m])}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="premium-label">{t("birthDate")}</label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="premium-input"
            />
          </div>
          <div>
            <label className="premium-label">{t("gender")}</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="premium-input"
            >
              {GENDERS.map((g) => (
                <option key={g.value} value={g.value}>
                  {labelFor(GENDERS, g.value, locale)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="premium-label">{t("divinationMethod")}</label>
            <select
              value={divinationMethod}
              onChange={(e) => setDivinationMethod(e.target.value)}
              className="premium-input"
            >
              {DIVINATION_METHODS.map((m) => (
                <option key={m.value} value={m.value}>
                  {labelFor(DIVINATION_METHODS, m.value, locale)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="premium-label">{t("outputLanguage")}</label>
            <select
              value={outputLanguage}
              onChange={(e) => setOutputLanguage(e.target.value as Locale)}
              className="premium-input"
            >
              {LOCALES.map((l) => (
                <option key={l} value={l}>
                  {LOCALE_LABELS[l]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {mode === "daily" && (
          <div>
            <label className="premium-label">{t("targetDate")}</label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="premium-input"
            />
          </div>
        )}

        {mode === "monthly" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="premium-label">{t("targetYear")}</label>
              <input
                type="number"
                value={targetYear}
                onChange={(e) => setTargetYear(Number(e.target.value))}
                className="premium-input"
              />
            </div>
            <div>
              <label className="premium-label">{t("targetMonth")}</label>
              <input
                type="number"
                min={1}
                max={12}
                value={targetMonth}
                onChange={(e) => setTargetMonth(Number(e.target.value))}
                className="premium-input"
              />
            </div>
          </div>
        )}

        {mode === "yearly" && (
          <div>
            <label className="premium-label">{t("targetYear")}</label>
            <input
              type="number"
              value={targetYear}
              onChange={(e) => setTargetYear(Number(e.target.value))}
              className="premium-input"
            />
          </div>
        )}

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="button"
          onClick={handleGenerate}
          disabled={loading}
          className="premium-btn w-full"
        >
          {loading
            ? t("generating")
            : mode === "daily"
              ? t("generateDailyFortune")
              : mode === "monthly"
                ? t("generateMonthlyFortune")
                : t("generateYearlyFortune")}
        </button>
        {loading && <LoadingSpinner label={t("generating")} />}
      </div>

      {result && (
        <ResultDisplay
          result={result}
          mode={mode}
          targetYear={targetYear}
          targetMonth={targetMonth}
          t={t}
        />
      )}

      {history.length > 0 && (
        <div className="glass-card border-t border-gold-400/20 space-y-3">
          <p className="text-sm font-semibold text-gold-300">{t("fortuneHistory")}</p>
          <div className="space-y-2">
            {history.map((item) => {
              const period =
                item.fortune_type === "daily"
                  ? item.target_date ?? ""
                  : item.fortune_type === "monthly"
                    ? `${item.target_year}-${String(item.target_month).padStart(2, "0")}`
                    : `${item.target_year}`;
              const methodLabel = item.divination_method
                ? labelFor(DIVINATION_METHODS, item.divination_method, locale)
                : "";
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-sm text-navy-50 truncate">
                      {item.fortune_type ? t(MODE_KEY[item.fortune_type as FortuneType]) : ""} ・ {period}
                    </p>
                    <p className="text-xs text-navy-300 truncate">
                      {methodLabel} ・ {new Date(item.created_at).toLocaleDateString(locale)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleViewHistory(item)}
                      className="text-xs text-gold-300 hover:underline"
                    >
                      {t("viewReport")}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteHistory(item.id)}
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      {t("delete")}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
