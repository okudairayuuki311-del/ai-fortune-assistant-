"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale-context";
import { CATEGORIES, labelFor } from "@/lib/constants";
import { LOCALE_LABELS } from "@/types/i18n";
import type { Locale } from "@/types/i18n";

export interface HistoryItem {
  id: string;
  customer_name: string | null;
  category: string;
  output_language: string;
  created_at: string;
}

const CATEGORY_ICON: Record<string, string> = {
  general: "🔮",
  love: "💗",
  reconciliation: "💔",
  one_sided_love: "🌙",
  marriage: "💍",
  work: "💼",
  career_change: "🧭",
  money: "💰",
  relationships: "🤝",
  family: "🏡",
  compatibility: "💞",
};

export function HistoryList({ initialItems }: { initialItems: HistoryItem[] }) {
  const { locale, t } = useLocale();
  const [items, setItems] = useState(initialItems);

  async function handleDelete(id: string) {
    if (!confirm(t("confirmDelete"))) return;
    const supabase = createClient();
    const { error } = await supabase.from("readings").delete().eq("id", id);
    if (!error) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  }

  if (items.length === 0) {
    return <p className="text-sm text-navy-300">{t("noResults")}</p>;
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="glass-card glass-card-hover !p-4 flex items-center justify-between gap-3"
        >
          <Link href={`/readings/${item.id}`} className="flex-1 min-w-0 flex items-center gap-3">
            <span className="text-2xl shrink-0">{CATEGORY_ICON[item.category] ?? "🔮"}</span>
            <div className="min-w-0">
              <p className="font-medium text-navy-50 truncate">{item.customer_name || "—"}</p>
              <p className="text-xs text-navy-300">
                {labelFor(CATEGORIES, item.category, locale)} ・{" "}
                {LOCALE_LABELS[item.output_language as Locale] ?? item.output_language} ・{" "}
                {new Date(item.created_at).toLocaleString(locale)}
              </p>
            </div>
          </Link>
          <button
            onClick={() => handleDelete(item.id)}
            className="text-sm text-red-400 hover:text-red-300 shrink-0"
          >
            {t("delete")}
          </button>
        </div>
      ))}
    </div>
  );
}
