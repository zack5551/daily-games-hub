import type { GameDefinition, SectionId } from "./types";

const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export interface GameRegistry {
  all(): readonly GameDefinition[];
  get(id: string): GameDefinition | undefined;
  bySection(section: SectionId): GameDefinition[];
  flagships(): GameDefinition[];
  playable(): GameDefinition[];
}

/** Builds a registry and validates the catalog. Throws on duplicate or malformed ids. */
export function createRegistry(games: GameDefinition[]): GameRegistry {
  const byId = new Map<string, GameDefinition>();
  for (const g of games) {
    if (!ID_PATTERN.test(g.id)) throw new Error(`Invalid game id "${g.id}" (use kebab-case)`);
    if (byId.has(g.id)) throw new Error(`Duplicate game id "${g.id}"`);
    if (g.section === "sports" && !g.leagues?.length) throw new Error(`Sports game "${g.id}" needs leagues`);
    byId.set(g.id, g);
  }
  const list = Object.freeze([...games]);
  return {
    all: () => list,
    get: (id) => byId.get(id),
    bySection: (s) => list.filter((g) => g.section === s),
    flagships: () => list.filter((g) => g.flagship),
    playable: () => list.filter((g) => g.status === "playable"),
  };
}
