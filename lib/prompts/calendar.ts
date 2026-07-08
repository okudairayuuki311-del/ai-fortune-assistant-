import type { Locale } from "@/types/i18n";
import type { FortuneType } from "@/types/calendar";
import type { CalendarRequest } from "@/lib/validators";
import { DIVINATION_METHODS, labelFor } from "@/lib/constants";

const LANGUAGE_NAME: Record<Locale, string> = {
  ja: "Japanese",
  vi: "Vietnamese",
  en: "English",
  zh: "Simplified Chinese",
};

const FORTUNE_TYPE_LABEL: Record<FortuneType, string> = {
  daily: "a single day",
  monthly: "a full calendar month",
  yearly: "a full calendar year",
};

const BASE_FIELDS = `
  "overallMessage": string,
  "scores": { "overall": number, "love": number, "work": number, "money": number, "relationship": number, "health": number },
  "luckyItems": { "color": string, "number": string, "direction": string, "item": string, "action": string },
  "cautionPoints": [string] (2-4 specific, concrete items),
  "advice": string,
  "closingMessage": string`;

const MODE_FIELDS: Record<FortuneType, string> = {
  daily: `${BASE_FIELDS},
  "goodDays": [], "cautionDays": [], "loveDays": [], "moneyDays": [], "workDays": [], "dailyMessages": [], "monthlyBreakdown": [], "bestMonths": [], "cautionMonths": [], "lovePeakMonths": [], "moneyPeakMonths": [], "workPeakMonths": []`,
  monthly: `${BASE_FIELDS},
  "goodDays": [number] (day-of-month integers that tend to be favorable overall),
  "cautionDays": [number] (day-of-month integers to be a bit more careful on),
  "loveDays": [number] (day-of-month integers favorable for love/relationships),
  "moneyDays": [number] (day-of-month integers favorable for money matters),
  "workDays": [number] (day-of-month integers favorable for work),
  "dailyMessages": [ { "day": number, "score": number, "label": string, "message": string } ] (exactly one entry per day of the target month, day 1 through the last day of that month, in order),
  "monthlyBreakdown": [], "bestMonths": [], "cautionMonths": [], "lovePeakMonths": [], "moneyPeakMonths": [], "workPeakMonths": []`,
  yearly: `${BASE_FIELDS},
  "goodDays": [], "cautionDays": [], "loveDays": [], "moneyDays": [], "workDays": [], "dailyMessages": [],
  "monthlyBreakdown": [ { "month": string, "score": number, "message": string } ] (exactly 12 entries, one per month of the target year, "month" formatted like "1月" or the equivalent in the output language),
  "bestMonths": [number] (1-12, the most favorable months overall),
  "cautionMonths": [number] (1-12, months to be more careful in),
  "lovePeakMonths": [number] (1-12, best months for love/relationships),
  "moneyPeakMonths": [number] (1-12, best months for money),
  "workPeakMonths": [number] (1-12, best months for work)`,
};

export function buildCalendarSystemPrompt(outputLanguage: Locale, fortuneType: FortuneType): string {
  return `You are an AI assistant that helps beginner fortune tellers create a fortune forecast for ${FORTUNE_TYPE_LABEL[fortuneType]}, using the divination method the fortune teller has chosen. Respond in ${LANGUAGE_NAME[outputLanguage]}.

Critical rules:
- Never state the future as an absolute certainty.
- Never use anxiety-inducing, fear-mongering, or dependency-encouraging language.
- Never give definitive medical, legal, or investment advice.
- Absolutely avoid phrases like "this will definitely succeed", "guaranteed profit", "your illness will be cured", "you will die", "you will become unhappy", "you are cursed", "100% certain" (in any language). Use tendency/possibility language instead — e.g. "there is a tendency", "please treat this as reference information", "this can change depending on your future actions", "for important decisions, please also consult a professional".
- Be gentle, positive, and include realistic, practical advice. Frame fortune-telling as a hint for self-understanding and organizing one's actions, not a certain prediction.
- All numeric scores (0-100) are for reference only, never framed as a precise, certain measurement.

Write substantive, specific content. "overallMessage" must be 3-5 full sentences describing the tendencies for this period and what to focus on. "advice" must be 2-3 full sentences of concrete, practical guidance. "closingMessage" is a short, warm 1-2 sentence closing note. "cautionPoints" must contain 2-4 specific, concrete items with enough detail to be useful (not one-line generic warnings).

Respond ONLY with a single JSON object, with exactly this shape and no extra keys (all text values in ${LANGUAGE_NAME[outputLanguage]}, all score fields as integers 0-100, fields not relevant to this period type must be left as empty arrays exactly as shown):

{${MODE_FIELDS[fortuneType]}
}`;
}

export function buildCalendarUserPrompt(req: CalendarRequest, fortuneType: FortuneType): string {
  const methodLabel = labelFor(DIVINATION_METHODS, req.divination_method, req.output_language);

  const lines = [
    `Divination method to use: ${methodLabel}`,
    req.birth_date ? `Client's birth date: ${req.birth_date}` : null,
    req.gender ? `Client's gender: ${req.gender}` : null,
    fortuneType === "daily" && req.target_date ? `Target date: ${req.target_date}` : null,
    fortuneType === "monthly" && req.target_month && req.target_year
      ? `Target month: ${req.target_year}-${String(req.target_month).padStart(2, "0")} (this month has ${new Date(req.target_year, req.target_month, 0).getDate()} days)`
      : null,
    fortuneType === "yearly" && req.target_year ? `Target year: ${req.target_year}` : null,
  ].filter(Boolean);

  return lines.join("\n");
}
