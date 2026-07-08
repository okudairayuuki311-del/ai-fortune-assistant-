import type { Locale } from "@/types/i18n";

type LabelSet = Record<Locale, string>;

export interface OptionDef {
  value: string;
  label: LabelSet;
}

export const CATEGORIES: OptionDef[] = [
  { value: "love", label: { ja: "恋愛", vi: "Tình duyên", en: "Love", zh: "恋爱" } },
  { value: "reconciliation", label: { ja: "復縁", vi: "Tái hợp", en: "Reconciliation", zh: "复合" } },
  { value: "one_sided_love", label: { ja: "片思い", vi: "Đơn phương", en: "One-sided love", zh: "单相思" } },
  { value: "marriage", label: { ja: "結婚", vi: "Hôn nhân", en: "Marriage", zh: "婚姻" } },
  { value: "work", label: { ja: "仕事", vi: "Công việc", en: "Work", zh: "工作" } },
  { value: "career_change", label: { ja: "転職", vi: "Đổi việc", en: "Career change", zh: "换工作" } },
  { value: "money", label: { ja: "金運", vi: "Tài lộc", en: "Money luck", zh: "财运" } },
  { value: "relationships", label: { ja: "人間関係", vi: "Quan hệ xã hội", en: "Relationships", zh: "人际关系" } },
  { value: "family", label: { ja: "家庭", vi: "Gia đạo", en: "Family", zh: "家庭" } },
  { value: "general", label: { ja: "総合運", vi: "Vận mệnh tổng quát", en: "General fortune", zh: "总运" } },
  { value: "compatibility", label: { ja: "相性", vi: "Tương hợp", en: "Compatibility", zh: "相性" } },
];

export const DIVINATION_METHODS: OptionDef[] = [
  { value: "western_astrology", label: { ja: "西洋占星術", vi: "Chiêm tinh học phương Tây", en: "Western Astrology", zh: "西洋占星术" } },
  { value: "tarot", label: { ja: "タロットカード", vi: "Bài Tarot", en: "Tarot Cards", zh: "塔罗牌" } },
  { value: "eastern_astrology", label: { ja: "東洋占星術", vi: "Chiêm tinh học phương Đông", en: "Eastern Astrology", zh: "东方占星术" } },
  { value: "four_pillars", label: { ja: "四柱推命", vi: "Tứ trụ mệnh lý", en: "Four Pillars of Destiny", zh: "四柱推命" } },
  { value: "feng_shui", label: { ja: "風水", vi: "Phong thủy", en: "Feng Shui", zh: "风水" } },
  { value: "numerology", label: { ja: "数秘術", vi: "Thần số học", en: "Numerology", zh: "数秘术" } },
  { value: "nine_star_ki", label: { ja: "九星気学", vi: "Cửu tinh khí học", en: "Nine Star Ki", zh: "九星气学" } },
  { value: "name_reading", label: { ja: "姓名判断", vi: "Xem tên", en: "Name Reading", zh: "姓名判断" } },
  { value: "shuku_astrology", label: { ja: "宿曜占星術", vi: "Chiêm tinh Shukuyo", en: "Shukuyo Astrology", zh: "宿曜占星术" } },
  { value: "oracle_card", label: { ja: "オラクルカード", vi: "Bài Oracle", en: "Oracle Cards", zh: "神谕卡" } },
];

export const TONES: OptionDef[] = [
  { value: "gentle", label: { ja: "やさしい", vi: "Nhẹ nhàng", en: "Gentle", zh: "温柔" } },
  { value: "professional", label: { ja: "専門的", vi: "Chuyên nghiệp", en: "Professional", zh: "专业" } },
  { value: "spiritual", label: { ja: "スピリチュアル", vi: "Tâm linh", en: "Spiritual", zh: "灵性" } },
  { value: "realistic", label: { ja: "現実的", vi: "Thực tế", en: "Realistic", zh: "现实" } },
  { value: "comforting", label: { ja: "慰める", vi: "An ủi", en: "Comforting", zh: "安慰" } },
  { value: "positive", label: { ja: "前向き", vi: "Tích cực", en: "Positive", zh: "积极" } },
];

export const GENDERS: OptionDef[] = [
  { value: "male", label: { ja: "男性", vi: "Nam", en: "Male", zh: "男性" } },
  { value: "female", label: { ja: "女性", vi: "Nữ", en: "Female", zh: "女性" } },
  { value: "other", label: { ja: "その他", vi: "Khác", en: "Other", zh: "其他" } },
];

export const RELATIONSHIP_STATUSES: OptionDef[] = [
  { value: "single", label: { ja: "独身", vi: "Độc thân", en: "Single", zh: "单身" } },
  { value: "dating", label: { ja: "交際中", vi: "Đang hẹn hò", en: "Dating", zh: "交往中" } },
  { value: "married", label: { ja: "既婚", vi: "Đã kết hôn", en: "Married", zh: "已婚" } },
  { value: "separated", label: { ja: "別居・別れた", vi: "Đã chia tay/ly thân", en: "Separated", zh: "分居/分手" } },
];

export const SOCIAL_PLATFORMS: Record<Locale, OptionDef[]> = {
  ja: [
    { value: "x", label: { ja: "X", vi: "X", en: "X", zh: "X" } },
    { value: "instagram", label: { ja: "Instagram", vi: "Instagram", en: "Instagram", zh: "Instagram" } },
    { value: "coconala", label: { ja: "ココナラ集客文", vi: "Coconala", en: "Coconala", zh: "Coconala" } },
    { value: "line_official", label: { ja: "LINE公式", vi: "LINE", en: "LINE Official", zh: "LINE官方" } },
  ],
  vi: [
    { value: "facebook", label: { ja: "Facebook", vi: "Facebook", en: "Facebook", zh: "Facebook" } },
    { value: "messenger", label: { ja: "Messenger", vi: "Messenger", en: "Messenger", zh: "Messenger" } },
    { value: "zalo", label: { ja: "Zalo", vi: "Zalo", en: "Zalo", zh: "Zalo" } },
  ],
  en: [
    { value: "facebook", label: { ja: "Facebook", vi: "Facebook", en: "Facebook", zh: "Facebook" } },
    { value: "instagram", label: { ja: "Instagram", vi: "Instagram", en: "Instagram", zh: "Instagram" } },
    { value: "tiktok", label: { ja: "TikTok", vi: "TikTok", en: "TikTok", zh: "TikTok" } },
  ],
  zh: [
    { value: "wechat", label: { ja: "微信", vi: "WeChat", en: "WeChat", zh: "微信" } },
    { value: "xiaohongshu", label: { ja: "小紅書", vi: "Xiaohongshu", en: "Xiaohongshu", zh: "小红书" } },
    { value: "douyin", label: { ja: "抖音", vi: "Douyin", en: "Douyin", zh: "抖音" } },
  ],
};

export function labelFor(options: OptionDef[], value: string, locale: Locale): string {
  return options.find((o) => o.value === value)?.label[locale] ?? value;
}

const FORM_TITLE_TEMPLATE: Record<Locale, (categoryLabel: string) => string> = {
  ja: (label) => `${label}鑑定を作成`,
  vi: (label) => `Tạo bài luận giải ${label}`,
  en: (label) => `Create a ${label} Reading`,
  zh: (label) => `创建${label}解读`,
};

export function formTitleForCategory(categoryLabel: string, locale: Locale): string {
  return FORM_TITLE_TEMPLATE[locale](categoryLabel);
}
