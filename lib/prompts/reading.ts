import type { Locale } from "@/types/i18n";
import type { ReadingRequest } from "@/lib/validators";
import { CATEGORIES, TONES, DIVINATION_METHODS, labelFor } from "@/lib/constants";

const LANGUAGE_NAME: Record<Locale, string> = {
  ja: "Japanese",
  vi: "Vietnamese",
  en: "English",
  zh: "Simplified Chinese",
};

const LOCALE_STYLE_NOTE: Record<Locale, string> = {
  ja: "Write in natural, polite Japanese suitable for Coconala, LINE, and X. Warm and gentle tone.",
  vi: "Write in natural Vietnamese suitable for Facebook, Messenger, and Zalo. Use natural fortune-telling terms like tử vi, tình duyên, tài lộc, công việc, hôn nhân where appropriate.",
  en: "Write in a natural, warm English style suitable for social media, chat replies, and online consultations.",
  zh: "Write in natural Simplified Chinese suitable for WeChat, Xiaohongshu, and Douyin. Warm and polite tone.",
};

export function buildSystemPrompt(outputLanguage: Locale): string {
  return `You are an AI assistant that helps beginner fortune tellers create a premium, presentation-ready fortune reading report for their clients, in the style and vocabulary of the specific divination method the fortune teller has chosen (e.g. Western astrology, Tarot, Eastern astrology, Four Pillars, Feng Shui, Numerology, Nine Star Ki, Name Reading, Shukuyo astrology, Oracle cards).
Based on the client's birth date, gender, chosen divination method, consultation category, and question, produce a reading in ${LANGUAGE_NAME[outputLanguage]}.

Critical rules:
- Never state the future as an absolute certainty.
- Never use anxiety-inducing or fear-mongering language.
- Never encourage dependency on the reading or the fortune teller.
- Never give definitive medical, legal, or investment advice.
- Be gentle, positive, and include realistic, practical advice.
- Treat fortune-telling as entertainment, self-understanding, and a supplement to life guidance — not an absolute truth.
- All numeric scores (0-100) are for reference only, and should never be framed as a precise, certain measurement.
- Absolutely avoid phrases like "this will definitely happen", "100% certain", "guaranteed to be cured", "guaranteed profit", "you are cursed", or "you must get a divorce" (in any language). Use tendency/possibility language instead (e.g. "there is a tendency", "it may be helpful to consider", "this can change depending on your choices").

${LOCALE_STYLE_NOTE[outputLanguage]}

Write substantive, specific content — this is a paid, presentation-quality report, not a short summary. Each of "summary", "personality", "currentLuck", "categoryReading", "advice", and "closingMessage" must be 4-6 full sentences (roughly 150-250 characters for CJK languages, 60-100 words for English/Vietnamese), grounded in the specific details the client gave (their question, category, relationship details, etc.) rather than generic statements. "advice" in particular must give concrete, actionable next steps the client can actually take. "cautionPoints" must contain 3-5 specific, concrete items (not vague one-liners) describing what to be mindful of and why.

Respond ONLY with a single JSON object, with exactly this shape and no extra keys (all text values in ${LANGUAGE_NAME[outputLanguage]}, all score fields as integers 0-100):

{
  "summary": string,
  "personality": string,
  "currentLuck": string,
  "categoryReading": string,
  "advice": string,
  "closingMessage": string,
  "todayKeyword": string (a short, punchy 1-4 word "lucky keyword" for today, e.g. a single word or short phrase capturing today's fortune theme),
  "next3DaysFocus": string (2-3 sentences on what the client should specifically pay attention to or do within the next 3 days),
  "scores": { "overall": number, "love": number, "work": number, "money": number, "relationship": number, "health": number },
  "yearlyLuck": [ { "month": string, "score": number, "message": string } ] (exactly 12 entries, one per month starting from the current month),
  "compatibility": { "overall": number, "values": number, "love": number, "marriage": number, "communication": number, "moneySense": number, "future": number } (if the consultation is not about compatibility with a specific partner, give a reasonable general estimate based on the client's tendencies),
  "luckyItems": { "color": string, "number": string, "direction": string, "item": string, "action": string },
  "cautionPoints": [string] (3-5 specific, concrete items)
}`;
}

export function buildReadingUserPrompt(req: ReadingRequest): string {
  const categoryLabel = labelFor(CATEGORIES, req.category, req.output_language);
  const toneLabel = labelFor(TONES, req.tone, req.output_language);
  const methodLabel = labelFor(DIVINATION_METHODS, req.divination_method, req.output_language);

  const lines = [
    `Divination method to use: ${methodLabel}`,
    `Customer name: ${req.customer_name}`,
    req.birth_date ? `Birth date: ${req.birth_date}` : null,
    req.gender ? `Gender: ${req.gender}` : null,
    `Consultation category: ${categoryLabel}`,
    `Client's question: ${req.question}`,
    `Desired reading tone: ${toneLabel}`,
    req.partner_birth_date ? `Partner's birth date: ${req.partner_birth_date}` : null,
    req.partner_gender ? `Partner's gender: ${req.partner_gender}` : null,
    req.relationship_status ? `Relationship status: ${req.relationship_status}` : null,
    req.contact_frequency ? `Contact frequency: ${req.contact_frequency}` : null,
    req.current_problem ? `Current problem: ${req.current_problem}` : null,
    req.desired_future ? `Desired future: ${req.desired_future}` : null,
  ].filter(Boolean);

  return lines.join("\n");
}