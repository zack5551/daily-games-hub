import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Logo } from "./Logo";
import { DailyCountdown } from "./DailyCountdown";
import { GridIcon, HomeIcon, TrophyIcon, UserIcon } from "./Icons";

const NAV = [
  { to: "/", label: "Today", icon: HomeIcon, end: true },
  { to: "/games", label: "Games", icon: GridIcon, end: false },
  { to: "/sports", label: "Sports", icon: TrophyIcon, end: false },
  { to: "/profile", label: "Profile", icon: UserIcon, end: false },
];

export function Layout() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  const inGame = pathname.startsWith("/play/");

  return (
    <div className={inGame ? "shell shell-game" : "shell"}>
      <a className="skip" href="#main">Skip to content</a>
      <header className="topbar">
        <div className="topbar-inner">
          <NavLink to="/" aria-label="DailyDrop home"><Logo /></NavLink>
          <nav className="topnav" aria-label="Main">
            {NAV.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className="topnav-link">{label}</NavLink>
            ))}
          </nav>
          <DailyCountdown compact />
        </div>
      </header>
      <main id="main" className="main">
        <Outlet />
      </main>
      <nav className="tabbar" aria-label="Main">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className="tab">
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
