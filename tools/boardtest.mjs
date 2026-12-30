// Runs the real Worker code locally with a real SQL database, and plays the page against it with three players.
import http from 'node:http'; import { readFileSync } from 'node:fs'; import { DatabaseSync } from 'node:sqlite'; import { createRequire } from 'node:module';
import worker, { Board } from '../server/worker.js';
const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright');
const d = new DatabaseSync(':memory:'), sql = { exec(q, ...b) { const s = d.prepare(q), rows = /^\s*select/i.test(q) ? s.all(...b) : (s.run(...b), []); return { toArray: () => rows }; } };
const env = { ADMIN_KEY: 'test-only' }; const obj = new Board({ storage: { sql } }, env); env.BOARD = { idFromName: x => x, get: () => obj };
const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html'); r.end(readFileSync('index.html')); }).listen(4190);
const b = await chromium.launch(), errs = [], shots = process.argv[2]; let up = true;
const player = async (name, miss) => { const c = await b.newContext({ viewport: { width: 390, height: 760 } }), p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
  await c.route('https://brain-heist-board.fc27-fpl.workers.dev/**', async t => { if (!up) return t.abort(); const q = t.request(), res = await worker.fetch(new Request(q.url(), { method: q.method(), headers: { ...q.headers(), origin: 'http://localhost:4190' }, body: q.postData() ?? undefined }), env); await t.fulfill({ status: res.status, headers: Object.fromEntries(res.headers), body: await res.text() }); });
  await p.goto('http://localhost:4190/'); await p.waitForTimeout(300); await p.click('[data-a=daily]'); await p.click('[data-a=playday]'); await p.click('[data-a=go]').catch(() => {}); let r;
  for (let i = 1; i < 500; i++) { r = await p.evaluate(() => JSON.parse(localStorage['brain-heist-v1']).run); if (['won', 'lost'].includes(r.phase)) break;
    if (r.phase === 'doors') { await p.click('.door >> nth=' + i % 3); await p.waitForTimeout(320); } else if (['question', 'risk'].includes(r.phase)) { const u = await p.$('.use[data-a=use]:not([disabled])'); if (u && i % 2) { await u.click(); r = await p.evaluate(() => JSON.parse(localStorage['brain-heist-v1']).run); } await p.click(`.ans[data-v="${i % miss ? r.q.opts.findIndex(o => o.ok) : r.q.opts.findIndex((o, k) => !o.ok && !r.q.gone.includes(k))}"]`); }
    else if (r.phase === 'checkpoint') await p.click(i % 2 ? '.sec' : '.rsk'); else if (r.phase === 'power') { await p.click('.card'); if (await p.$('[data-a=drop]')) await p.click('[data-a=drop]'); } else await p.click('[data-a=next]'); }
  await p.fill('#nick', name); if (shots) await p.screenshot({ path: `${shots}/L-${name}-form.png`, fullPage: true }); await p.click('#postf .btn'); await p.waitForTimeout(500); return { p, score: r.banked }; };
const a = await player('Ann', 7), z = await player('Zed', 4), t = await player('ann', 5);
console.log('taken name message:', (await t.p.locator('.post').innerText()).includes('taken')); await t.p.fill('#nick', 'Bo O'); await t.p.click('#postf .btn'); await t.p.waitForTimeout(500);
await t.p.click('[data-a=board]'); await t.p.waitForTimeout(500); const rows = await t.p.locator('.rank li').allInnerTexts(); console.log(rows.map(x => x.replace(/\s+/g, ' ')));
const want = [a, z, t].map(x => x.score.toLocaleString('en-GB')); const okScores = want.every(w => rows.some(x => x.endsWith(w))); console.log('server scores match the game:', okScores, want);
if (shots) await t.p.screenshot({ path: `${shots}/L-board.png` }); for (const k of ['week', 'month', 'alltime']) { await t.p.click(`[data-v=${k}]`); await t.p.waitForTimeout(250); console.log(k, await t.p.locator('.rank li').count()); }
await a.p.click('[data-a=board]'); await a.p.waitForTimeout(300); await a.p.click('summary'); await a.p.click('[data-a=getcode]'); await a.p.waitForTimeout(300); const code = await a.p.locator('details .big').innerText();
await z.p.click('[data-a=board]'); await z.p.waitForTimeout(300); await z.p.click('summary'); await z.p.fill('#linkc', code); await z.p.click('#linkf .btn'); await z.p.waitForTimeout(400); console.log('linked:', await z.p.locator('#toast').innerText());
up = false; const o = await (await b.newContext()).newPage(); await o.route('https://brain-heist-board.fc27-fpl.workers.dev/**', x => x.abort()); await o.goto('http://localhost:4190/'); await o.click('[data-a=daily]'); console.log('server down, page still works:', await o.locator('[data-a=playday]').count() === 1, '| board hidden:', await o.locator('[data-a=board]').count() === 0);
console.log('page errors', errs.length, errs.slice(0, 3)); await b.close(); srv.close(); process.exit(errs.length || !okScores ? 1 : 0);
