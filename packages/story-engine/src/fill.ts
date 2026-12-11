/**
 * Story templates use slots:
 *   {0}   the answer to prompt 0
 *   {a:0} the answer to prompt 0 with "a" or "an" in front
 * The first letter of a sentence is capitalised automatically.
 */
export type StorySegment =
  | { kind: "text"; text: string }
  | { kind: "answer"; text: string; slot: number; missing: boolean };

const SLOT = /\{(a:)?(\d+)\}/g;

export function templateSlots(template: string): number[] {
  return [...template.matchAll(SLOT)].map((m) => Number(m[2]));
}

export function indefiniteArticle(word: string): "a" | "an" {
  return /^[aeiou]/i.test(word.trim()) ? "an" : "a";
}

export function fillStory(template: string, answers: readonly (string | null | undefined)[], missing = "???"): StorySegment[] {
  const out: StorySegment[] = [];
  let last = 0;
  for (const m of template.matchAll(SLOT)) {
    const idx = m.index ?? 0;
    const slot = Number(m[2]);
    const value = answers[slot]?.trim();
    const isMissing = !value;
    const word = isMissing ? missing : value;
    let before = template.slice(last, idx);
    if (m[1]) before += (isMissing ? "a" : indefiniteArticle(word)) + " ";
    if (before) out.push({ kind: "text", text: before });
    out.push({ kind: "answer", text: word, slot, missing: isMissing });
    last = idx + m[0].length;
  }
  if (last < template.length) out.push({ kind: "text", text: template.slice(last) });
  return capitaliseSentences(out);
}

/** Capitalises the first letter after the start of the story or after ". ", "? " or "! ". */
function capitaliseSentences(segments: StorySegment[]): StorySegment[] {
  let atStart = true;
  return segments.map((seg) => {
    let text = seg.text;
    if (atStart) text = text.replace(/^(\s*)([a-z])/, (_, s: string, c: string) => s + c.toUpperCase());
    if (seg.kind === "text") {
      text = text.replace(/([.?!]\s+)([a-z])/g, (_, p: string, c: string) => p + c.toUpperCase());
      atStart = /[.?!]\s*$/.test(text) || (atStart && text.trim() === "");
    } else {
      atStart = false;
    }
    return { ...seg, text };
  });
}

export function storyToPlainText(segments: StorySegment[]): string {
  return segments.map((s) => s.text).join("");
}
