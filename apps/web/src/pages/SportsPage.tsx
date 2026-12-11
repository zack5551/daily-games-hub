import { registry } from "../lib/services";
import { LEAGUE_META, useLeague } from "../lib/league";
import { useDaily } from "../lib/time";
import { LeaguePicker } from "../components/LeaguePicker";
import { GameCard } from "../components/GameCard";
import { todayStatus } from "../components/todayStatus";

export function SportsPage() {
  const [league, setLeague] = useLeague();
  const { dailyKey } = useDaily();
  const games = registry.bySection("sports").filter((g) => g.leagues?.includes(league));
  const meta = LEAGUE_META[league];

  return (
    <div className="page">
      <header className="page-head">
        <h1>Sports</h1>
        <p>Pick your league. Sports games ship separate daily editions for each one.</p>
      </header>
      <LeaguePicker value={league} onChange={setLeague} />
      <section aria-labelledby="sports-games" className="section-block">
        <div className="section-head">
          <h2 id="sports-games">{meta.name} games</h2>
        </div>
        <div className="grid grid-games">
          {games.map((g) => <GameCard key={g.id} game={g} status={todayStatus(g, dailyKey)} size="sm" />)}
        </div>
        <p className="note">
          Sports games need verified player data before launch. Benchwarmer {meta.name} edition is coming soon.
        </p>
      </section>
    </div>
  );
}
