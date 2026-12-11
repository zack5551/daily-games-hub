import { getDropNumber } from "@dailydrop/game-core";
import { CASES, type RareCrimesCase } from "./cases";

export const PROMPT_SECONDS = 20;
/** Network/render slack before an answer counts as late. */
export const GRACE_MS = 1500;
export const PROMPTS_PER_CASE = 7;
export const MAX_SCORE = PROMPTS_PER_CASE * 100;

/** Ranks from the master brief (section 6.1). */
export const RANKS = [
  { min: 600, title: "Criminal Mastermind" },
  { min: 450, title: "Prime Suspect" },
  { min: 300, title: "Accomplice" },
  { min: 150, title: "Suspect" },
  { min: 0, title: "Bystander" },
] as const;

export function rankFor(score: number): string {
  return RANKS.find((r) => score >= r.min)?.title ?? "Bystander";
}

/** The case for a daily key. Rotates through CASES; every player gets the same case each day. */
export function caseForDay(dailyKey: string, cases: RareCrimesCase[] = CASES): RareCrimesCase {
  const n = getDropNumber(dailyKey);
  const idx = (((n - 1) % cases.length) + cases.length) % cases.length;
  const c = cases[idx];
  if (!c) throw new Error("No Rare Crimes cases configured");
  return c;
}

export function getCase(id: string): RareCrimesCase | undefined {
  return CASES.find((c) => c.id === id);
}
