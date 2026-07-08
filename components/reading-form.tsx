"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale-context";
import {
  CATEGORIES,
  TONES,
  GENDERS,
  RELATIONSHIP_STATUSES,
  DIVINATION_METHODS,
  labelFor,
  formTitleForCategory,
} from "@/lib/constants";
import { LOCALES, LOCALE_LABELS } from "@/types/i18n";
import type { Locale } from "@/types/i18n";
import { CategoryGuidePanel } from "@/components/category-guide-panel";
import { ReadingResult } from "@/components/reading-result";
import { LoadingSpinner } from "@/components/loading-spinner";
import Link from "next/link";

interface FormState {
  customer_name: string;
  birth_date: string;
  gender: string;
  divination_method: string;
  category: string;
  question: string;
  tone: string;
  output_language: Locale;
  partner_birth_date: string;
  partner_gender: string;
  relationship_status: string;
  contact_frequency: string;
  current_problem: string;
  desired_future: string;
}

const INITIAL_STATE: FormState = {
  customer_name: "",
  birth_date: "",
  gender: GENDERS[0].value,
  divination_method: DIVINATION_METHODS[0].value,
  category: CATEGORIES[0].value,
  question: "",
  tone: TONES[0].value,
  output_language: "ja",
  partner_birth_date: "",
  partner_gender: GENDERS[0].value,
  relationship_status: RELATIONSHIP_STATUSES[0].value,
  contact_frequency: "",
  current_problem: "",
  desired_future: "",
};

export function ReadingForm({
  defaultOutputLanguage,
  initialCategory,
}: {
  defaultOutputLanguage: Locale;
  initialCategory?: string;
}) {
  const { locale, t } = useLocale();
  const [detailedMode, setDetailedMode] = useState(false);
  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    output_language: defaultOutputLanguage,
    category:
      initialCategory && CATEGORIES.some((c) => c.value === initialCategory)
        ? initialCategory
        : INITIAL_STATE.category,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ reading_id: string; reading_text: string } | null>(
    null
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = {
        customer_name: form.customer_name,
        birth_date: form.birth_date || null,
        gender: form.gender || null,
        divination_method: form.divination_method,
        category: form.category,
        question: form.question,
        tone: form.tone,
        output_language: form.output_language,
        ...(detailedMode
          ? {
              partner_birth_date: form.partner_birth_date || null,
              partner_gender: form.partner_gender || null,
              relationship_status: form.relationship_status || null,
              contact_frequency: form.contact_frequency || null,
              current_problem: form.current_problem || null,
              desired_future: form.desired_future || null,
            }
          : {}),
      };

      const res = await fetch("/api/generate-reading", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.status === 429) {
        setError(t("limit_reached"));
        return;
      }
      if (!res.ok) throw new Error("failed");

      const data = await res.json();
      setResult({ reading_id: data.reading_id, reading_text: data.reading_text });
    } catch {
      setError(t("error_generic"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="glass-card border-t border-gold-400/20">
        <div className="flex items-center gap-2 mb-4">
          <button
            type="button"
            onClick={() => setDetailedMode(false)}
            className={`text-sm px-3 py-1.5 rounded-lg transition ${
              !detailedMode
                ? "bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-semibold"
                : "bg-white/5 text-navy-300 hover:bg-white/10"
            }`}
          >
            {t("beginner_mode")}
          </button>
          <button
            type="button"
            onClick={() => setDetailedMode(true)}
            className={`text-sm px-3 py-1.5 rounded-lg transition ${
              detailedMode
                ? "bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-semibold"
                : "bg-white/5 text-navy-300 hover:bg-white/10"
            }`}
          >
            {t("detailed_mode")}
          </button>
        </div>

        <p className="text-sm font-semibold text-gold-200 mb-4">
          {detailedMode
            ? t("createReading")
            : formTitleForCategory(labelFor(CATEGORIES, form.category, locale), locale)}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="premium-label">{t("customerName")}</label>
            <input
              required
              value={form.customer_name}
              onChange={(e) => update("customer_name", e.target.value)}
              className="premium-input"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

          {detailedMode && (
            <div>
              <label className="premium-label">{t("category")}</label>
              <select
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
                className="premium-input"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {labelFor(CATEGORIES, c.value, locale)}
                  </option>
                ))}
              </select>
            </div>
          )}

          <CategoryGuidePanel category={form.category} />

          <div>
            <label className="premium-label">{t("question")}</label>
            <textarea
              required
              rows={4}
              value={form.question}
              onChange={(e) => update("question", e.target.value)}
              className="premium-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="premium-label">{t("tone")}</label>
              <select
                value={form.tone}
                onChange={(e) => update("tone", e.target.value)}
                className="premium-input"
              >
                {TONES.map((tone) => (
                  <option key={tone.value} value={tone.value}>
                    {labelFor(TONES, tone.value, locale)}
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

          {detailedMode && (
            <div className="space-y-4 border-t border-white/10 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                <label className="premium-label">{t("contactFrequency")}</label>
                <input
                  value={form.contact_frequency}
                  onChange={(e) => update("contact_frequency", e.target.value)}
                  className="premium-input"
                />
              </div>

              <div>
                <label className="premium-label">{t("currentProblem")}</label>
                <textarea
                  rows={3}
                  value={form.current_problem}
                  onChange={(e) => update("current_problem", e.target.value)}
                  className="premium-input"
                />
              </div>

              <div>
                <label className="premium-label">{t("desiredFuture")}</label>
                <textarea
                  rows={3}
                  value={form.desired_future}
                  onChange={(e) => update("desired_future", e.target.value)}
                  className="premium-input"
                />
              </div>
            </div>
          )}

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button type="submit" disabled={loading} className="premium-btn w-full">
            {loading ? t("generating") : t("generate")}
          </button>
          {loading && <LoadingSpinner label={t("generating")} />}
        </form>
      </div>

      {result && (
        <div className="space-y-3">
          <Link
            href={`/readings/${result.reading_id}`}
            className="premium-btn w-full"
          >
            {t("report")} ・ {t("exportReport")} →
          </Link>
          <ReadingResult
            readingId={result.reading_id}
            readingText={result.reading_text}
            category={form.category}
            outputLanguage={form.output_language}
            customerName={form.customer_name}
            question={form.question}
          />
        </div>
      )}
    </div>
  );
}
