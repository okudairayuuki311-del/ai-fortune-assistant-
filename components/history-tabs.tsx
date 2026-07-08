"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale-context";
import { HistoryList, type HistoryItem } from "@/components/history-list";
import {
  CompatibilityHistoryList,
  type CompatibilityHistoryItem,
} from "@/components/compatibility-history-list";

export function HistoryTabs({
  readingItems,
  compatibilityItems,
}: {
  readingItems: HistoryItem[];
  compatibilityItems: CompatibilityHistoryItem[];
}) {
  const { t } = useLocale();
  const [tab, setTab] = useState<"readings" | "compatibility">("readings");

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab("readings")}
          className={`text-sm px-3 py-1.5 rounded-lg transition ${
            tab === "readings"
              ? "bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-semibold"
              : "bg-white/5 text-navy-300 hover:bg-white/10"
          }`}
        >
          {t("regularReadingTab")}
        </button>
        <button
          type="button"
          onClick={() => setTab("compatibility")}
          className={`text-sm px-3 py-1.5 rounded-lg transition ${
            tab === "compatibility"
              ? "bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-semibold"
              : "bg-white/5 text-navy-300 hover:bg-white/10"
          }`}
        >
          {t("compatibilityReading")}
        </button>
      </div>

      {tab === "readings" ? (
        <HistoryList initialItems={readingItems} />
      ) : (
        <CompatibilityHistoryList initialItems={compatibilityItems} />
      )}
    </div>
  );
}
