# Architecture
| File | Job |
|---|---|
| src/config.js | Balancing numbers and power definitions |
| src/questions.js | Question bank and parser |
| src/engine.js | All rules. No screen, clock or outside randomness. A run is one JSON object |
| src/art.js | All artwork as SVG |
| src/ui.js, style.css | Screens, sound, input, saving |

**Why the engine is separate:** the same file runs in the browser, tests and simulator, and can run in a Cloudflare Worker to re-check ranked scores. The same seed, question history and choices always give the same run, which Daily Heist needs. For ranked play the server must hold the answers: today they ship with the page.

## Deviations from the spec
- Plain modern JavaScript with a small build script, not Vite: package installs were unavailable. The modules are standard, so Vite can be added without changing them.
- localStorage, not IndexedDB: 300 questions fit in the page. Move when the bank is remote.
- Fonts load from Google Fonts, with fallbacks offline.

## Expected running cost
The prototype has none: it is one static page. Supabase, Cloudflare and AI generation costs have not been priced. Do that at the start of Phase 3 from current price lists.
