import { z } from "zod";

const locale = z.enum(["ja", "vi", "en", "zh"]);

export const readingRequestSchema = z.object({
  customer_name: z.string().min(1).max(100),
  birth_date: z.string().optional().nullable(),
  gender: z.string().optional().nullable(),
  category: z.string().min(1),
  divination_method: z.string().min(1),
  question: z.string().min(1).max(4000),
  tone: z.string().min(1),
  output_language: locale,
  partner_birth_date: z.string().optional().nullable(),
  partner_gender: z.string().optional().nullable(),
  relationship_status: z.string().optional().nullable(),
  contact_frequency: z.string().optional().nullable(),
  current_problem: z.string().max(2000).optional().nullable(),
  desired_future: z.string().max(2000).optional().nullable(),
});

export type ReadingRequest = z.infer<typeof readingRequestSchema>;

const score = z.number().min(0).max(100);

const compatibilityScoresSchema = z.object({
  overall: score,
  values: score,
  love: score,
  marriage: score,
  communication: score,
  moneySense: score,
  future: score,
});

export const readingResultSchema = z.object({
  summary: z.string(),
  personality: z.string(),
  currentLuck: z.string(),
  categoryReading: z.string(),
  advice: z.string(),
  closingMessage: z.string(),
  todayKeyword: z.string(),
  next3DaysFocus: z.string(),
  scores: z.object({
    overall: score,
    love: score,
    work: score,
    money: score,
    relationship: score,
    health: score,
  }),
  yearlyLuck: z
    .array(
      z.object({
        month: z.string(),
        score: score,
        message: z.string(),
      })
    )
    .min(1),
  compatibility: compatibilityScoresSchema,
  luckyItems: z.object({
    color: z.string(),
    number: z.string(),
    direction: z.string(),
    item: z.string(),
    action: z.string(),
  }),
  cautionPoints: z.array(z.string()).min(1),
});

export const socialPostRequestSchema = z.object({
  output_language: locale,
  platform: z.string().min(1),
  category: z.string().min(1),
  reading_text: z.string().min(1).max(6000),
  reading_id: z.string().uuid().optional(),
});

export type SocialPostRequest = z.infer<typeof socialPostRequestSchema>;

export const replyRequestSchema = z.object({
  output_language: locale,
  customer_name: z.string().min(1).max(100),
  question: z.string().min(1).max(4000),
  reading_text: z.string().min(1).max(6000),
  reading_id: z.string().uuid().optional(),
});

export type ReplyRequest = z.infer<typeof replyRequestSchema>;

export const settingsSchema = z.object({
  display_name: z.string().max(100).optional().nullable(),
  business_name: z.string().max(100).optional().nullable(),
  ui_language: locale,
  output_language: locale,
});

export type SettingsInput = z.infer<typeof settingsSchema>;

export const compatibilityRequestSchema = z.object({
  name: z.string().min(1).max(100),
  birth_date: z.string().optional().nullable(),
  birth_time: z.string().optional().nullable(),
  gender: z.string().optional().nullable(),
  partner_name: z.string().min(1).max(100),
  partner_birth_date: z.string().optional().nullable(),
  partner_birth_time: z.string().optional().nullable(),
  partner_gender: z.string().optional().nullable(),
  relationship_status: z.string().optional().nullable(),
  question: z.string().min(1).max(4000),
  divination_method: z.string().min(1),
  output_language: locale,
});

export type CompatibilityRequest = z.infer<typeof compatibilityRequestSchema>;

export const compatibilityResultSchema = z.object({
  summary: z.string(),
  strengths: z.preprocess(
    (val) => (typeof val === "string" ? [val] : val),
    z.array(z.string()).min(1)
  ),
  cautionPoints: z.array(z.string()).min(1),
  improvementAdvice: z.string(),
  closingMessage: z.string().default(""),
  scores: compatibilityScoresSchema,
});

const luckScoresSchema = z.object({
  overall: score,
  love: score,
  work: score,
  money: score,
  relationship: score,
  health: score,
});

