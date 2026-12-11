/**
 * STARTER blocklist only. It catches obvious slurs and sexual terms so they never score
 * or appear in a story. It is not production moderation: anything shown publicly must also
 * pass a moderation service (see docs/DECISIONS.md, D-007).
 *
 * SUBSTRINGS are matched inside the answer with spaces removed. WORDS are matched as whole words,
 * because they appear inside harmless words ("cock" in "peacock", "sex" in "essex").
 */
const SUBSTRINGS = ["fuck", "shit", "cunt", "nigg", "faggot", "retard", "whore", "porn", "rapist"];
const WORDS = ["bitch", "dick", "cock", "pussy", "slut", "fag", "rape", "nazi", "hitler", "penis", "vagina", "sex", "kkk", "isis"];

export function isBlocked(normalized: string): boolean {
  const squashed = normalized.replace(/ /g, "");
  if (SUBSTRINGS.some((s) => squashed.includes(s))) return true;
  return normalized.split(" ").some((w) => WORDS.includes(w));
}
