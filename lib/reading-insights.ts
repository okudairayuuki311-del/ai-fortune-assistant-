import type { Locale } from "@/types/i18n";
import { t } from "@/lib/i18n";
import type { LuckScores } from "@/types/reading";

const CATEGORY_KEYS = ["love", "work", "money", "relationship", "health"] as const;
type CategoryKey = (typeof CATEGORY_KEYS)[number];

const LABEL_KEY: Record<
  CategoryKey,
  "loveScore" | "workScore" | "moneyScore" | "relationshipScore" | "healthScore"
> = {
  love: "loveScore",
  work: "workScore",
  money: "moneyScore",
  relationship: "relationshipScore",
  health: "healthScore",
};

const BALANCED_MESSAGE: Record<Locale, string> = {
  ja: "5つの運気が全体的に均整の取れた状態です。特定の分野に偏らず、今のペースを維持していくとよいでしょう。",
  vi: "Cả 5 mặt vận khí đang khá cân bằng với nhau. Bạn có thể tiếp tục duy trì nhịp độ hiện tại mà không cần quá tập trung vào một khía cạnh nào.",
  en: "All five areas of your fortune are fairly balanced right now. It may help to simply maintain your current pace rather than focusing heavily on any one area.",
  zh: "五个方面的运势目前较为均衡。不必特别偏重某一方面，保持现有的节奏即可。",
};

const TEMPLATE: Record<
  Locale,
  (high: string, highScore: number, low: string, lowScore: number) => string
> = {
  ja: (high, hs, low, ls) =>
    `現在は${high}（${hs}点）が最も安定しており、${low}（${ls}点）にはやや意識を向けると良い時期です。得意な部分を活かしながら、バランスを整えていきましょう。`,
  vi: (high, hs, low, ls) =>
    `Hiện tại, ${high} (${hs} điểm) đang ở trạng thái ổn định nhất, trong khi ${low} (${ls} điểm) là phần nên chú ý thêm một chút. Hãy tận dụng thế mạnh hiện có để dần cân bằng lại các mặt khác.`,
  en: (high, hs, low, ls) =>
    `Right now, ${high} (${hs}/100) is your strongest area, while ${low} (${ls}/100) could use a little more attention. Lean on your strengths as you work toward better balance.`,
  zh: (high, hs, low, ls) =>
    `目前${high}（${hs}分）最为稳定，而${low}（${ls}分）则可以多留意一些。不妨发挥自己的优势，逐步调整整体的平衡。`,
};

export function describeBalance(
  scores: Pick<LuckScores, "love" | "work" | "money" | "relationship" | "health">,
  locale: Locale
): string {
  const entries = CATEGORY_KEYS.map((key) => ({ key, score: scores[key] }));
  const sorted = [...entries].sort((a, b) => b.score - a.score);
  const highest = sorted[0];
  const lowest = sorted[sorted.length - 1];

  if (highest.key === lowest.key || highest.score === lowest.score) {
    return BALANCED_MESSAGE[locale];
  }

  const highLabel = t(locale, LABEL_KEY[highest.key]);
  const lowLabel = t(locale, LABEL_KEY[lowest.key]);
  return TEMPLATE[locale](highLabel, highest.score, lowLabel, lowest.score);
}

/**
 * Presentation-only helper: breaks a long block of AI-generated text into
 * shorter paragraphs (grouped by a fixed number of sentences) so it reads
 * more comfortably in the printed report. Does not alter the underlying text.
 */
export function paragraphize(
  text: string,
  locale: Locale,
  sentencesPerParagraph = 2
): string {
  if (!text) return text;

  const sentences = text
    .split(/(?<=[。！？.!?])\s*/u)
    .map((s) => s.trim())
    .filter(Boolean);

  if (sentences.length <= sentencesPerParagraph) return text;

  const joiner = locale === "ja" || locale === "zh" ? "" : " ";
  const paragraphs: string[] = [];
  for (let i = 0; i < sentences.length; i += sentencesPerParagraph) {
    paragraphs.push(sentences.slice(i, i + sentencesPerParagraph).join(joiner));
  }
  return paragraphs.join("\n\n");
}
