"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale-context";

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard API unavailable; silently ignore
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={!text}
      className={className ?? "btn-secondary text-sm py-2 px-3"}
    >
      {copied ? t("copied") : t("copy")}
    </button>
  );
}
