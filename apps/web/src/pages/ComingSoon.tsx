import { Link } from "react-router-dom";
import type { GameDefinition } from "@dailydrop/game-core";
import { SECTION_META } from "../lib/sections";
import { useLeague } from "../lib/league";
import { GameArt } from "../components/GameArt";
import { LeaguePicker } from "../components/LeaguePicker";
import { Badge } from "../components/Badge";

export function ComingSoon({ game }: { game: GameDefinition }) {
  const meta = SECTION_META[game.section];
  const [league, setLeague] = useLeague();
  return (
    <div className="page page-narrow">
      <div className="soon-card" style={{ "--accent": meta.color } as React.CSSProperties}>
        <div className="soon-art"><GameArt gameId={game.id} /></div>
        <div className="soon-body">
          <Badge>{meta.label} · Coming soon</Badge>
          <h1>{game.title}</h1>
          <p className="lead">{game.tagline}</p>
          <p className="muted">{game.description}</p>
          {game.leagues && (
            <>
              <h2 className="sub">Editions</h2>
              <LeaguePicker value={league} onChange={setLeague} />
            </>
          )}
          <Link to="/" className="btn btn-ghost">Back to today's games</Link>
        </div>
      </div>
    </div>
  );
}
