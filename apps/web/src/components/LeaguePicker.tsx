import { LEAGUES, type LeagueId } from "@dailydrop/game-core";
import { LEAGUE_META } from "../lib/league";

export function LeaguePicker({ value, onChange }: { value: LeagueId; onChange: (l: LeagueId) => void }) {
  return (
    <div className="league-picker" role="radiogroup" aria-label="Choose a league">
      {LEAGUES.map((id) => {
        const m = LEAGUE_META[id];
        const on = id === value;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={on}
            className={on ? "league is-on" : "league"}
            style={{ "--league": m.color } as React.CSSProperties}
            onClick={() => onChange(id)}
          >
            <span className="league-name">{m.name}</span>
            <span className="league-sport">{m.sport}</span>
          </button>
        );
      })}
    </div>
  );
}
