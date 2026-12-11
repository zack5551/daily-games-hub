# Decision log

Newest last. Don't edit past entries: add a new one that supersedes them.

**D-001 (2026-12-11) React + TypeScript + Vite, web first.** Fast dev loop, static hosting, easy to wrap as a mobile app later.

**D-002 (2026-12-11) Packages as source via path aliases, one package.json.** Keeps tooling simple for Sprint 1 while enforcing module boundaries. Revisit (npm/pnpm workspaces) when a package needs its own dependencies or a server build.

**D-003 (2026-12-11) Daily key = Eastern calendar date.** `America/Toronto`, computed with `Intl`, DST-safe (tested for 23- and 25-hour days).

**D-004 (2026-12-11) One ranked attempt per game per day; local enforcement only in Sprint 1.** The attempt is consumed when the case is opened and persisted after every step. Clearing browser storage allows a replay, so production must enforce attempts server-side.

**D-005 (2026-12-11) Provisional rarity scoring.** Before real data, answers score against a hand-written baseline per prompt (common 10, uncommon 30, listed rare 60). Unlisted valid answers score 60 and are flagged unverified. "One of a kind" (100) is only awarded from real player data. The UI labels all of this "Provisional". Consequence: the best provisional score is 420/700, so the top two ranks are unreachable until real data exists.

**D-006 (2026-12-11) No category validation locally.** Basic checks only (length, letters, blocklist). "Does this fit the prompt" needs the server validator.

**D-007 (2026-12-11) Starter blocklist, not moderation.** Enough to keep slurs out of private results. Public content (community stories, voting) needs a moderation service first.

**D-008 (2026-12-11) No payments, accounts or analytics in Sprint 1.** Per the confirmed direction: no monetization until retention is shown.

## Open decisions
- **Hub name and brand** (DailyDrop is a working name).
- **Benchwarmer data source** for NHL, NBA, NFL and MLB: licence, cost and commercial-use terms. Blocks Benchwarmer.
- **Backend:** Supabase is the working assumption; confirm before Sprint 2.
- **Accounts:** guest play with optional sign-in, or sign-in required for ranked play? Affects anti-cheat.
- **Provisional ceiling:** accept the 420 cap until real data, or let curated "deep cut" answers score 100?
