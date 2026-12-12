import { CASES, PROMPT_SECONDS, caseForDay, evaluateAnswer, initialState, rankFor, reducer, shareText, storyText, totalScore } from "./index";
import { templateSlots } from "@dailydrop/story-engine";
import { normalizeAnswer } from "@dailydrop/validation";

const c = CASES[0]!;

describe("case content", () => {
  it.each(CASES.map((x) => [x.id, x]))("%s is well-formed", (_id, x) => {
    expect(x.prompts).toHaveLength(7);
    expect(new Set(templateSlots(x.story))).toEqual(new Set([0, 1, 2, 3, 4, 5, 6]));
    for (const p of x.prompts) {
      const all = [...p.baseline.common, ...p.baseline.uncommon, ...p.baseline.rare];
      expect(new Set(all).size).toBe(all.length); // no duplicates
      for (const a of all) expect(normalizeAnswer(a)).toBe(a); // stored pre-normalised
    }
  });

  it("rotates one case per Eastern day", () => {
    expect(caseForDay("2026-12-11").id).toBe(CASES[0]!.id);
    expect(caseForDay("2026-12-12").id).toBe(CASES[1]!.id);
    expect(caseForDay("2026-12-14").id).toBe(CASES[3 % CASES.length]!.id);
    // wraps around after the last case
    const wrapDay = new Date(Date.UTC(2026, 11, 11 + CASES.length, 12)).toISOString().slice(0, 10);
    expect(caseForDay(wrapDay).id).toBe(CASES[0]!.id);
  });
});

describe("evaluateAnswer", () => {
  const junk = c.prompts[2]!; // junk drawer
  it("scores listed answers by tier, plurals included", () => {
    expect(evaluateAnswer("Batteries", junk)).toMatchObject({ outcome: "scored", points: 10, canonical: "batteries" });
    expect(evaluateAnswer("an expired coupon", junk)).toMatchObject({ points: 60, canonical: "expired coupon" });
  });
  it("rejects blocked answers with zero points", () => {
    expect(evaluateAnswer("nazi", junk)).toMatchObject({ outcome: "rejected", reason: "blocked", points: 0 });
  });
});

describe("game flow", () => {
  it("plays a full case", () => {
    let s = initialState(c);
    let t = 1_000;
    s = reducer(c, s, { type: "start", now: t });
    expect(s.phase).toBe("prompt");
    const answers = ["mudroom", "chef", "expired coupon", "", "money", "receipt", "zamboni"];
    for (const a of answers) {
      t += 5_000;
      s = reducer(c, s, a ? { type: "submit", raw: a, now: t } : { type: "timeout", now: t });
      expect(s.phase).toBe("reveal");
      s = reducer(c, s, { type: "next", now: t });
    }
    expect(s.phase).toBe("summary");
    expect(s.results.map((r) => r.points)).toEqual([60, 10, 60, 0, 10, 60, 60]);
    expect(totalScore(s.results)).toBe(260);
    expect(rankFor(260)).toBe("Suspect");
    expect(storyText(c, s.results)).toContain("Police are questioning ???");
    expect(shareText(c, 1, s.results)).toBe("🔍 Rare Crimes #1: The Cold Casserole\n🟧⬜🟧❌⬜🟧🟧\nSuspect · 260 pts (provisional)");
  });

  it("treats a late submission as a timeout", () => {
    let s = reducer(c, initialState(c), { type: "start", now: 0 });
    s = reducer(c, s, { type: "submit", raw: "kitchen", now: (PROMPT_SECONDS + 5) * 1000 });
    expect(s.results[0]).toMatchObject({ outcome: "timeout", points: 0 });
  });

  it("ignores actions in the wrong phase", () => {
    const s = initialState(c);
    expect(reducer(c, s, { type: "submit", raw: "x", now: 0 })).toBe(s);
    expect(reducer(c, s, { type: "next", now: 0 })).toBe(s);
  });
});

describe("case library", () => {
  it("has unique case ids and titles", () => {
    expect(new Set(CASES.map((c) => c.id)).size).toBe(CASES.length);
    expect(new Set(CASES.map((c) => c.title)).size).toBe(CASES.length);
  });

  it("covers launch week without repeats (Dec 11-20)", () => {
    expect(CASES.length).toBeGreaterThanOrEqual(10);
    const ids = Array.from({ length: 10 }, (_, i) => caseForDay(`2026-12-${String(11 + i).padStart(2, "0")}`).id);
    expect(new Set(ids).size).toBe(10);
  });

  it("no baseline list holds a singular and plural of the same answer", () => {
    for (const c of CASES) {
      for (const p of c.prompts) {
        const all = new Set([...p.baseline.common, ...p.baseline.uncommon, ...p.baseline.rare]);
        for (const a of all) expect(all.has(a + "s") || all.has(a + "es"), `${c.id}: "${a}"`).toBe(false);
      }
    }
  });

  it("every story reads cleanly with sample answers", () => {
    for (const c of CASES) {
      const text = storyText(c, c.prompts.map((p) => ({ raw: p.baseline.common[0]!, canonical: p.baseline.common[0]!, outcome: "scored" as const, points: 10 })));
      expect(text, c.id).not.toMatch(/\{|\}|\?\?\?|\ba an\b|\ban a\b/);
    }
  });
});
