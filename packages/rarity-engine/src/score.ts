import { getTier, tierFromShare, type Tier } from "./tiers";

/**
 * How a score was produced. The UI must show this so provisional scores are never
 * presented as real player statistics.
 * - "player-data": measured from real answers by enough players.
 * - "provisional": from a hand-written baseline list, used before real data exists.
 */
export type ScoreBasis = "player-data" | "provisional";

export interface RarityScore {
  tier: Tier;
  points: number;
  basis: ScoreBasis;
  /** Real share of players (0..1). Only present when basis is "player-data". */
  share?: number;
  /** True when the answer wasn't on the baseline list and couldn't be checked locally. */
  unverified?: boolean;
}

/** A hand-written list of expected answers for one prompt, sorted by how common we expect them. */
export interface Baseline {
  common: string[];
  uncommon: string[];
  rare: string[];
}

export function baselineAnswers(b: Baseline): string[] {
  return [...b.common, ...b.uncommon, ...b.rare];
}

/**
 * Provisional scoring before real player data exists (brief, section 11).
 * Listed answers take their listed tier. Unlisted answers get "rare" and are flagged unverified.
 * "One of a kind" is never awarded provisionally: it needs real player data.
 */
export function scoreProvisional(canonicalAnswer: string, baseline: Baseline): RarityScore {
  const tierId = baseline.common.includes(canonicalAnswer)
    ? "common"
    : baseline.uncommon.includes(canonicalAnswer)
      ? "uncommon"
      : "rare";
  const tier = getTier(tierId);
  const unverified = tierId === "rare" && !baseline.rare.includes(canonicalAnswer);
  return { tier, points: tier.points, basis: "provisional", ...(unverified ? { unverified } : {}) };
}

/** Below this many answers to a prompt, shares are too noisy to use. */
export const MIN_SAMPLE_SIZE = 200;

/**
 * Scoring from real answer counts (for the server-side scorer in a later sprint).
 * Falls back to provisional scoring when the sample is too small.
 */
export function scoreFromCounts(
  canonicalAnswer: string,
  answerCount: number,
  totalAnswers: number,
  fallback: Baseline,
): RarityScore {
  if (totalAnswers < MIN_SAMPLE_SIZE) return scoreProvisional(canonicalAnswer, fallback);
  const share = answerCount / totalAnswers;
  const tier = tierFromShare(share);
  return { tier, points: tier.points, basis: "player-data", share };
}
