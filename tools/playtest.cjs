// Plays the built page in a real browser and checks for errors and sideways overflow.
const http = require('http'), fs = require('fs');
const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html'); r.end(fs.readFileSync('dist/index.html')); }).listen(4173);
const { chromium } = require(process.env.PW || 'playwright');
(async () => {
  const b = await chromium.launch(); const errs = [], shots = process.argv[2]; let over = 0;
  const go = async (w, h, look, text, name, full) => {
    const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => m.type() === 'error' && !/ERR_|Failed to load/.test(m.text()) && errs.push(m.text()));
    await p.addInitScript(([l, t]) => { if (!localStorage['brain-heist-v1']) localStorage['brain-heist-v1'] = JSON.stringify({ me: {}, set: { look: l, text: t } }); }, [look, text]);
    await p.goto('http://localhost:4173/'); await p.waitForTimeout(500);
    const seen = {}; const shot = async k => { const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (o > 0) { over++; console.log('OVERFLOW', name, k, o); }
      if (shots && !seen[k]) { seen[k] = 1; await p.waitForTimeout(['banked', 'won'].includes(k) ? 1900 : 750); await p.screenshot({ path: `${shots}/${name}-${k}.png` }); } };
    const st = () => p.evaluate(() => JSON.parse(localStorage['brain-heist-v1']).run);
    await shot('home'); await p.click('[data-a=how]'); await shot('how'); await p.click('[data-a=back]'); await p.click('[data-a=settings]'); await shot('settings'); await p.click('[data-a=back]');
    await p.click('[data-a=start]'); await shot('brief'); await p.click('[data-a=go]'); await p.click('.help'); await p.click('[data-a=back]'); let steps = 0, reloaded = false, r;
    for (; steps < 600; steps++) {
      r = await st(); if (r.phase === 'won' || r.phase === 'lost') break;
      const k = r.phase === 'question' ? 'q-' + r.q.fmt : r.phase === 'result' ? (r.result.ok ? 'right' : 'wrong') : r.phase === 'doors' && r.powers.length > 2 ? 'doorskit' : r.phase; await shot(k);
      if (steps === 25 && !reloaded) { reloaded = true; await p.reload(); await p.click('[data-a=resume]', { timeout: 4000 }).catch(async e => { errs.push('no resume: ' + await p.evaluate(() => document.body.innerText.slice(0, 90)) + ' phase ' + r.phase + ' lives ' + r.lives + ' now ' + await p.evaluate(() => (localStorage['brain-heist-v1'] || 'EMPTY').slice(0, 200)) + ' was ' + JSON.stringify(r).slice(0, 200)); throw new Error(errs.join()); }); const a = await st(); if (JSON.stringify(a) !== JSON.stringify(r)) errs.push('resume changed the run'); }
      if (r.phase === 'doors') { await p.click('.door >> nth=' + steps % 3); await p.waitForTimeout(330); }
      else if (r.phase === 'question' || r.phase === 'risk') { const u = await p.$('.use[data-a=use]:not([disabled])'); if (u && steps % 2) { await u.click(); r = await st(); }
        const right = r.q.opts.findIndex(o => o.ok), miss = r.q.opts.findIndex((o, i) => !o.ok && !r.q.gone.includes(i)); await p.click(`.ans[data-v="${(full ? steps % 23 === 5 : steps % 6 === 5) ? miss : right}"]`); }
      else if (r.phase === 'checkpoint') await p.click(r.answered % 4 < 2 ? '.sec' : '.rsk');
      else if (r.phase === 'power') { await p.click('.card >> nth=0'); if (await p.$('[data-a=drop]')) { await shot('drop'); await p.click('[data-a=drop]'); } }
      else await p.click('[data-a=next]');
    }
    await shot(r.phase); console.log(name, r.phase, 'room', r.stage + 1, 'steps', steps, 'banked', r.banked, 'powers', r.taken.length); await p.close(); };
  await go(390, 760, 'dark', 'normal', 'phone', true); await go(360, 640, 'light', 'huge', 'small', false); await go(1180, 820, 'dark', 'normal', 'ipad', true); await go(1440, 900, 'light', 'normal', 'desk', false);
  console.log('page errors', errs.length, errs.slice(0, 5), 'overflows', over); await b.close(); process.exit(errs.length || over ? 1 : 0);
})();
