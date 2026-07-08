"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale-context";
import { LOCALES, LOCALE_LABELS } from "@/types/i18n";
import type { Locale } from "@/types/i18n";

interface DictionaryTerm {
  id: string;
  term: string;
  category: string | null;
  simple_explanation: string | null;
  usage_example: string | null;
  customer_friendly_phrase: string | null;
}

export function DictionarySearch({
  initialTerms,
  initialLanguage,
}: {
  initialTerms: DictionaryTerm[];
  initialLanguage: Locale;
}) {
  const { t } = useLocale();
  const [language, setLanguage] = useState<Locale>(initialLanguage);
  const [terms, setTerms] = useState<DictionaryTerm[]>(initialTerms);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (language === initialLanguage) {
      setTerms(initialTerms);
      return;
    }
    const supabase = createClient();
    supabase
      .from("dictionary_terms")
      .select("id, term, category, simple_explanation, usage_example, customer_friendly_phrase")
      .eq("language", language)
      .order("term")
      .then(({ data }) => setTerms(data ?? []));
  }, [language, initialLanguage, initialTerms]);

  const categories = useMemo(
    () => Array.from(new Set(terms.map((term) => term.category).filter(Boolean))) as string[],
    [terms]
  );

  const filtered = terms.filter((term) => {
    const matchesQuery =
      !query ||
      term.term.toLowerCase().includes(query.toLowerCase()) ||
      term.simple_explanation?.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = !category || term.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("search")}
          className="premium-input flex-1 min-w-[160px]"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="premium-input w-auto"
        >
          <option value="">{t("allCategories")}</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as Locale)}
          className="premium-input w-auto"
        >
          {LOCALES.map((l) => (
            <option key={l} value={l}>
              {LOCALE_LABELS[l]}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-navy-300">{t("noResults")}</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((term) => (
            <div key={term.id} className="glass-card glass-card-hover">
              <div className="flex items-center justify-between mb-1">
                <p className="font-semibold text-gold-300">{term.term}</p>
                {term.category && (
                  <span className="text-xs text-gold-300 bg-gold-400/10 border border-gold-400/20 rounded-full px-2 py-0.5">
                    {term.category}
                  </span>
                )}
              </div>
              {term.simple_explanation && (
                <p className="text-sm text-navy-100 mb-1">{term.simple_explanation}</p>
              )}
              {term.usage_example && (
                <p className="text-xs text-navy-300 mb-1">
                  {t("usageExampleLabel")}: {term.usage_example}
                </p>
              )}
              {term.customer_friendly_phrase && (
                <p className="text-xs text-gold-200">
                  {t("customerPhraseLabel")}: {term.customer_friendly_phrase}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
