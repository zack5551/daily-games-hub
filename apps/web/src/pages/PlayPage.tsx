import { Suspense } from "react";
import { useParams } from "react-router-dom";
import { registry } from "../lib/services";
import { GAME_SCREENS } from "../games";
import { ComingSoon } from "./ComingSoon";
import { NotFoundPage } from "./NotFoundPage";

export function PlayPage() {
  const { gameId = "" } = useParams();
  const game = registry.get(gameId);
  if (!game) return <NotFoundPage />;
  const Screen = game.status === "playable" ? GAME_SCREENS[game.id] : undefined;
  if (!Screen) return <ComingSoon game={game} />;
  return (
    <Suspense fallback={<div className="page"><p className="muted">Loading {game.title}…</p></div>}>
      <Screen game={game} />
    </Suspense>
  );
}
