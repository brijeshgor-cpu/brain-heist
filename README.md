# Brain Heist
**Play:** https://brijeshgor-cpu.github.io/brain-heist/ (once GitHub Pages is switched on)

A roguelike general knowledge quiz. Phase 1 prototype: one mode, The Heist, playable start to finish.

    npm test                    # rules and question-bank tests (Node 22, no installs needed)
    npm run build               # writes dist/index.html and a copy at index.html for GitHub Pages
    npm run simulate            # 4,000 runs for each of six player profiles
    node tools/playtest.cjs     # full runs in Chromium at four screen sizes (needs playwright)

Edit `src/questions.js` for questions and `src/config.js` for every balancing number.
Docs: GAME-DESIGN, ARCHITECTURE, BALANCING, QUESTION-SOURCES, ROADMAP, TEST-RESULTS and CHANGELOG, all in `docs/`.
