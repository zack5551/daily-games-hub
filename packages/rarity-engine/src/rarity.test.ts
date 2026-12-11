import { MIN_SAMPLE_SIZE, scoreFromCounts, scoreProvisional, tierFromShare } from "./index";

const baseline = { common: ["knife"], uncommon: ["tape"], rare: ["twist tie"] };

describe("tiers", () => {
  it.each([
    [0.5, "common"], [0.15, "common"], [0.1499, "uncommon"], [0.05, "uncommon"],
    [0.049, "rare"], [0.01, "rare"], [0.0099, "one-of-a-kind"], [0, "one-of-a-kind"],
  ])("share %s -> %s", (share, id) => expect(tierFromShare(share).id).toBe(id));
  it("rejects impossible shares", () => expect(() => tierFromShare(1.2)).toThrow());
});

describe("provisional scoring", () => {
  it("uses the baseline tier and labels the basis", () => {
    expect(scoreProvisional("knife", baseline)).toMatchObject({ points: 10, basis: "provisional" });
    expect(scoreProvisional("tape", baseline).points).toBe(30);
    expect(scoreProvisional("twist tie", baseline)).toMatchObject({ points: 60 });
    expect(scoreProvisional("twist tie", baseline).unverified).toBeUndefined();
  });
  it("never awards one-of-a-kind without player data, and flags unlisted answers", () => {
    const s = scoreProvisional("melon baller", baseline);
    expect(s.tier.id).toBe("rare");
    expect(s.unverified).toBe(true);
  });
});

describe("scoring from real counts", () => {
  it("falls back to provisional below the minimum sample", () => {
    expect(scoreFromCounts("knife", 1, MIN_SAMPLE_SIZE - 1, baseline).basis).toBe("provisional");
  });
  it("uses the real share above it", () => {
    const s = scoreFromCounts("knife", 1, 1000, baseline);
    expect(s).toMatchObject({ basis: "player-data", share: 0.001, points: 100 });
  });
});
