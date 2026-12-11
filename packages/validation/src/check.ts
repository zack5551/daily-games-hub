import { isBlocked } from "./blocklist";
import { normalizeAnswer } from "./normalize";

export type RejectReason = "empty" | "too-short" | "too-long" | "not-a-word" | "blocked";

export type CheckResult =
  | { ok: true; normalized: string }
  | { ok: false; reason: RejectReason; normalized: string };

export const MAX_ANSWER_LENGTH = 40;

/**
 * Basic local checks that any answer must pass before it can score.
 * This does NOT check that an answer fits its category ("is X a kitchen item?").
 * Category checks need the server-side validator (docs/DECISIONS.md, D-006).
 */
export function checkAnswer(raw: string): CheckResult {
  const normalized = normalizeAnswer(raw);
  if (!raw.trim()) return { ok: false, reason: "empty", normalized };
  if (raw.trim().length > MAX_ANSWER_LENGTH) return { ok: false, reason: "too-long", normalized };
  if (normalized.replace(/ /g, "").length < 2) return { ok: false, reason: "too-short", normalized };
  // Must contain letters, and a vowel or y somewhere, to filter keyboard mashing like "xzxq".
  if (!/[a-z]/.test(normalized) || !/[aeiouy]/.test(normalized)) return { ok: false, reason: "not-a-word", normalized };
  if (isBlocked(normalized)) return { ok: false, reason: "blocked", normalized };
  return { ok: true, normalized };
}

export const REJECT_MESSAGES: Record<RejectReason, string> = {
  empty: "No answer",
  "too-short": "Too short to count",
  "too-long": "Too long to count",
  "not-a-word": "That doesn't look like an answer",
  blocked: "That answer isn't allowed",
};
