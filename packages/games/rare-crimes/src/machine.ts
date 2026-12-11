import { checkAnswer, canonicalize, type RejectReason } from "@dailydrop/validation";
import { baselineAnswers, scoreProvisional, type RarityScore } from "@dailydrop/rarity-engine";
import type { CasePrompt, RareCrimesCase } from "./cases";
import { GRACE_MS, PROMPT_SECONDS } from "./rules";

export type Phase = "intro" | "prompt" | "reveal" | "summary";

export interface PromptResult {
  raw: string;
  canonical: string | null;
  outcome: "scored" | "rejected" | "timeout";
  reason?: RejectReason;
  score?: RarityScore;
  points: number;
}

export interface RareCrimesState {
  caseId: string;
  phase: Phase;
  index: number;
  results: PromptResult[];
  promptStartedAt: number | null;
}

export type Action =
  | { type: "start"; now: number }
  | { type: "submit"; raw: string; now: number }
  | { type: "timeout"; now: number }
  | { type: "next"; now: number };

export function initialState(c: RareCrimesCase): RareCrimesState {
  return { caseId: c.id, phase: "intro", index: 0, results: [], promptStartedAt: null };
}

/** Scores one answer against a prompt. Pure: no clock, no storage. */
export function evaluateAnswer(raw: string, prompt: CasePrompt): PromptResult {
  const check = checkAnswer(raw);
  if (!check.ok) {
    return { raw, canonical: null, outcome: "rejected", reason: check.reason, points: 0 };
  }
  const canonical = canonicalize(check.normalized, baselineAnswers(prompt.baseline));
  const score = scoreProvisional(canonical, prompt.baseline);
  return { raw, canonical, outcome: "scored", score, points: score.points };
}

export function totalScore(results: readonly PromptResult[]): number {
  return results.reduce((sum, r) => sum + r.points, 0);
}

/** Game flow as a pure reducer, so it can be unit-tested and later replayed on the server. */
export function reducer(c: RareCrimesCase, state: RareCrimesState, action: Action): RareCrimesState {
  switch (action.type) {
    case "start":
      if (state.phase !== "intro") return state;
      return { ...state, phase: "prompt", index: 0, promptStartedAt: action.now };

    case "submit":
    case "timeout": {
      if (state.phase !== "prompt") return state;
      const prompt = c.prompts[state.index];
      if (!prompt) return state;
      const elapsed = state.promptStartedAt == null ? 0 : action.now - state.promptStartedAt;
      const late = elapsed > PROMPT_SECONDS * 1000 + GRACE_MS;
      const result: PromptResult =
        action.type === "timeout" || late
          ? { raw: action.type === "submit" ? action.raw : "", canonical: null, outcome: "timeout", points: 0 }
          : evaluateAnswer(action.raw, prompt);
      return { ...state, phase: "reveal", results: [...state.results, result], promptStartedAt: null };
    }

    case "next": {
      if (state.phase !== "reveal") return state;
      const nextIndex = state.index + 1;
      if (nextIndex >= c.prompts.length) return { ...state, phase: "summary" };
      return { ...state, phase: "prompt", index: nextIndex, promptStartedAt: action.now };
    }
  }
}
