"use client";

import Link from "next/link";
import { useLocale } from "@/lib/locale-context";
import { RELATIONSHIP_STATUSES, labelFor } from "@/lib/constants";
import { LuckScoreBadge } from "@/components/ui/LuckScoreBadge";

export interface CompatibilityHistoryItem {
  id: string;
  name: string | null;
  partner_name: string | null;
  relationship_status: string | null;
  overall_score: number | null;
  created_at: string;
}

export function CompatibilityHistoryList({
  initialItems,
}: {
  initialItems: CompatibilityHistoryItem[];
}) {
  const { locale, t } = useLocale();

  if (initialItems.length === 0) {
    return <p className="text-sm text-navy-300">{t("noResults")}</p>;
  }

  return (
    <div className="space-y-3">
      {initialItems.map((item) => {
        const statusLabel = item.relationship_status
          ? labelFor(RELATIONSHIP_STATUSES, item.relationship_status, locale)
          : null;

        return (
          <div key={item.id} className="glass-card glass-card-hover !p-4">
            <div className="flex items-center gap-3">
              <Link
                href={`/compatibility/${item.id}`}
                className="flex-1 min-w-0 flex items-center gap-3"
              >
                <span className="text-2xl shrink-0">💞</span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-navy-50 truncate">
                    {item.name || "—"} <span className="text-gold-400">×</span>{" "}
                    {item.partner_name || "—"}
                  </p>
                  <p className="text-xs text-navy-300 truncate">
                    {statusLabel && <>{statusLabel} ・ </>}
                    {new Date(item.created_at).toLocaleString(locale)}
                  </p>
                </div>
              </Link>
              {typeof item.overall_score === "number" && (
                <div className="shrink-0">
                  <LuckScoreBadge score={item.overall_score} size={48} />
                </div>
              )}
            </div>
            <Link
              href={`/compatibility/${item.id}/report`}
              target="_blank"
              className="mt-3 inline-flex items-center justify-center rounded-lg border border-gold-400/40 px-3 py-1.5 text-xs text-gold-300 hover:bg-gold-400/10 transition"
            >
              {t("exportReport")}
            </Link>
          </div>
        );
      })}
    </div>
  );
}
