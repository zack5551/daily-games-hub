import type { GameDefinition } from "@dailydrop/game-core";
import { attemptStore } from "../lib/services";
import type { TodayStatus } from "./GameCard";

/** Today's status for a game on this device. */
export function todayStatus(game: GameDefinition, dailyKey: string): TodayStatus {
  if (game.status !== "playable") return { state: "coming-soon" };
  const a = attemptStore.get(game.id, dailyKey);
  if (!a) return { state: "ready" };
  if (a.status === "completed") return { state: "played", score: a.score ?? 0 };
  return { state: "in-progress" };
}
