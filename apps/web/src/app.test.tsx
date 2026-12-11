import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { App } from "./App";
import { GAME_SCREENS } from "./games";
import { registry } from "./lib/services";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

beforeEach(() => window.localStorage.clear());

describe("game registry wiring", () => {
  it("every playable game has a screen, and every screen is a playable game", () => {
    const playable = registry.playable().map((g) => g.id).sort();
    expect(Object.keys(GAME_SCREENS).sort()).toEqual(playable);
  });
});

describe("app routes", () => {
  it("home shows the four flagship games and a countdown", () => {
    renderAt("/");
    for (const id of ["rare-crimes", "fake-newsroom", "benchwarmer", "hooked"]) {
      expect(screen.getByTestId(`game-card-${id}`)).toBeInTheDocument();
    }
    expect(screen.getAllByTestId("countdown")[0]?.textContent).toMatch(/^\d{2}:\d{2}:\d{2}$/);
  });

  it("does not show invented player counts or leaderboards", () => {
    renderAt("/");
    expect(document.body.textContent).not.toMatch(/players (today|online)|leaderboard rank|#\d+ globally/i);
  });

  it("coming-soon games show a coming-soon page, with leagues for sports", () => {
    renderAt("/play/benchwarmer");
    expect(screen.getByRole("heading", { name: "Benchwarmer" })).toBeInTheDocument();
    expect(screen.getByRole("radiogroup", { name: /league/i })).toBeInTheDocument();
  });

  it("the sports page remembers the chosen league", async () => {
    renderAt("/sports");
    await userEvent.click(screen.getByRole("radio", { name: /NBA/ }));
    expect(window.localStorage.getItem("dailydrop:v1:league")).toBe("nba");
    expect(screen.getByRole("heading", { name: "NBA games" })).toBeInTheDocument();
  });

  it("unknown routes show not found", () => {
    renderAt("/play/does-not-exist");
    expect(screen.getByRole("heading", { name: "Nothing here" })).toBeInTheDocument();
  });
});

describe("Rare Crimes", () => {
  it("plays a full case, saves the attempt and locks it for the day", async () => {
    const user = userEvent.setup();
    const { unmount } = renderAt("/play/rare-crimes");
    await user.click(await screen.findByTestId("rc-start"));
    for (let i = 0; i < 7; i++) {
      await user.type(screen.getByTestId("rc-input"), i === 3 ? "nazi" : "zamboni");
      await user.click(screen.getByTestId("rc-submit"));
      expect(screen.getByTestId("rc-tier")).toBeInTheDocument();
      await user.click(screen.getByTestId("rc-next"));
    }
    expect(screen.getByTestId("rc-story")).toBeInTheDocument();
    expect(screen.getByTestId("rc-share").textContent).toContain("(provisional)");
    const total = Number(screen.getByTestId("rc-total").textContent);
    expect(total).toBeGreaterThan(0);
    unmount();

    // Coming back the same day shows the finished case, not a new attempt.
    renderAt("/play/rare-crimes");
    expect(await screen.findByTestId("rc-story")).toBeInTheDocument();
    expect(screen.queryByTestId("rc-start")).not.toBeInTheDocument();
  });

  it("shows blocked answers as not counted", async () => {
    const user = userEvent.setup();
    renderAt("/play/rare-crimes");
    await user.click(await screen.findByTestId("rc-start"));
    await user.type(screen.getByTestId("rc-input"), "hitler");
    await user.click(screen.getByTestId("rc-submit"));
    expect(screen.getByTestId("rc-tier").textContent).toBe("That answer isn't allowed");
    expect(within(screen.getByTestId("rare-crimes")).getByTestId("rc-points").textContent).toBe("+0");
  });
});
