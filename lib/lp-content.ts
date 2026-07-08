import type { Locale } from "@/types/i18n";

export interface LpContent {
  appName: string;
  headline: string;
  subheadline: string;
  features: string[];
  ctaPrimary: string;
  ctaDemo: string;
  ctaContact: string;
  contactHref: string;
}

export const LP_CONTENT: Record<Locale, LpContent> = {
  ja: {
    appName: "AI占いアシスタント",
    headline: "初心者占い師でも、AIと一緒に鑑定サービスをはじめられる",
    subheadline: "ココナラ・LINE・Xで使える鑑定文・SNS投稿文・返信文をAIが作成。相性診断・鑑定書PDF・今日/月間/年間運勢にも対応し、用語辞典と初心者ガイドつきで、調べながら安心して進められます。",
    features: [
      "初心者占い師向けにやさしい日本語で作成",
      "鑑定文作成の時間を大幅に時短",
      "ココナラ・LINE・Xの鑑定文をすぐ作成",
      "相性診断（スコア・レーダーチャート）に対応",
      "お客様に渡せる鑑定書PDFに対応",
      "今日・今月・今年の運勢カレンダーに対応",
      "西洋占星術・タロット・四柱推命・風水など占術別に対応",
      "占い用語辞典・初心者ガイドで調べながら進められる",
    ],
    ctaPrimary: "無料で試す",
    ctaDemo: "デモを見る",
    ctaContact: "アカウント相談する",
    contactHref: "mailto:okudairayuuki311@gmail.com",
  },
  vi: {
    appName: "Trợ Lý Xem Bói AI",
    headline: "Công cụ hỗ trợ người mới bắt đầu xem bói online",
    subheadline: "Tạo bài luận giải, bài đăng Facebook, tin nhắn trả lời khách bằng AI. Hỗ trợ tạo báo cáo PDF, xem vận may hôm nay/tháng này/năm này, và nhiều phương pháp như Tarot, Tử vi, Phong thủy — có từ điển thuật ngữ và hướng dẫn cho người mới đi kèm.",
    features: [
      "Công cụ dành riêng cho người mới bắt đầu xem bói online",
      "Tạo bài luận giải bằng AI chỉ trong vài giây",
      "Tạo bài đăng Facebook thu hút khách hàng",
      "Tạo tin nhắn trả lời khách chuyên nghiệp (Messenger/Zalo)",
      "Tạo báo cáo PDF sang trọng để gửi cho khách",
      "Xem vận may hôm nay / tháng này / năm này",
      "Hỗ trợ nhiều phương pháp như Tarot, Tử vi, Phong thủy",
      "Có từ điển thuật ngữ và hướng dẫn chi tiết cho người mới",
    ],
    ctaPrimary: "Dùng thử miễn phí",
    ctaDemo: "Xem demo",
    ctaContact: "Liên hệ để nhận tài khoản",
    contactHref: "mailto:okudairayuuki311@gmail.com",
  },
  en: {
    appName: "AI Fortune Assistant",
    headline: "Start your online fortune reading service with AI by your side",
    subheadline: "An AI fortune reading assistant built for beginners — create reading texts, social media posts, client replies, PDF reports, and daily/monthly/yearly fortune calendars in minutes, backed by a dictionary, templates, and a beginner guide.",
    features: [
      "Built for beginners starting an online fortune reading service",
      "Generate warm, natural reading texts in seconds",
      "Create social media posts and client replies instantly",
      "Compatibility diagnosis with scores and radar chart",
      "Presentation-quality PDF reports you can hand to clients",
      "Daily / monthly / yearly fortune calendar",
      "Supports Western Astrology, Tarot, Four Pillars, Feng Shui, and more",
      "Includes a fortune-telling dictionary and beginner guide",
    ],
    ctaPrimary: "Start for free",
    ctaDemo: "View demo",
    ctaContact: "Talk to us about an account",
    contactHref: "mailto:okudairayuuki311@gmail.com",
  },
  zh: {
    appName: "AI占卜助手",
    headline: "面向新手占卜师的AI解读工具",
    subheadline: "自动生成占卜解读、社交媒体文案、客户回复。支持生成鑑定书PDF、今日/本月/今年运势日历，并覆盖西洋占星术、塔罗牌、四柱推命、风水等多种占术，配备术语词典和新手指南。",
    features: [
      "专为新手占卜师打造的AI工具",
      "自动生成温暖自然的占卜解读内容",
      "自动生成社交媒体推广文案",
      "自动生成客户回复消息",
      "支持相性诊断（评分・雷达图）",
      "支持生成可直接交付客户的解读书PDF",
      "支持今日・本月・今年运势日历",
      "支持术语词典与新手指南，随时查阅",
    ],
    ctaPrimary: "免费开始",
    ctaDemo: "查看演示",
    ctaContact: "咨询开通账号",
    contactHref: "mailto:okudairayuuki311@gmail.com",
  },
};
