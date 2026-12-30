import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { apply, replay } from '../src/replay.js';
import { dailyRun } from '../src/daily.js';
import { createBoard } from '../server/board.js';
const eq = assert.equal;
export const sqlShim = () => { const d = new DatabaseSync(':memory:'); return { exec(q, ...b) { const s = d.prepare(q); const rows = /^\s*(select|insert.*returning)/is.test(q) ? s.all(...b) : (s.run(...b), []); return { toArray: () => rows }; } }; };
/** play a day answering correctly except every `miss`th time */
const game = (day, miss) => { const s = dailyRun(day), moves = []; const go = m => { assert.ok(apply(s, m), JSON.stringify(m)); moves.push(m); };
  for (let i = 1; i < 900 && !['won', 'lost'].includes(s.phase); i++) {
    if (s.phase === 'doors') go(['d', i % 3]);
    else if (['question', 'risk'].includes(s.phase)) { if (s.powers.some(p => p.id === 'doubleagent') && s.phase === 'question' && !s.armed) go(['u', 'doubleagent']); go(['a', i % miss ? s.q.opts.findIndex(o => o.ok) : s.q.opts.findIndex((o, k) => !o.ok && !s.q.gone.includes(k))]); }
    else if (s.phase === 'checkpoint') go([i % 2 ? 's' : 'r']); else if (s.phase === 'power') { const ok = s.powers.length < 5; go(ok ? ['t', 0] : ['k']); } else go(['n']); }
  return { s, moves }; };
const T = Date.parse('2027-01-06T12:00:00Z');   // a Wednesday
const setup = (now = T) => { const clock = { now }; const b = createBoard(sqlShim(), () => clock.now); return { b, clock, call: (p, body) => b(p.split('?')[0], new URLSearchParams(p.split('?')[1]), body) }; };
const A = game('2027-01-06', 9), B = game('2027-01-06', 4);

test('replaying the moves gives the same score', () => { const r = replay('2027-01-06', A.moves); eq(r.banked, A.s.banked); eq(r.phase, A.s.phase); });
test('unfinished, altered or junk move lists are refused', () => {
  for (const m of [A.moves.slice(0, -1), [...A.moves, ['n']], [['a', 0]], [['d', 9]], [['x']], 'hi', null, Array(5000).fill(['n']), [['u', 'constructor']], [['d', '0']]]) assert.throws(() => replay('2027-01-06', m)); });
test('a first post claims the nickname, returns a key, the server score and the rank', async () => {
  const { call } = setup(); const r = await call('/api/score', { day: '2027-01-06', name: ' Bee ', moves: A.moves, pts: 9e9 });
  eq(r.status, 200); eq(r.body.name, 'Bee'); eq(r.body.pts, A.s.banked); eq(r.body.rank, 1); assert.ok(r.body.key.length >= 32); });
test('nobody else can post with a taken nickname, whatever the capitals', async () => {
  const { call } = setup(); await call('/api/score', { day: '2027-01-06', name: 'Bee', moves: A.moves });
  eq((await call('/api/score', { day: '2027-01-06', name: 'BEE', moves: B.moves })).status, 409);
  eq((await call('/api/score', { day: '2027-01-06', name: 'Bee', key: 'wrong', moves: B.moves })).status, 409); });
test('only the first score of the day counts', async () => {
  const { call } = setup(); const a = await call('/api/score', { day: '2027-01-06', name: 'Bee', moves: B.moves });
  const r = await call('/api/score', { day: '2027-01-06', name: 'Bee', key: a.body.key, moves: A.moves }); eq(r.body.already, true); eq(r.body.pts, B.s.banked); });
test('equal scores share a rank and the board is ordered', async () => {
  const { call } = setup(); for (const [n, g] of [['Ann', B], ['Bob', A], ['Cat', B]]) await call('/api/score', { day: '2027-01-06', name: n, moves: g.moves });
  const e = (await call('/api/board?day=2027-01-06')).body.entries; assert.ok(A.s.banked !== B.s.banked);
  const hi = A.s.banked > B.s.banked; eq(e.length, 3); assert.deepEqual(e.map(x => x.rank), hi ? [1, 2, 2] : [1, 1, 3]); assert.ok(!JSON.stringify(e).includes('key')); });
test('only today can be posted, with a short grace after midnight', async () => {
  const post = (now, day) => setup(Date.parse(now)).call('/api/score', { day, name: 'Bee', moves: game(day, 9).moves }).then(r => r.status);
  eq(await post('2027-01-07T01:00:00Z', '2027-01-06'), 200); eq(await post('2027-01-07T09:00:00Z', '2027-01-06'), 400); eq(await post('2027-01-05T12:00:00Z', '2027-01-06'), 400); });
test('weekly and monthly boards add days up; all-time lists single games', async () => {
  const x = setup(); let key; let sum = 0;
  for (const d of ['2027-01-04', '2027-01-05', '2027-01-06']) { x.clock.now = Date.parse(d + 'T12:00:00Z'); const g = game(d, 8); sum += g.s.banked; const r = await x.call('/api/score', { day: d, name: 'Bee', key, moves: g.moves }); key ??= r.body.key; }
  const w = (await x.call('/api/week')).body.entries[0]; eq(w.pts, sum); eq(w.played, 3); eq((await x.call('/api/month')).body.entries[0].pts, sum); eq((await x.call('/api/alltime')).body.entries.length, 3);
  x.clock.now = Date.parse('2027-01-11T12:00:00Z'); const n = (await x.call('/api/week')).body; eq(n.entries.length, 0); eq(n.lastWinner.name, 'Bee'); });
test('bad nicknames are refused', async () => { const { call } = setup();
  for (const n of ['', 'x', 'a'.repeat(17), '<b>hi</b>', 'sh1thead', 'F.U.C.K', '   ']) eq((await call('/api/score', { day: '2027-01-06', name: n, moves: A.moves })).status, 400, n); 
  eq((await call('/api/score', { day: '2027-01-06', name: 'Scunthorpe', moves: A.moves })).status, 200); });
test('a link code moves a nickname to another device once', async () => {
  const { call, clock } = setup(); const a = await call('/api/score', { day: '2027-01-06', name: 'Bee', moves: A.moves }); const c = await call('/api/transfer', { key: a.body.key });
  const l = await call('/api/link', { code: c.body.code.toLowerCase() }); eq(l.body.name, 'Bee'); eq((await call('/api/whoami', { key: l.body.key })).body.name, 'Bee'); eq((await call('/api/link', { code: c.body.code })).status, 400);
  const d = await call('/api/transfer', { key: a.body.key }); clock.now += 16 * 6e4; eq((await call('/api/link', { code: d.body.code })).status, 400); });
test('the owner can remove a nickname and its scores', async () => {
  const { call } = setup(); await call('/api/score', { day: '2027-01-06', name: 'Bee', moves: A.moves }); eq((await call('/api/admin/remove', { name: 'bee', admin: false })).status, 403); eq((await call('/api/admin/remove', { name: 'bee', admin: true })).status, 200); eq((await call('/api/board?day=2027-01-06')).body.entries.length, 0); });
