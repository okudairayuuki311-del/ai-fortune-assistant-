export type Locale = "ja" | "vi" | "en" | "zh";

export const LOCALES: Locale[] = ["ja", "vi", "en", "zh"];

export const LOCALE_LABELS: Record<Locale, string> = {
  ja: "日本語",
  vi: "Tiếng Việt",
  en: "English",
  zh: "简体中文",
};

export const APP_NAME: Record<Locale, string> = {
  ja: "AI占いアシスタント",
  vi: "Trợ Lý Xem Bói AI",
  en: "AI Fortune Assistant",
  zh: "AI占卜助手",
};
