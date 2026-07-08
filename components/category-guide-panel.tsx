"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/lib/locale-context";

interface GuideTip {
  title: string;
  content: string | null;
  questions_to_ask: string | null;
  caution_points: string | null;
}

export function CategoryGuidePanel({ category }: { category: string }) {
  const { locale, t } = useLocale();
  const [guide, setGuide] = useState<GuideTip | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!category) {
      setGuide(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(`/api/guide-tip?category=${encodeURIComponent(category)}&language=${locale}`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setGuide(data.guide ?? null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [category, locale]);

  if (!category) return null;
  if (loading) return <p className="text-sm text-navy-300">...</p>;
  if (!guide) return null;

  return (
    <div className="rounded-xl border border-gold-400/20 bg-white/[0.04] p-4 space-y-3">
      <p className="font-semibold text-gold-300 text-sm">{guide.title}</p>
      {guide.content && (
        <div>
          <p className="text-xs font-medium text-navy-300 mb-1">{t("guidePointsToCheck")}</p>
          <p className="text-sm text-navy-100 whitespace-pre-line">{guide.content}</p>
        </div>
      )}
      {guide.questions_to_ask && (
        <div>
          <p className="text-xs font-medium text-navy-300 mb-1">{t("guideQuestionsToAsk")}</p>
          <p className="text-sm text-navy-100 whitespace-pre-line">{guide.questions_to_ask}</p>
        </div>
      )}
      {guide.caution_points && (
        <div>
          <p className="text-xs font-medium text-navy-300 mb-1">{t("guideCautionPoints")}</p>
          <p className="text-sm text-navy-100 whitespace-pre-line">{guide.caution_points}</p>
        </div>
      )}
    </div>
  );
}
