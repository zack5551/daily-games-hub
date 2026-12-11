import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { GamesPage } from "./pages/GamesPage";
import { SportsPage } from "./pages/SportsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { PlayPage } from "./pages/PlayPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="games" element={<GamesPage />} />
        <Route path="sports" element={<SportsPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="play/:gameId" element={<PlayPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
