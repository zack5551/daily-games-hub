import { Link } from "react-router-dom";
import { attemptStore, registry } from "../lib/services";
import { LEAGUE_META, useLeague } from "../lib/league";
import { Badge } from "../components/Badge";

export function ProfilePage() {
  const [league] = useLeague();
  const finished = attemptStore.list().filter((a) => a.status === "completed");
  const best = finished.filter((a) => a.gameId === "rare-crimes").reduce((m, a) => Math.max(m, a.score ?? 0), 0);
  const days = new Set(finished.map((a) => a.dailyKey)).size;

  return (
    <div className="page">
      <section className="profile-card">
        <div className="avatar" aria-hidden="true">?</div>
        <div>
          <h1>Guest player</h1>
          <p className="muted">Accounts, usernames and cross-device progress arrive in a later sprint.</p>
        </div>
        <Badge>Sign-in coming soon</Badge>
      </section>

      <section aria-labelledby="stats-title">
        <div className="section-head"><h2 id="stats-title">Your stats</h2><span className="muted">This device only</span></div>
        <div className="stats">
          <div className="stat"><span className="stat-num" data-testid="stat-games">{finished.length}</span><span className="stat-label">Games finished</span></div>
          <div className="stat"><span className="stat-num">{days}</span><span className="stat-label">Days played</span></div>
          <div className="stat"><span className="stat-num">{best}</span><span className="stat-label">Best Rare Crimes</span></div>
          <div className="stat stat-soon"><span className="stat-num">–</span><span className="stat-label">Streak (coming soon)</span></div>
        </div>
      </section>

      <section aria-labelledby="history-title">
        <div className="section-head"><h2 id="history-title">Recent games</h2></div>
        {finished.length === 0 ? (
          <p className="muted">Nothing yet. <Link to="/play/rare-crimes" className="link">Play today's Rare Crimes</Link>.</p>
        ) : (
          <ul className="history">
            {finished.slice(0, 10).map((a) => (
              <li key={`${a.gameId}-${a.dailyKey}`}>
                <span>{registry.get(a.gameId)?.title ?? a.gameId}</span>
                <span className="muted">{a.dailyKey}</span>
                <b>{a.score ?? 0} pts</b>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="prefs-title">
        <div className="section-head"><h2 id="prefs-title">Preferences</h2></div>
        <ul className="history">
          <li><span>Favourite league</span><Link to="/sports" className="link">{LEAGUE_META[league].name}</Link></li>
          <li><span>Notifications</span><span className="muted">Coming soon</span></li>
        </ul>
      </section>
    </div>
  );
}
