import type { LuckScores, YearlyLuckPoint } from "./reading";

export type FortuneType = "daily" | "monthly" | "yearly";

export interface CalendarLuckyItems {
  color: string;
  number: string;
  direction: string;
  item: string;
  action: string;
}

export interface DailyMessagePoint {
  day: number;
  score: number;
  label: string;
  message: string;
}

export interface CalendarFortuneResult {
  overallMessage: string;
  scores: LuckScores;
  luckyItems: CalendarLuckyItems;
  cautionPoints: string[];
  advice: string;
  closingMessage: string;
  /** Day-of-month numbers (monthly mode only; empty for daily/yearly) */
  goodDays: number[];
  cautionDays: number[];
  loveDays: number[];
  moneyDays: number[];
  workDays: number[];
  /** One entry per day of the target month (monthly mode only) */
  dailyMessages: DailyMessagePoint[];
  /** One entry per month of the target year (yearly mode only) */
  monthlyBreakdown: YearlyLuckPoint[];
  /** Month numbers 1-12 (yearly mode only) */
  bestMonths: number[];
  cautionMonths: number[];
  lovePeakMonths: number[];
  moneyPeakMonths: number[];
  workPeakMonths: number[];
}
