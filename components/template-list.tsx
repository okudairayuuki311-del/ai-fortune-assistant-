"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale-context";
import { CopyButton } from "@/components/copy-button";
import { CATEGORIES, labelFor } from "@/lib/constants";
import { LOCALES, LOCALE_LABELS } from "@/types/i18n";
import type { Locale } from "@/types/i18n";

interface ReadingTemplate {
  id: string;
  category: string;
  title: string;
  template_text: string;
}

export function TemplateList({
  initialTemplates,
  initialLanguage,
}: {
  initialTemplates: ReadingTemplate[];
  initialLanguage: Locale;
}) {
  const { locale, t } = useLocale();
  const [language, setLanguage] = useState<Locale>(initialLanguage);
  const [templates, setTemplates] = useState<ReadingTemplate[]>(initialTemplates);
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (language === initialLanguage) {
      setTemplates(initialTemplates);
      return;
    }
    const supabase = createClient();
    supabase
      .from("reading_templates")
      .select("id, category, title, template_text")
      .eq("language", language)
      .order("category")
      .then(({ data }) => setTemplates(data ?? []));
  }, [language, initialLanguage, initialTemplates]);

  const filtered = templates.filter((tpl) => !category || tpl.category === category);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="premium-input w-auto"
        >
          <option value="">{t("allCategories")}</option>
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {labelFor(CATEGORIES, c.value, locale)}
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
          {filtered.map((tpl) => (
            <div key={tpl.id} className="glass-card glass-card-hover">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-gold-300">{tpl.title}</p>
                <CopyButton
                  text={tpl.template_text}
                  className="inline-flex items-center justify-center rounded-xl border border-gold-400/40 px-3 py-2 text-sm text-gold-300 transition hover:bg-gold-400/10"
                />
              </div>
              <p className="text-sm text-navy-100 whitespace-pre-line">{tpl.template_text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
