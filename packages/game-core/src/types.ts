/** Sections shown in the hub. Order here is display order. */
export const SECTIONS = ["trending", "sports", "puzzles", "laughs", "arcade", "pop-culture"] as const;
export type SectionId = (typeof SECTIONS)[number];

export const LEAGUES = ["nhl", "nba", "nfl", "mlb"] as const;
export type LeagueId = (typeof LEAGUES)[number];

/** Which shared engine powers a game (see docs/ARCHITECTURE.md). */
export type EngineId = "rarity" | "story" | "knowledge" | "arcade";

export type GameStatus = "playable" | "coming-soon";

/** Metadata every game must provide. UI implementations are registered separately in apps/web. */
export interface GameDefinition {
  /** Stable kebab-case id. Used in routes, storage keys and analytics. Never rename. */
  id: string;
  title: string;
  tagline: string;
  description: string;
  section: SectionId;
  engines: EngineId[];
  status: GameStatus;
  flagship: boolean;
  /** Rough play time shown on cards, e.g. "2 min". */
  duration: string;
  /** Sports games only: the leagues this game ships editions for. */
  leagues?: LeagueId[];
}
