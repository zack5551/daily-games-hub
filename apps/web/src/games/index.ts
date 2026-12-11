import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import type { GameDefinition } from "@dailydrop/game-core";

export interface GameScreenProps {
  game: GameDefinition;
}

/**
 * UI implementations for playable games, keyed by catalog id.
 * Each game is code-split so adding games doesn't slow down the hub.
 * To ship a new game: add its metadata to GAME_CATALOG, set status "playable",
 * and register its screen here. A unit test enforces that the two stay in sync.
 */
export const GAME_SCREENS: Record<string, LazyExoticComponent<ComponentType<GameScreenProps>>> = {
  "rare-crimes": lazy(() => import("./rare-crimes/RareCrimesGame")),
};
