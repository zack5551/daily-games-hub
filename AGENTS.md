# AGENTS.md: instructions for AI coding agents

This repo is worked on by Claude Code and ChatGPT/Codex. Both read this file. `CLAUDE.md` only imports it.

## Before you change anything
1. Read `docs/PRODUCT.md`, `docs/ARCHITECTURE.md` and `docs/DECISIONS.md`.
2. Check `docs/DECISIONS.md` before reversing an earlier choice. If you change one, add a new decision entry instead of editing history.

## Commands
- Install: `npm install`
- Dev server: `npm run dev`
- Full check (required before any PR): `npm run check`
- Browser tests: `npm run test:e2e` (set `PW_CHROMIUM_PATH` if browsers can't download)

## Hard rules
- **Never fabricate data.** No made-up player counts, rarity percentages, leaderboards, reviews or sports facts. Anything not from real player data must be labelled (e.g. the `ProvisionalBadge`).
- **One ranked attempt per game per Eastern day.** Use `getDailyKey()` from `@dailydrop/game-core`. Never use the user's local date or UTC for daily logic.
- **Game logic stays pure.** Engines and game packages (`packages/**`) have no React, no DOM, no `Date.now()` inside reducers (pass `now` in actions), no storage. UI lives in `apps/web`.
- **Every game is registered twice, deliberately:** metadata in `packages/game-core/src/catalog.ts`, screen in `apps/web/src/games/index.ts`. A test fails if they drift.
- **Stable ids.** Game ids, storage keys (`dailydrop:v1:*`) and daily keys are permanent. Changing them breaks saved progress.
- **No payments, accounts or analytics** until a decision in `docs/DECISIONS.md` says so.
- **Moderation:** anything shown to other players must pass moderation. The blocklist in `packages/validation` is a starter, not production moderation.
- Mobile first: check every UI change at a 390px-wide viewport.

## Adding a game
1. Add metadata to `GAME_CATALOG` (status `coming-soon`).
2. Put pure logic in `packages/games/<id>/` and reuse engines (`rarity-engine`, `story-engine`) before writing new ones.
3. Add the screen in `apps/web/src/games/<id>/` and register it in `GAME_SCREENS`.
4. Flip status to `playable`, add unit tests for the logic and an e2e test for the flow.

## Pull requests
- Small, focused PRs. Describe what changed, why, and how you tested it.
- `npm run check` and `npm run test:e2e` must pass. Include screenshots for UI changes.
- Update the relevant doc in `docs/` in the same PR.
