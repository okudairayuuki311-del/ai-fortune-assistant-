export interface LuckScores {
  overall: number;
  love: number;
  work: number;
  money: number;
  relationship: number;
  health: number;
}

export interface YearlyLuckPoint {
  month: string;
  score: number;
  message: string;
}

export interface CompatibilityScores {
  overall: number;
  values: number;
  love: number;
  marriage: number;
  communication: number;
  moneySense: number;
  future: number;
}

export interface LuckyItems {
  color: string;
  number: string;
  direction: string;
  item: string;
  action: string;
}

export interface ReadingResult {
  summary: string;
  personality: string;
  currentLuck: string;
  categoryReading: string;
  advice: string;
  closingMessage: string;
  todayKeyword: string;
  next3DaysFocus: string;
  scores: LuckScores;
  yearlyLuck: YearlyLuckPoint[];
  compatibility: CompatibilityScores;
  luckyItems: LuckyItems;
  cautionPoints: string[];
}

export const LUCK_SCORE_KEYS: (keyof LuckScores)[] = [
  "overall",
  "love",
  "work",
  "money",
  "relationship",
  "health",
];