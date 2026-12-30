# Architecture
| File | Job |
|---|---|
| src/config.js | Balancing numbers and power definitions |
| src/questions.js | Question bank and parser |
| src/engine.js | All rules. No screen, clock or outside randomness. A run is one JSON object |
| src/art.js | All artwork as SVG |
| src/ui.js, style.css | Screens, sound, input, saving |

**Why the engine is separate:** the same file runs in the browser, tests and simulator, and can run in a Cloudflare Worker to re-check ranked scores. The same seed, question history and choices always give the same run, which Daily Heist needs. For ranked play the server must hold the answers: today they ship with the page.

| src/daily.js, src/replay.js | The shared daily run, and playing back a list of moves |
| server/ | Leaderboard: board.js has the rules and SQL, worker.js is the Cloudflare part |

## Icon
The icon is drawn by `icon()` in `src/art.js`. `npm run build` writes `icons/icon.svg`; `sh tools/icons.sh` makes the PNG sizes, including 1024 for the App Store.

## Leaderboard
- The game sends its list of moves, never a score. The server replays them with the same engine and works out the score.
- One Durable Object with SQL storage holds the whole board, so nickname claims cannot clash. It stores nicknames, scores, times and hashed device keys. No email, no IP address.
- The game hides the board if the server does not answer.
- Server and game must run the same version of the rules. Deploy both from the same commit.
- **Known limit:** answers ship with the page, so a determined player can look them up. Fixing that means sending questions one at a time from the server.
- **Deploy:** from `server/`, run `npx wrangler deploy`, or connect the repository in Cloudflare with root directory `server`. Address expected by the game: `brain-heist-board.fc27-fpl.workers.dev` (set in `src/ui.js`).
- **Remove a player:** set a secret with `npx wrangler secret put ADMIN_KEY`, then POST `{"name":"..."}` to `/api/admin/remove` with that key in the `x-admin-key` header.

## Deviations from the spec
- Plain modern JavaScript with a small build script, not Vite: package installs were unavailable. The modules are standard, so Vite can be added without changing them.
- localStorage, not IndexedDB: 300 questions fit in the page. Move when the bank is remote.
- Fonts load from Google Fonts, with fallbacks offline.

## Expected running cost
The prototype has none: it is one static page. Supabase, Cloudflare and AI generation costs have not been priced. Do that at the start of Phase 3 from current price lists.
