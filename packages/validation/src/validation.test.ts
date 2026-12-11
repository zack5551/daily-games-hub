import { canonicalize, checkAnswer, isBlocked, normalizeAnswer } from "./index";

describe("normalizeAnswer", () => {
  it.each([
    ["The Pierogi!", "pierogi"],
    ["  Mc Donald's  ", "mc donalds"],
    ["Crème Brûlée", "creme brulee"],
    ["an  Expired   Coupon", "expired coupon"],
  ])("%s -> %s", (raw, out) => expect(normalizeAnswer(raw)).toBe(out));
});

describe("canonicalize", () => {
  const known = ["knife", "battery", "scissors", "sock"];
  it.each([
    ["knives", "knife"],
    ["batteries", "battery"],
    ["scissor", "scissors"],
    ["socks", "sock"],
    ["zamboni", "zamboni"],
  ])("%s -> %s", (n, out) => expect(canonicalize(n, known)).toBe(out));
});

describe("checkAnswer", () => {
  it("accepts normal answers", () => expect(checkAnswer("Rubber band")).toEqual({ ok: true, normalized: "rubber band" }));
  it("rejects empty, short, mashed and long answers", () => {
    expect(checkAnswer("   ")).toMatchObject({ ok: false, reason: "empty" });
    expect(checkAnswer("a")).toMatchObject({ ok: false, reason: "too-short" });
    expect(checkAnswer("xzxq")).toMatchObject({ ok: false, reason: "not-a-word" });
    expect(checkAnswer("x".repeat(41))).toMatchObject({ ok: false, reason: "too-long" });
  });
  it("blocks slurs but not innocent words that contain them", () => {
    expect(isBlocked("nazi")).toBe(true);
    expect(isBlocked("peacock")).toBe(false);
    expect(isBlocked("essex")).toBe(false);
    expect(checkAnswer("Hitler")).toMatchObject({ ok: false, reason: "blocked" });
  });
});
