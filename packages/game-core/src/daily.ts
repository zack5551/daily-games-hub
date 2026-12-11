/**
 * Daily challenge timing. Every daily challenge resets at midnight Eastern Time
 * (America/Toronto), including across daylight-saving changes.
 */
export const DAILY_TIME_ZONE = "America/Toronto";
/** Drop #1. Challenge numbers count days from this Eastern date. */
export const LAUNCH_DAY_KEY = "2026-12-11";

const keyFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: DAILY_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** The Eastern calendar date for an instant, as YYYY-MM-DD. This is the daily challenge id. */
export function getDailyKey(at: Date = new Date()): string {
  return keyFormatter.format(at);
}

const HOUR = 3_600_000;

/** Milliseconds until the next Eastern midnight. Handles 23- and 25-hour DST days. */
export function msUntilNextReset(now: Date = new Date()): number {
  const today = getDailyKey(now);
  // The next reset is always within 26 hours. Binary-search the first instant with a new key.
  let lo = now.getTime();
  let hi = lo + 26 * HOUR;
  while (hi - lo > 1000) {
    const mid = Math.floor((lo + hi) / 2);
    if (getDailyKey(new Date(mid)) === today) lo = mid;
    else hi = mid;
  }
  // Midnight lands on a whole second; snap hi down to it.
  const reset = Math.floor(hi / 1000) * 1000;
  return Math.max(0, reset - now.getTime());
}

function keyToUtcDays(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  if (!y || !m || !d) throw new Error(`Invalid daily key "${key}"`);
  return Date.UTC(y, m - 1, d) / 86_400_000;
}

/** Drop number for a daily key: 1 on launch day. Days before launch return values below 1. */
export function getDropNumber(dailyKey: string, launchKey: string = LAUNCH_DAY_KEY): number {
  return keyToUtcDays(dailyKey) - keyToUtcDays(launchKey) + 1;
}

/** Formats a countdown as "HH:MM:SS". */
export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}
