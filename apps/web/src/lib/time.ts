import { useEffect, useState } from "react";
import { getDailyKey, msUntilNextReset } from "@dailydrop/game-core";

/** Re-renders every `ms` milliseconds and returns the current time. */
export function useNow(ms = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return now;
}

/** Today's Eastern daily key plus the time left until it changes. Updates live at midnight ET. */
export function useDaily() {
  const now = useNow(1000);
  const date = new Date(now);
  return { dailyKey: getDailyKey(date), msLeft: msUntilNextReset(date) };
}

export function formatDropDate(dailyKey: string): string {
  const [y, m, d] = dailyKey.split("-").map(Number);
  const date = new Date(Date.UTC(y ?? 2026, (m ?? 1) - 1, d ?? 1, 12));
  return date.toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
}
