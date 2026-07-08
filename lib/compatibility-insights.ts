import type { Locale } from "@/types/i18n";
import { t } from "@/lib/i18n";
import type { CompatibilityScores } from "@/types/reading";

const CATEGORY_KEYS = ["values", "love", "marriage", "communication", "moneySense"] as const;
type CategoryKey = (typeof CATEGORY_KEYS)[number];

const LABEL_KEY: Record<
  CategoryKey,
  "valuesScore" | "loveScore" | "marriageScore" | "communicationScore" | "moneySenseScore"
> = {
  values: "valuesScore",
  love: "loveScore",
  marriage: "marriageScore",
  communication: "communicationScore",
  moneySense: "moneySenseScore",
};

const BALANCED_MESSAGE: Record<Locale, string> = {
  ja: "5つの相性スコアが全体的に均整の取れた状態です。特定の面に偏らず、良い関係を維持しやすい組み合わせといえます。",
  vi: "Cả 5 chỉ số hợp tuổi đang khá cân bằng với nhau. Đây là một cặp đôi dễ duy trì mối quan hệ tốt mà không lệch hẳn về một khía cạnh nào.",
  en: "All five compatibility scores are fairly balanced. This is a pairing that can maintain a good relationship without leaning too heavily on any single area.",
  zh: "五项相性分数整体较为均衡，是容易维持良好关系、不偏重某一方面的组合。",
};

const TEMPLATE: Record<
  Locale,
  (high: string, highScore: number, low: string, lowScore: number) => string
> = {
  ja: (high, hs, low, ls) =>
    `現在は${high}（${hs}点）が最も相性の良いポイントで、${low}（${ls}点）は少し意識して歩み寄ると良い部分です。得意な面を活かしながら、苦手な面を補い合っていきましょう。`,
  vi: (high, hs, low, ls) =>
    `Hiện tại, ${high} (${hs} điểm) là điểm hợp nhau nhất, trong khi ${low} (${ls} điểm) là phần nên chú ý nhường nhịn nhau hơn một chút. Hãy phát huy điểm mạnh và bổ sung cho nhau ở phần còn thiếu.`,
  en: (high, hs, low, ls) =>
    `Right now, ${high} (${hs}/100) is where you two are most in sync, while ${low} (${ls}/100) could use a bit more mutual effort. Lean on your strong points while supporting each other on the weaker ones.`,
  zh: (high, hs, low, ls) =>
    `目前${high}（${hs}分）是两人最合拍的部分，而${low}（${ls}分）则需要多一些相互理解。不妨发挥彼此的优势，互相弥补不足之处。`,
};

export function describeCompatibilityBalance(
  scores: Pick<CompatibilityScores, "values" | "love" | "marriage" | "communication" | "moneySense">,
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

const FUTURE_OUTLOOK: Record<Locale, (score: number) => string> = {
  ja: (score) =>
    score >= 75
      ? `今後3か月は追い風が吹きやすい時期です（関係運${score}点）。二人で新しいことに挑戦したり、将来の話を具体的に進めるのに向いています。`
      : score >= 50
        ? `今後3か月は穏やかに関係を育てていける時期です（関係運${score}点）。焦らず、こまめなコミュニケーションを大切にすると安定していきます。`
        : `今後3か月はすれ違いが起きやすい時期です（関係運${score}点）。無理に結論を急がず、お互いの気持ちを丁寧に確認する時間を作りましょう。`,
  vi: (score) =>
    score >= 75
      ? `3 tháng tới là giai đoạn thuận lợi cho mối quan hệ (vận trình ${score} điểm). Đây là thời điểm tốt để cùng nhau thử điều mới hoặc bàn cụ thể về tương lai.`
      : score >= 50
        ? `3 tháng tới là giai đoạn để cả hai từ từ vun đắp mối quan hệ (vận trình ${score} điểm). Đừng vội vàng, hãy chú trọng giao tiếp thường xuyên để mối quan hệ ổn định hơn.`
        : `3 tháng tới có thể dễ xảy ra hiểu lầm (vận trình ${score} điểm). Đừng vội đi đến kết luận, hãy dành thời gian lắng nghe cảm xúc của nhau.`,
  en: (score) =>
    score >= 75
      ? `The next three months look favorable for your relationship (outlook score ${score}). It's a good time to try something new together or talk concretely about the future.`
      : score >= 50
        ? `The next three months are a time to steadily nurture the relationship (outlook score ${score}). Take it slow and keep communicating often to stay stable.`
        : `The next three months may bring some friction (outlook score ${score}). Avoid rushing to conclusions and make time to carefully check in on each other's feelings.`,
  zh: (score) =>
    score >= 75
      ? `未来3个月对两人关系较为顺利（关系运${score}分），适合一起挑战新事物，或具体聊聊未来的规划。`
      : score >= 50
        ? `未来3个月是稳步培养感情的时期（关系运${score}分），不必着急，多沟通交流会让关系更加稳定。`
        : `未来3个月容易出现意见分歧（关系运${score}分），不要急于下结论，多花时间确认彼此的想法。`,
};

export function describeFutureOutlook(futureScore: number, locale: Locale): string {
  return FUTURE_OUTLOOK[locale](futureScore);
}
