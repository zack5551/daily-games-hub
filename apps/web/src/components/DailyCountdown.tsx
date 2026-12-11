import { formatCountdown } from "@dailydrop/game-core";
import { useDaily } from "../lib/time";
import { ClockIcon } from "./Icons";

/** Live countdown to the next drop (midnight Eastern). */
export function DailyCountdown({ compact = false }: { compact?: boolean }) {
  const { msLeft } = useDaily();
  return (
    <span className={compact ? "countdown countdown-compact" : "countdown"} role="timer" aria-label={`Next drop in ${formatCountdown(msLeft)}`}>
      <ClockIcon size={16} />
      {!compact && <span className="countdown-label">Next drop</span>}
      <span className="countdown-time" data-testid="countdown">{formatCountdown(msLeft)}</span>
    </span>
  );
}
