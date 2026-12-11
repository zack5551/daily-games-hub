import type { SectionId } from "@dailydrop/game-core";

export const SECTION_META: Record<SectionId, { label: string; color: string; blurb: string }> = {
  trending: { label: "Trending", color: "var(--trending)", blurb: "Timely takes on the games you know." },
  sports: { label: "Sports", color: "var(--sports)", blurb: "Know ball? Prove it." },
  puzzles: { label: "Puzzles", color: "var(--puzzles)", blurb: "Out-think the crowd." },
  laughs: { label: "Laughs", color: "var(--laughs)", blurb: "Accidentally write something hilarious." },
  arcade: { label: "Arcade", color: "var(--arcade)", blurb: "Quick reflex games with a twist." },
  "pop-culture": { label: "Pop Culture", color: "var(--pop)", blurb: "Movies, music and everything online." },
};
