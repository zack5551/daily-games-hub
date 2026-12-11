import { useCallback, useState } from "react";
import { LEAGUES, type LeagueId } from "@dailydrop/game-core";
import { storage } from "./services";

const KEY = "dailydrop:v1:league";

export const LEAGUE_META: Record<LeagueId, { name: string; sport: string; color: string }> = {
  nhl: { name: "NHL", sport: "Hockey", color: "#5fb4ff" },
  nba: { name: "NBA", sport: "Basketball", color: "#ff8a3d" },
  nfl: { name: "NFL", sport: "Football", color: "#5be38b" },
  mlb: { name: "MLB", sport: "Baseball", color: "#ff5a6e" },
};

function read(): LeagueId {
  const v = storage.getItem(KEY);
  return (LEAGUES as readonly string[]).includes(v ?? "") ? (v as LeagueId) : "nhl";
}

/** The player's preferred league, remembered on this device. */
export function useLeague(): [LeagueId, (l: LeagueId) => void] {
  const [league, setLeague] = useState<LeagueId>(read);
  const set = useCallback((l: LeagueId) => {
    setLeague(l);
    try {
      storage.setItem(KEY, l);
    } catch {
      /* not persisted */
    }
  }, []);
  return [league, set];
}
