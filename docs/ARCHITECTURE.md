# Architecture

## Overview

```
apps/web  (React UI, routing, browser storage)
   │ imports
   ▼
packages/games/rare-crimes   (game content, rules, reducer: pure)
   │ uses
   ▼
rarity-engine   story-engine   validation   game-core
(scoring)       (templates)    (answers)    (catalog, registry, daily keys, attempts)
```

Packages are plain TypeScript consumed as source through path aliases (`tsconfig.json` `paths` and `vite.config.ts` `alias`, kept in sync). There is one `package.json`. See D-002 for why this isn't a multi-package workspace yet.

## Packages

| Package | Responsibility | Must not |
| --- | --- | --- |
| `game-core` | `GameDefinition` type, `GAME_CATALOG`, `createRegistry()`, Eastern daily keys (`getDailyKey`, `msUntilNextReset`, `getDropNumber`), `AttemptStore` interface and `LocalAttemptStore` | Know about any specific game's rules |
| `rarity-engine` | Tiers (10/30/60/100), `tierFromShare`, `scoreProvisional`, `scoreFromCounts` with a minimum sample size | Invent shares; award "one of a kind" without player data |
| `story-engine` | `fillStory()` with `{n}` and `{a:n}` slots, a/an and sentence capitalisation | Know about scoring |
| `validation` | `normalizeAnswer`, `canonicalize` (plurals), `checkAnswer`, starter blocklist | Claim to be production moderation |
| `games/rare-crimes` | Cases, schedule (`caseForDay`), ranks, pure reducer, share text | Touch React, DOM, storage or the clock |

## Web app (`apps/web`)
- **Routes:** `/` today, `/games` all games by section, `/sports` league picker, `/profile`, `/play/:gameId` (playable screen or coming-soon page), `*` not found.
- **Game screens** are registered in `src/games/index.ts` and lazy-loaded, so each game is its own bundle.
- **Layout:** sticky top bar with live countdown; bottom tab bar on mobile, top nav from 820px.
- **Styling:** CSS custom properties in `styles/tokens.css` (section colours, tier colours), plain CSS per area. Dark theme only for now.
- **State:** `lib/services.ts` creates the single registry and attempt store. Rare Crimes saves its full reducer state after every step, so a refresh resumes the same attempt and can't restart it.

## Daily model
- The daily key is the Eastern calendar date (`YYYY-MM-DD`, `America/Toronto`). Drop #1 is 2026-12-11.
- Rare Crimes rotates its cases by drop number, so everyone gets the same case each day.
- An attempt belongs to the day it started, even if midnight passes mid-game.

## Where the server fits (next sprints)
Local storage is not a security boundary. Production needs:
1. **Server-side attempts:** start/submit/score endpoints keyed by user and daily key (Supabase tables + edge functions). The pure reducer and engines run unchanged on the server.
2. **Real rarity:** answer counts per prompt per day; `scoreFromCounts` switches from provisional to player data above `MIN_SAMPLE_SIZE`.
3. **Category validation:** a server-side checker (AI-assisted) for "does this answer fit the prompt?".
4. **Moderation** before anything is shown to other players.
