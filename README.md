# DailyDrop (working name)

A web-first, mobile-first daily mini-games platform. Every game gives each player **one free ranked attempt per day**, and everything resets at **midnight Eastern Time**.

Sprint 1 ships the platform shell, the shared game engines, the game registry and one playable game: **Rare Crimes**.

## Quick start

Requires Node 20 or newer.

```bash
npm install
npm run dev          # http://localhost:5173
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build on http://localhost:4173 |
| `npm run typecheck` | TypeScript only |
| `npm test` | Unit and component tests (Vitest) |
| `npm run test:e2e` | Browser tests on mobile and desktop (Playwright) |
| `npm run check` | Type-check, unit tests and build: run before every PR |

First time running browser tests: `npx playwright install chromium`. If browsers can't be downloaded, point Playwright at an installed Chromium with `PW_CHROMIUM_PATH=/path/to/chrome npm run test:e2e`.

## Repository layout

```
apps/web/                 React + Vite website (routes, pages, components, game screens)
packages/game-core/       Game catalog, registry, Eastern-time daily keys, ranked attempt store
packages/rarity-engine/   Rarity tiers and scoring (provisional and real player data)
packages/story-engine/    Fills story templates with answers ("Mad Libs" engine)
packages/validation/      Answer normalisation, basic checks, starter blocklist
packages/games/rare-crimes/  Rare Crimes content, rules and game flow (pure logic, no UI)
tests/e2e/                Playwright browser tests
docs/                     Product, architecture, decisions, data sources, test plan
```

Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before changing structure, and [AGENTS.md](AGENTS.md) before contributing as an AI agent.

## Honesty rules for data

No invented player counts, rarity percentages or leaderboards. Until real answers exist, Rare Crimes scores against a **hand-written provisional list** and the UI labels every such score "Provisional". See [docs/DATA_SOURCES.md](docs/DATA_SOURCES.md).
