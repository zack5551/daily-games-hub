# Data sources

| Data | Source today | Status | Production plan |
| --- | --- | --- | --- |
| Rare Crimes prompts and stories | Written by the team, in `packages/games/rare-crimes/src/cases.ts` | Real content | Move to a content pipeline with daily scheduling |
| Rare Crimes baseline answers | **Hand-written provisional lists** per prompt | Provisional, labelled in UI | Replaced by real answer counts per prompt per day |
| Rarity percentages | None shown | Not available yet | From real answers once a prompt has `MIN_SAMPLE_SIZE` (200) responses |
| Player counts, leaderboards | None shown | Not available yet | Server-side, from real plays only |
| Sports data (Benchwarmer, Journeyman) | None | **Blocked: needs a licensed source** | Decide provider; never scrape sites whose terms forbid it |
| Blocklist | Starter list in `packages/validation` | Partial | Moderation service for public content |

Rule: if a number on screen isn't from real data, it must not be shown, or it must be clearly labelled.
