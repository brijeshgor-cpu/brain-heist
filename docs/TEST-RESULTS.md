# Test results, 30 December 2026
- **Rules and bank:** 68 automated tests, all passing (`npm test`).
- **Simulation:** 24,000 runs across six profiles, plus strategy comparisons. See BALANCING.
- **Browser:** four full runs in Chromium at 390x760, 360x640 with largest text, 1180x820 and 1440x900. Two won, two lost. No page errors and no sideways scrolling. Save and resume mid-run matched exactly on all runs long enough to reach the check. Output: `playtest-latest.txt`.

- **Leaderboard:** three players finished the Daily Heist in Chromium against the real server code with a local SQL database (`node tools/boardtest.mjs`). Scores, taken nicknames, all four boards, link codes and the server-down case behaved. Not yet tested on Cloudflare itself.

## Not tested
Real phones or tablets, Safari, screen readers, sound output, the final web fonts (blocked in the test environment, so a similar wide font stood in), and real players.
