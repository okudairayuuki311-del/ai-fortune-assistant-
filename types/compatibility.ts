import type { CompatibilityScores } from "./reading";

export interface CompatibilityResult {
  summary: string;
  strengths: string[];
  cautionPoints: string[];
  improvementAdvice: string;
  closingMessage: string;
  scores: CompatibilityScores;
}

export type { CompatibilityScores };