export const calendarRequestSchema = z.object({
  birth_date: z.string().optional().nullable(),
  gender: z.string().optional().nullable(),
  divination_method: z.string().min(1),
  target_date: z.string().optional().nullable(),
  target_month: z.number().int().min(1).max(12).optional().nullable(),
  target_year: z.number().int().min(1900).max(2200).optional().nullable(),
  output_language: locale,
});

export type CalendarRequest = z.infer<typeof calendarRequestSchema>;

const calendarLuckyItemsSchema = z.object({
  color: z.string(),
  number: z.string(),
  direction: z.string(),
  item: z.string(),
  action: z.string(),
});

const dailyMessagePointSchema = z.object({
  day: z.number().int(),
  score: score,
  label: z.string(),
  message: z.string(),
});

function toDayNumber(value: unknown): number | null {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const dateMatch = value.match(/-(\d{1,2})$/);
    if (dateMatch) return Number(dateMatch[1]);
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

function toDayNumberArray(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  return value.map(toDayNumber).filter((v): v is number => v !== null);
}

/**
 * Accepts both the legacy flat shape (luckyColor/luckyDirection/luckyAction,
 * cautionNote, date-string goodDays/cautionDays) and the current shape, so
 * previously generated fortune_calendar_results rows keep rendering.
 */
export const calendarResultSchema = z.preprocess((raw) => {
  if (typeof raw !== "object" || raw === null) return raw;
  const obj = raw as Record<string, unknown>;
  const out: Record<string, unknown> = { ...obj };

  if (!out.luckyItems && (out.luckyColor || out.luckyDirection || out.luckyAction)) {
    out.luckyItems = {
      color: out.luckyColor ?? "",
      number: "",
      direction: out.luckyDirection ?? "",
      item: "",
      action: out.luckyAction ?? "",
    };
  }
  if (!out.cautionPoints && typeof out.cautionNote === "string") {
    out.cautionPoints = out.cautionNote ? [out.cautionNote] : [];
  }
  out.goodDays = toDayNumberArray(out.goodDays);
  out.cautionDays = toDayNumberArray(out.cautionDays);
  out.loveDays = toDayNumberArray(out.loveDays);
  out.moneyDays = toDayNumberArray(out.moneyDays);
  out.workDays = toDayNumberArray(out.workDays);
  out.dailyMessages = Array.isArray(out.dailyMessages) ? out.dailyMessages : [];
  out.monthlyBreakdown = Array.isArray(out.monthlyBreakdown) ? out.monthlyBreakdown : [];
  out.bestMonths = Array.isArray(out.bestMonths) ? out.bestMonths : [];
  out.cautionMonths = Array.isArray(out.cautionMonths) ? out.cautionMonths : [];
  out.lovePeakMonths = Array.isArray(out.lovePeakMonths) ? out.lovePeakMonths : [];
  out.moneyPeakMonths = Array.isArray(out.moneyPeakMonths) ? out.moneyPeakMonths : [];
  out.workPeakMonths = Array.isArray(out.workPeakMonths) ? out.workPeakMonths : [];

  return out;
}, z.object({
  overallMessage: z.string(),
  scores: luckScoresSchema,
  luckyItems: calendarLuckyItemsSchema,
  cautionPoints: z.array(z.string()).default([]),
  advice: z.string().default(""),
  closingMessage: z.string().default(""),
  goodDays: z.array(z.number()).default([]),
  cautionDays: z.array(z.number()).default([]),
  loveDays: z.array(z.number()).default([]),
  moneyDays: z.array(z.number()).default([]),
  workDays: z.array(z.number()).default([]),
  dailyMessages: z.array(dailyMessagePointSchema).default([]),
  monthlyBreakdown: z
    .array(
      z.object({
        month: z.string(),
        score: score,
        message: z.string(),
      })
    )
    .default([]),
  bestMonths: z.array(z.number()).default([]),
  cautionMonths: z.array(z.number()).default([]),
  lovePeakMonths: z.array(z.number()).default([]),
  moneyPeakMonths: z.array(z.number()).default([]),
  workPeakMonths: z.array(z.number()).default([]),
}));
