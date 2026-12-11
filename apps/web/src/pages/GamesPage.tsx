import { SECTIONS } from "@dailydrop/game-core";
import { registry } from "../lib/services";
import { SECTION_META } from "../lib/sections";
import { useDaily } from "../lib/time";
import { GameCard } from "../components/GameCard";
import { todayStatus } from "../components/todayStatus";

export function GamesPage() {
  const { dailyKey } = useDaily();
  return (
    <div className="page">
      <header className="page-head">
        <h1>All games</h1>
        <p>One ranked attempt at each game, every day.</p>
      </header>
      {SECTIONS.map((s) => {
        const games = registry.bySection(s);
        if (!games.length) return null;
        const meta = SECTION_META[s];
        return (
          <section key={s} aria-labelledby={`sec-${s}`} className="section-block" style={{ "--accent": meta.color } as React.CSSProperties}>
            <div className="section-head">
              <h2 id={`sec-${s}`}><span className="dot" />{meta.label}</h2>
              <span className="muted">{meta.blurb}</span>
            </div>
            <div className="grid grid-games">
              {games.map((g) => <GameCard key={g.id} game={g} status={todayStatus(g, dailyKey)} size="sm" />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
