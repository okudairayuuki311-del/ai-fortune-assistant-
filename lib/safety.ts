import type { Locale } from "@/types/i18n";

// Section 9 banned phrases per language. These are checked post-generation as a
// defense-in-depth layer in addition to the system prompt instructions.
const BANNED_PATTERNS: Record<Locale, RegExp[]> = {
  ja: [
    /必ず当たる/g,
    /絶対に復縁できる/g,
    /100%/g,
    /病気が治る/g,
    /投資で必ず儲かる/g,
    /絶対に儲かる/g,
    /必ず成功する/g,
    /死ぬ/g,
    /不幸になる/g,
    /呪われている/g,
    /離婚するしかない/g,
  ],
  vi: [
    /chắc chắn (sẽ )?(đúng|thành công|tái hợp)/gi,
    /100%/g,
    /chắc chắn khỏi bệnh/gi,
    /chắc chắn (sẽ )?(có lãi|kiếm được tiền)/gi,
    /chắc chắn sẽ thành công/gi,
    /sẽ trở nên bất hạnh/gi,
    /bị nguyền rủa/gi,
    /chỉ có (thể )?ly hôn/gi,
  ],
  en: [
    /will definitely (happen|work out|come true)/gi,
    /100%\s*(certain|guaranteed)/gi,
    /will definitely (be )?cured/gi,
    /guaranteed profit/gi,
    /will definitely succeed/gi,
    /will become unhappy/gi,
    /you are cursed/gi,
    /you (must|have to) get a divorce/gi,
  ],
  zh: [
    /一定会(实现|准|复合)/g,
    /100%/g,
    /一定能治好/g,
    /投资一定赚/g,
    /一定会成功/g,
    /一定会变得不幸/g,
    /被诅咒/g,
    /只能离婚/g,
  ],
};

const REPLACEMENT_PHRASE: Record<Locale, string> = {
  ja: "可能性があります",
  vi: "có xu hướng",
  en: "there is a tendency",
  zh: "有这种倾向",
};

export function sanitizeGeneratedText(text: string, locale: Locale): string {
  let result = text;
  for (const pattern of BANNED_PATTERNS[locale]) {
    result = result.replace(pattern, REPLACEMENT_PHRASE[locale]);
  }
  return result;
}

export function containsBannedPhrase(text: string, locale: Locale): boolean {
  return BANNED_PATTERNS[locale].some((pattern) => {
    pattern.lastIndex = 0;
    return pattern.test(text);
  });
}
