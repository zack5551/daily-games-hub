/**
 * Turns a raw answer into a comparable form:
 * lower case, accents removed, apostrophes dropped, punctuation to spaces,
 * whitespace collapsed, and a leading "a", "an" or "the" removed.
 * "The Pierogi!" -> "pierogi", "Mc Donald's" -> "mc donalds".
 */
export function normalizeAnswer(raw: string): string {
  return raw
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(a|an|the) /, "");
}

/**
 * Maps simple plural/singular variants onto a known form, so "knives" and "knife"
 * or "scissor" and "scissors" count as the same answer when one is in `known`.
 */
export function canonicalize(normalized: string, known: Iterable<string>): string {
  const set = known instanceof Set ? (known as Set<string>) : new Set(known);
  if (set.has(normalized)) return normalized;
  const candidates = [
    normalized.endsWith("ies") ? normalized.slice(0, -3) + "y" : null,
    normalized.endsWith("ves") ? normalized.slice(0, -3) + "fe" : null,
    normalized.endsWith("ves") ? normalized.slice(0, -3) + "f" : null,
    normalized.endsWith("es") ? normalized.slice(0, -2) : null,
    normalized.endsWith("s") ? normalized.slice(0, -1) : null,
    normalized + "s",
    normalized + "es",
  ];
  for (const c of candidates) if (c && set.has(c)) return c;
  return normalized;
}
