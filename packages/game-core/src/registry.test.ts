import { GAME_CATALOG } from "./catalog";
import { createRegistry } from "./registry";
import type { GameDefinition } from "./types";

const base: GameDefinition = {
  id: "x", title: "X", tagline: "", description: "", section: "puzzles",
  engines: ["rarity"], status: "coming-soon", flagship: false, duration: "1 min",
};

describe("game registry", () => {
  it("loads the real catalog", () => {
    const r = createRegistry(GAME_CATALOG);
    expect(r.get("rare-crimes")?.status).toBe("playable");
    expect(r.flagships().map((g) => g.id)).toEqual(["rare-crimes", "fake-newsroom", "benchwarmer", "hooked"]);
    expect(r.get("benchwarmer")?.leagues).toEqual(["nhl", "nba", "nfl", "mlb"]);
  });

  it("rejects duplicate ids", () => {
    expect(() => createRegistry([base, base])).toThrow(/Duplicate/);
  });

  it("rejects non-kebab ids", () => {
    expect(() => createRegistry([{ ...base, id: "Rare_Crimes" }])).toThrow(/Invalid game id/);
  });

  it("requires leagues for sports games", () => {
    expect(() => createRegistry([{ ...base, section: "sports" }])).toThrow(/leagues/);
  });
});
