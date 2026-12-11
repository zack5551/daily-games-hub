import { Link } from "react-router-dom";
import type { GameDefinition } from "@dailydrop/game-core";
import { SECTION_META } from "../lib/sections";
import { GameArt } from "./GameArt";
import { Badge } from "./Badge";
import { ArrowIcon, CheckIcon } from "./Icons";

export interface TodayStatus {
  state: "ready" | "in-progress" | "played" | "coming-soon";
  score?: number;
}

export function GameCard({ game, status, size = "lg" }: { game: GameDefinition; status: TodayStatus; size?: "lg" | "sm" }) {
  const section = SECTION_META[game.section];
  const label =
    status.state === "played" ? `Played · ${status.score ?? 0} pts`
    : status.state === "in-progress" ? "Resume"
    : status.state === "ready" ? "Play"
    : "Coming soon";

  return (
    <Link
      to={`/play/${game.id}`}
      className={`game-card game-card-${size} ${status.state === "coming-soon" ? "is-soon" : ""}`}
      style={{ "--accent": section.color } as React.CSSProperties}
      data-testid={`game-card-${game.id}`}
    >
      <div className="game-card-art">
        <GameArt gameId={game.id} />
        <span className="game-card-section">{section.label}</span>
      </div>
      <div className="game-card-body">
        <div className="game-card-top">
          <h3>{game.title}</h3>
          <span className="game-card-duration">{game.duration}</span>
        </div>
        <p>{game.tagline}</p>
        <div className="game-card-foot">
          {status.state === "played" ? (
            <Badge tone="done"><CheckIcon size={14} /> {label}</Badge>
          ) : status.state === "coming-soon" ? (
            <Badge>{label}</Badge>
          ) : (
            <span className="game-card-cta">{label} <ArrowIcon size={16} /></span>
          )}
        </div>
      </div>
    </Link>
  );
}
