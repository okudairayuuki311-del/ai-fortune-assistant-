"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale-context";
import { LOCALES, LOCALE_LABELS } from "@/types/i18n";
import type { Locale } from "@/types/i18n";

interface DivinationMethod {
  id: string;
  code: string;
  name: string | null;
  description: string | null;
  suitable_for: string | null;
  required_inputs: string | null;
  beginner_guide: string | null;
}

export function MethodsSearch({
  initialMethods,
  initialLanguage,
}: {
  initialMethods: DivinationMethod[];
  initialLanguage: Locale;
}) {
  const { t } = useLocale();
  const [language, setLanguage] = useState<Locale>(initialLanguage);
  const [methods, setMethods] = useState<DivinationMethod[]>(initialMethods);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (language === initialLanguage) {
      setMethods(initialMethods);
      return;
    }
    const supabase = createClient();
    supabase
      .from("divination_methods")
      .select("id, code, name, description, suitable_for, required_inputs, beginner_guide")
      .eq("language", language)
      .order("name")
      .then(({ data }) => setMethods(data ?? []));
  }, [language, initialLanguage, initialMethods]);

  const filtered = methods.filter(
    (m) =>
      !query ||
      m.name?.toLowerCase().includes(query.toLowerCase()) ||
      m.description?.toLowerCase().includes(query.toLowerCase())
  );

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
        <div className="grid sm:grid-cols-2 gap-4">
          {filtered.map((method) => (
            <div key={method.id} className="glass-card glass-card-hover space-y-2">
              <p className="text-lg font-semibold text-gold-300">{method.name}</p>
              {method.description && (
                <p className="text-sm text-navy-100">{method.description}</p>
              )}
              {method.suitable_for && (
                <div>
                  <p className="text-xs font-medium text-navy-300 mb-0.5">{t("suitableFor")}</p>
                  <p className="text-sm text-navy-100">{method.suitable_for}</p>
                </div>
              )}
              {method.required_inputs && (
                <div>
                  <p className="text-xs font-medium text-navy-300 mb-0.5">{t("requiredInputs")}</p>
                  <p className="text-sm text-navy-100">{method.required_inputs}</p>
                </div>
              )}
              {method.beginner_guide && (
                <div>
                  <p className="text-xs font-medium text-navy-300 mb-0.5">{t("beginnerGuideLabel")}</p>
                  <p className="text-sm text-navy-100">{method.beginner_guide}</p>
                </div>
              )}
              <Link
                href="/templates"
                className="inline-block text-xs text-gold-300 hover:underline pt-1"
              >
                {t("templates")} →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}