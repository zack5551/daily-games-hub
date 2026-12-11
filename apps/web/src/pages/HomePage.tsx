import { Link } from "react-router-dom";
import { getDropNumber } from "@dailydrop/game-core";
import { registry } from "../lib/services";
import { formatDropDate, useDaily } from "../lib/time";
import { GameCard } from "../components/GameCard";
import { todayStatus } from "../components/todayStatus";
import { DailyCountdown } from "../components/DailyCountdown";
import { ArrowIcon } from "../components/Icons";

export function HomePage() {
  const { dailyKey } = useDaily();
  const flagships = registry.flagships();
  const upcoming = registry.all().filter((g) => !g.flagship);
  const statuses = flagships.map((g) => todayStatus(g, dailyKey));
  const playableCount = statuses.filter((s) => s.state !== "coming-soon").length;
  const playedCount = statuses.filter((s) => s.state === "played").length;
  const rc = todayStatus(registry.get("rare-crimes")!, dailyKey);

  return (
    <div className="page">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-meta">
          <span className="hero-drop">Drop #{getDropNumber(dailyKey)}</span>
          <span className="hero-date">{formatDropDate(dailyKey)}</span>
        </div>
        <h1 id="hero-title">Today's games.<br />One shot each.</h1>
        <p className="hero-sub">Quick games, new every day. Your first try is the one that counts. Everything resets at midnight Eastern.</p>
        <div className="hero-progress" aria-label={`${playedCount} of ${playableCount} available games played today`}>
          {flagships.map((g, i) => (
            <span key={g.id} className={`pip pip-${statuses[i]!.state}`} title={`${g.title}: ${statuses[i]!.state.replace("-", " ")}`} />
          ))}
          <span className="hero-progress-text">{playedCount}/{playableCount} played today</span>
        </div>
        <div className="hero-actions">
          <Link to="/play/rare-crimes" className="btn btn-brand">
            {rc.state === "played" ? "See today's case" : rc.state === "in-progress" ? "Resume Rare Crimes" : "Play Rare Crimes"} <ArrowIcon size={18} />
          </Link>
          <DailyCountdown />
        </div>
      </section>

      <section aria-labelledby="lineup-title">
        <div className="section-head">
          <h2 id="lineup-title">Today's lineup</h2>
          <Link to="/games" className="link">All games</Link>
        </div>
        <div className="grid grid-flagship">
          {flagships.map((g, i) => <GameCard key={g.id} game={g} status={statuses[i]!} />)}
        </div>
      </section>

      <section aria-labelledby="next-title">
        <div className="section-head">
          <h2 id="next-title">Coming next</h2>
        </div>
        <div className="rail">
          {upcoming.map((g) => <GameCard key={g.id} game={g} status={{ state: "coming-soon" }} size="sm" />)}
        </div>
      </section>

      <p className="note">
        Early build. Scores are provisional until enough people have played, and there are no leaderboards yet. Progress is saved on this device only.
      </p>
    </div>
  );
}
