"use client";

import { useLocale } from "@/lib/locale-context";
import { LOCALES, LOCALE_LABELS } from "@/types/i18n";
import type { Locale } from "@/types/i18n";

export function LanguageSwitcher({ onChange }: { onChange?: (locale: Locale) => void }) {
  const { locale, setLocale } = useLocale();

  return (
    <select
      value={locale}
      onChange={(e) => {
        const next = e.target.value as Locale;
        setLocale(next);
        onChange?.(next);
      }}
      className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700"
      aria-label="Language"
    >
      {LOCALES.map((l) => (
        <option key={l} value={l}>
          {LOCALE_LABELS[l]}
        </option>
      ))}
    </select>
  );
}
