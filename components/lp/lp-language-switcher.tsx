"use client";

import { useRouter } from "next/navigation";
import { LOCALES, LOCALE_LABELS } from "@/types/i18n";
import type { Locale } from "@/types/i18n";

export function LpLanguageSwitcher({ current }: { current: Locale }) {
  const router = useRouter();

  return (
    <select
      value={current}
      onChange={(e) => router.push(`/${e.target.value}`)}
      className="rounded-lg border border-gold-300/40 bg-white/10 backdrop-blur-sm px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold-300"
      aria-label="Language"
    >
      {LOCALES.map((l) => (
        <option key={l} value={l} className="text-gray-900">
          {LOCALE_LABELS[l]}
        </option>
      ))}
    </select>
  );
}
