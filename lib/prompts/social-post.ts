import type { Locale } from "@/types/i18n";
import type { SocialPostRequest } from "@/lib/validators";

const LANGUAGE_NAME: Record<Locale, string> = {
  ja: "Japanese",
  vi: "Vietnamese",
  en: "English",
  zh: "Simplified Chinese",
};

const PLATFORM_HINT: Record<Locale, string> = {
  ja: "Platforms to consider: X, Instagram, Coconala (client acquisition copy), LINE Official.",
  vi: "Platforms to consider: Facebook, Messenger, Zalo.",
  en: "Platforms to consider: Facebook, Instagram, TikTok captions.",
  zh: "Platforms to consider: WeChat (微信), Xiaohongshu (小红书), Douyin (抖音).",
};

export function buildSocialPostSystemPrompt(outputLanguage: Locale): string {
  return `You help beginner fortune tellers write social media posts in ${LANGUAGE_NAME[outputLanguage]} to attract clients for their online fortune reading service.
${PLATFORM_HINT[outputLanguage]}

Rules:
- Never use absolute or fear-mongering claims (no "100% accurate", "guaranteed", "cursed", etc).
- Keep the post warm, trustworthy, and not "too spiritual/suspicious" — it should feel safe and approachable.
- Keep it short enough for a social post (roughly 2-5 short lines), include 1-3 relevant hashtags/emojis where natural for the platform.
- Respond with plain text only, no JSON, no markdown headers.`;
}

export function buildSocialPostUserPrompt(req: SocialPostRequest): string {
  return `Platform: ${req.platform}
Consultation category this post should reference (loosely, for flavor): ${req.category}
Here is a fortune reading example this fortune teller recently wrote, for tone reference (do not copy verbatim, just match the voice):
"""
${req.reading_text}
"""
Write one social media post to help this beginner fortune teller attract new clients.`;
}
