export type TierId = "common" | "uncommon" | "rare" | "one-of-a-kind";

export interface Tier {
  id: TierId;
  label: string;
  points: number;
  /** Smallest share of players giving this answer that still lands in this tier. */
  minShare: number;
}

/** Tier thresholds from the master brief (section 6.1). Ordered most to least common. */
export const TIERS: readonly Tier[] = [
  { id: "common", label: "Common", points: 10, minShare: 0.15 },
  { id: "uncommon", label: "Uncommon", points: 30, minShare: 0.05 },
  { id: "rare", label: "Rare", points: 60, minShare: 0.01 },
  { id: "one-of-a-kind", label: "One of a kind", points: 100, minShare: 0 },
];

export function getTier(id: TierId): Tier {
  const t = TIERS.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown tier ${id}`);
  return t;
}

/** Tier for a real answer share (0..1) measured from player data. */
export function tierFromShare(share: number): Tier {
  if (!(share >= 0 && share <= 1)) throw new Error(`Share must be between 0 and 1, got ${share}`);
  return TIERS.find((t) => share >= t.minShare) ?? getTier("one-of-a-kind");
}
