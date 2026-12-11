import { storyToPlainText, fillStory } from "@dailydrop/story-engine";
import type { RareCrimesCase } from "./cases";
import { totalScore, type PromptResult } from "./machine";
import { rankFor } from "./rules";

const EMOJI: Record<string, string> = { common: "⬜", uncommon: "🟨", rare: "🟧", "one-of-a-kind": "🟥" };

export function resultEmoji(r: PromptResult): string {
  return r.score ? (EMOJI[r.score.tier.id] ?? "⬜") : "❌";
}

/** Plain-text share card. Marked provisional while scores come from the baseline lists. */
export function shareText(c: RareCrimesCase, dropNumber: number, results: readonly PromptResult[]): string {
  const total = totalScore(results);
  const provisional = results.some((r) => r.score?.basis === "provisional");
  return [
    `🔍 Rare Crimes #${dropNumber}: ${c.title}`,
    results.map(resultEmoji).join(""),
    `${rankFor(total)} · ${total} pts${provisional ? " (provisional)" : ""}`,
  ].join("\n");
}

export function storyFor(c: RareCrimesCase, results: readonly PromptResult[]) {
  return fillStory(
    c.story,
    results.map((r) => (r.outcome === "scored" ? r.raw : null)),
  );
}

export function storyText(c: RareCrimesCase, results: readonly PromptResult[]): string {
  return storyToPlainText(storyFor(c, results));
}
