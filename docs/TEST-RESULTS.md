# Test results, 30 December 2026
- **Rules and bank:** 68 automated tests, all passing (`npm test`).
- **Simulation:** 24,000 runs across six profiles, plus strategy comparisons. See BALANCING.
- **Browser:** four full runs in Chromium at 390x760, 360x640 with largest text, 1180x820 and 1440x900. Two won, two lost. No page errors and no sideways scrolling. Save and resume mid-run matched exactly on all runs long enough to reach the check. Output: `playtest-latest.txt`.

- **Leaderboard:** three players finished the Daily Heist in Chromium against the real server code with a local SQL database (`node tools/boardtest.mjs`). Scores, taken nicknames, all four boards, link codes and the server-down case behaved. The live server answers and the public game connects to it. Posting a real score to it has not been tested.

- **0.6 look:** browser play-throughs at four sizes and a sweep of question screens at 360 px wide with the largest text. One tile was 2 px too wide and is fixed. Text contrast was calculated for the tinted colours of every room in both themes.

## Not tested
Real phones or tablets, Safari, screen readers, sound output, the final web fonts (blocked in the test environment, so a similar wide font stood in), and real players.
