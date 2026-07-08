"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";
import {
  GENDERS,
  RELATIONSHIP_STATUSES,
  DIVINATION_METHODS,
  labelFor,
} from "@/lib/constants";
import { LOCALES, LOCALE_LABELS } from "@/types/i18n";
import type { Locale } from "@/types/i18n";
import { LoadingSpinner } from "@/components/loading-spinner";
import { CopyButton } from "@/components/copy-button";
import { CompatibilityRadar } from "@/components/charts/CompatibilityRadar";
import { LuckScoreBadge } from "@/components/ui/LuckScoreBadge";
import type { CompatibilityResult } from "@/types/compatibility";

interface FormState {
  name: string;
  birth_date: string;
  birth_time: string;
  gender: string;
  partner_name: string;
  partner_birth_date: string;
  partner_birth_time: string;
  partner_gender: string;
  relationship_status: string;
  question: string;
  divination_method: string;
  output_language: Locale;
}

export function CompatibilityForm({ defaultOutputLanguage }: { defaultOutputLanguage: Locale }) {
  const { locale, t } = useLocale();
  const [form, setForm] = useState<FormState>({
    name: "",
    birth_date: "",
    birth_time: "",
    gender: GENDERS[0].value,
    partner_name: "",
    partner_birth_date: "",
    partner_birth_time: "",
    partner_gender: GENDERS[0].value,
    relationship_status: RELATIONSHIP_STATUSES[0].value,
    question: "",
    divination_method: DIVINATION_METHODS[0].value,
    output_language: defaultOutputLanguage,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ id: string; data: CompatibilityResult } | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate-compatibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          birth_date: form.birth_date || null,
          birth_time: form.birth_time || null,
          gender: form.gender || null,
          partner_name: form.partner_name,
          partner_birth_date: form.partner_birth_date || null,
          partner_birth_time: form.partner_birth_time || null,
          partner_gender: form.partner_gender || null,
          relationship_status: form.relationship_status || null,
          question: form.question,
          divination_method: form.divination_method,
          output_language: form.output_language,
        }),
      });

      if (res.status === 429) {
        setError(t("limit_reached"));
        return;
      }
      if (!res.ok) throw new Error("failed");

      const data = await res.json();
      setResult({ id: data.compatibility_id, data: data.result });
    } catch {
      setError(t("error_generic"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="glass-card border-t border-gold-400/20">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 space-y-3">
              <p className="text-xs font-semibold text-gold-300 uppercase tracking-wide">
                {t("yourInfo")}
              </p>
              <div>
                <label className="premium-label">{t("customerName")}</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="premium-input"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div>
                  <label className="premium-label">{t("birthDate")}</label>
                  <input
                    type="date"
                    value={form.birth_date}
                    onChange={(e) => update("birth_date", e.target.value)}
                    className="premium-input"
                  />
                </div>
                <div>
                  <label className="premium-label">{t("gender")}</label>
                  <select
                    value={form.gender}
                    onChange={(e) => update("gender", e.target.value)}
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
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 space-y-3">
              <p className="text-xs font-semibold text-gold-300 uppercase tracking-wide">
                {t("partnerInfo")}
              </p>
              <div>
                <label className="premium-label">{t("partnerName")}</label>
                <input
                  required
                  value={form.partner_name}
                  onChange={(e) => update("partner_name", e.target.value)}
                  className="premium-input"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div>
                  <label className="premium-label">{t("partnerBirthDate")}</label>
                  <input
                    type="date"
                    value={form.partner_birth_date}
                    onChange={(e) => update("partner_birth_date", e.target.value)}
                    className="premium-input"
                  />
                </div>
                <div>
                  <label className="premium-label">{t("partnerGender")}</label>
                  <select
                    value={form.partner_gender}
                    onChange={(e) => update("partner_gender", e.target.value)}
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
            </div>
          </div>

          <div>
            <label className="premium-label">{t("relationshipStatus")}</label>
            <select
              value={form.relationship_status}
              onChange={(e) => update("relationship_status", e.target.value)}
              className="premium-input"
            >
              {RELATIONSHIP_STATUSES.map((r) => (
                <option key={r.value} value={r.value}>
                  {labelFor(RELATIONSHIP_STATUSES, r.value, locale)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="premium-label">{t("question")}</label>
            <textarea
              required
              rows={3}
              value={form.question}
              onChange={(e) => update("question", e.target.value)}
              className="premium-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="premium-label">{t("divinationMethod")}</label>
              <select
                value={form.divination_method}
                onChange={(e) => update("divination_method", e.target.value)}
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
                value={form.output_language}
                onChange={(e) => update("output_language", e.target.value as Locale)}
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

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button type="submit" disabled={loading} className="premium-btn w-full">
            {loading ? t("generating") : t("generate")}
          </button>
          {loading && <LoadingSpinner label={t("generating")} />}
        </form>
      </div>

      {result && (
        <div className="space-y-4">
          <div className="glass-card border-t border-gold-400/20 space-y-4">
            <div className="flex justify-center">
              <LuckScoreBadge score={result.data.scores.overall} label={t("overallScore")} size={104} />
            </div>
            <CompatibilityRadar
              scores={result.data.scores}
              labels={{
                values: t("valuesScore"),
                love: t("loveScore"),
                marriage: t("marriageScore"),
                communication: t("communicationScore"),
                moneySense: t("moneySenseScore"),
                future: t("futureScore"),
              }}
            />
          </div>

          <div className="glass-card space-y-2">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-gold-300">{t("readingText")}</p>
              <CopyButton
                text={result.data.summary}
                className="inline-flex items-center justify-center rounded-xl border border-gold-400/40 px-3 py-2 text-sm text-gold-300 transition hover:bg-gold-400/10"
              />
            </div>
            <p className="text-sm text-navy-100 whitespace-pre-line">{result.data.summary}</p>
          </div>

          <div className="glass-card space-y-2">
            <p className="font-semibold text-gold-300">{t("strengths")}</p>
            <ul className="text-sm text-navy-100 list-disc list-inside space-y-0.5">
              {result.data.strengths.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="glass-card space-y-2">
            <p className="font-semibold text-gold-300">{t("cautionPoints")}</p>
            <ul className="text-sm text-navy-100 list-disc list-inside space-y-0.5">
              {result.data.cautionPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="glass-card space-y-2">
            <p className="font-semibold text-gold-300">{t("improvementAdvice")}</p>
            <p className="text-sm text-navy-100 whitespace-pre-line">{result.data.improvementAdvice}</p>
          </div>

          {result.data.closingMessage && (
            <div className="glass-card space-y-2 border-t border-gold-400/20">
              <p className="text-sm text-navy-100 whitespace-pre-line italic">
                {result.data.closingMessage}
              </p>
            </div>
          )}

          <Link
            href={`/compatibility/${result.id}/report`}
            target="_blank"
            className="premium-btn inline-flex"
          >
            {t("exportReport")}
          </Link>
        </div>
      )}
    </div>
  );
}
