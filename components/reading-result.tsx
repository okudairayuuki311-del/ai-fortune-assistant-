"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale-context";
import { CopyButton } from "@/components/copy-button";
import { LoadingSpinner } from "@/components/loading-spinner";
import type { Locale } from "@/types/i18n";

interface ReadingResultProps {
  readingId: string;
  readingText: string;
  category: string;
  outputLanguage: Locale;
  customerName: string;
  question: string;
  initialSocialPost?: string | null;
  initialReply?: string | null;
  hideReadingCard?: boolean;
}

export function ReadingResult({
  readingId,
  readingText,
  outputLanguage,
  customerName,
  question,
  initialReply,
  hideReadingCard,
}: ReadingResultProps) {
  const { t } = useLocale();
  const [reply, setReply] = useState<string | null>(initialReply ?? null);
  const [loadingReply, setLoadingReply] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerateReply() {
    setLoadingReply(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          output_language: outputLanguage,
          customer_name: customerName,
          question,
          reading_text: readingText,
          reading_id: readingId,
        }),
      });
      if (!res.ok) throw new Error("failed");
      const data = await res.json();
      setReply(data.reply_text);
    } catch {
      setError(t("error_generic"));
    } finally {
      setLoadingReply(false);
    }
  }

  return (
    <div className="space-y-4">
      {!hideReadingCard && (
        <div className="glass-card">
          <div className="flex items-center justify-between mb-2">
            <p className="font-semibold text-gold-300">{t("readingText")}</p>
            <CopyButton
              text={readingText}
              className="inline-flex items-center justify-center rounded-xl border border-gold-400/40 px-3 py-2 text-sm text-gold-300 transition hover:bg-gold-400/10"
            />
          </div>
          <p className="text-sm text-navy-100 whitespace-pre-line">{readingText}</p>
        </div>
      )}

      <div className="glass-card space-y-3">
        <p className="font-semibold text-gold-300">{t("replyText")}</p>
        {reply ? (
          <div>
            <p className="text-sm text-navy-100 whitespace-pre-line mb-2">{reply}</p>
            <CopyButton
              text={reply}
              className="inline-flex items-center justify-center rounded-xl border border-gold-400/40 px-3 py-2 text-sm text-gold-300 transition hover:bg-gold-400/10"
            />
          </div>
        ) : loadingReply ? (
          <LoadingSpinner label={t("generating")} />
        ) : (
          <button onClick={handleGenerateReply} className="premium-btn text-sm !py-2">
            {t("generateReply")}
          </button>
        )}
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
