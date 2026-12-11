# Test plan

## Layers
| Layer | Tool | Where | Run |
| --- | --- | --- | --- |
| Engine and game logic | Vitest | `packages/**/*.test.ts` | `npm test` |
| App and components | Vitest + Testing Library (jsdom) | `apps/web/src/**/*.test.tsx` | `npm test` |
| End-to-end, mobile + desktop | Playwright | `tests/e2e/` | `npm run test:e2e` |

## Covered in Sprint 1
- Daily keys: Eastern vs UTC, summer time, 23-hour and 25-hour DST days, drop numbering, countdown format.
- Registry: real catalog loads, duplicate/invalid ids rejected, sports games need leagues, catalog and screens stay in sync.
- Attempt store: one per game per day, listing, corrupt or missing storage.
- Validation: normalisation, plurals, rejects, blocklist without false positives (peacock, essex).
- Rarity: tier thresholds, provisional scoring never gives "one of a kind", real-count scoring with minimum sample.
- Story engine: slots, a/an, capitalisation, missing answers.
- Rare Crimes: case content well-formed and pre-normalised, daily rotation, full playthrough, late answers count as timeouts, share text.
- App: routes, no fabricated stats on home, league preference saved, full Rare Crimes playthrough and same-day lock.
- E2E (Pixel 7 and desktop Chrome): home, full case with reload lock, 20-second timeout, sports and coming-soon routes. Screenshots saved to `test-results/`.

## Before every PR
`npm run check` and `npm run test:e2e` pass; UI changes include mobile screenshots.

## Next
Accessibility checks (axe), visual regression snapshots, server API tests once the backend lands.
