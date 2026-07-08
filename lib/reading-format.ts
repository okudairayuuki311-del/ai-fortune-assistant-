import type { Locale } from "@/types/i18n";
import type { ReadingResult } from "@/types/reading";

type TextSectionKey =
  | "summary"
  | "personality"
  | "currentLuck"
  | "categoryReading"
  | "advice"
  | "next3DaysFocus"
  | "closingMessage";

const SECTION_LABELS: Record<Locale, Record<TextSectionKey, string>> = {
  ja: {
    summary: "総合メッセージ",
    personality: "性格傾向",
    currentLuck: "現在の運気",
    categoryReading: "ジャンル別の鑑定",
    advice: "今後のアドバイス",
    next3DaysFocus: "3日以内に意識すること",
    closingMessage: "お客様へのメッセージ",
  },
  vi: {
    summary: "Thông điệp tổng quát",
    personality: "Xu hướng tính cách",
    currentLuck: "Vận trình hiện tại",
    categoryReading: "Luận giải theo chủ đề",
    advice: "Lời khuyên cho tương lai",
    next3DaysFocus: "Điều cần lưu ý trong 3 ngày tới",
    closingMessage: "Lời nhắn gửi khách hàng",
  },
  en: {
    summary: "Overall message",
    personality: "Personality tendency",
    currentLuck: "Current fortune",
    categoryReading: "Category reading",
    advice: "Advice for the future",
    next3DaysFocus: "What to focus on within 3 days",
    closingMessage: "Closing message to the client",
  },
  zh: {
    summary: "综合信息",
    personality: "性格倾向",
    currentLuck: "当前运势",
    categoryReading: "分类解读",
    advice: "未来建议",
    next3DaysFocus: "3天内需留意的事",
    closingMessage: "给客户的结语",
  },
};

const CAUTION_LABEL: Record<Locale, string> = {
  ja: "注意点",
  vi: "Điểm cần lưu ý",
  en: "Points to be careful about",
  zh: "需要注意的地方",
};

const KEYWORD_LABEL: Record<Locale, string> = {
  ja: "今日の開運キーワード",
  vi: "Từ khóa may mắn hôm nay",
  en: "Today's lucky keyword",
  zh: "今日开运关键词",
};

export function formatReadingText(result: ReadingResult, locale: Locale): string {
  const labels = SECTION_LABELS[locale];
  const sections = (Object.keys(labels) as TextSectionKey[]).map(
    (key) => `【${labels[key]}】\n${result[key]}`
  );

  if (result.todayKeyword) {
    sections.splice(3, 0, `【${KEYWORD_LABEL[locale]}】\n${result.todayKeyword}`);
  }

  if (result.cautionPoints.length > 0) {
    sections.push(`【${CAUTION_LABEL[locale]}】\n${result.cautionPoints.map((p) => `・${p}`).join("\n")}`);
  }

  return sections.join("\n\n");
}
