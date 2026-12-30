import test from 'node:test';
import assert from 'node:assert/strict';
import { newRun, pickDoor, answer, next, secure, risk, takePower, skipPower, usePower, streakMult, scoreQuestion, riskStakes } from '../src/engine.js';
import { CONFIG } from '../src/config.js';
import { BANK } from '../src/questions.js';

const eq = assert.equal;
const right = s => s.q.opts.findIndex(o => o.ok);
const wrong = s => s.q.opts.findIndex((o, i) => !o.ok && !s.q.gone.includes(i));
const run = (seed = 7) => newRun(seed, {});
const give = (s, id, x = {}) => { s.powers.push({ id, uses: 1, ...x }); return s; };
const at = (s, x) => Object.assign(s, x);
const play = (s, ok) => { pickDoor(s, 0); answer(s, ok ? right(s) : wrong(s)); return s; };
/** clear whatever interlude is showing until the next set of doors */
const toDoors = s => { for (let i = 0; i < 9 && !['doors', 'lost', 'won'].includes(s.phase); i++) {
  if (s.phase === 'checkpoint') secure(s); else if (s.phase === 'power') skipPower(s); else next(s); } return s; };

test('a run starts with three lives, no points, ×1 and no powers', () => {
  const s = run();
  assert.deepEqual([s.lives, s.banked, s.unsecured, s.streak, s.powers.length, s.stage, s.phase], [3, 0, 0, 0, 0, 0, 'doors']);
});
test('three doors are offered, each a different category', () => {
  for (let i = 1; i < 60; i++) eq(new Set(run(i).doors.map(d => d.cat)).size, 3);
});
test('the same seed and choices give the same run', () => {
  const go = () => { const s = run(99); for (let i = 0; i < 12; i++) { play(s, true); toDoors(s); } return JSON.stringify(s); };
  eq(go(), go());
});
test('streak multiplier follows the table at every boundary', () => {
  const want = { 0: 1, 2: 1, 3: 1.5, 4: 1.5, 5: 2, 7: 2, 8: 3, 11: 3, 12: 4, 15: 4, 16: 5, 40: 5 };
  for (const [n, m] of Object.entries(want)) eq(streakMult(+n), m, `streak ${n}`);
});
test('spec example: hard ×3 streak with Double Agent earns 2,100', () => {
  const s = at(run(), { streak: 8, armed: true });
  eq(scoreQuestion(s, { cat: 'history', diff: 'hard' }).total, 2100);
});
test('a correct answer adds unsecured points, streak and stage progress', () => {
  const s = run(); const d = s.doors[0]; play(s, true);
  assert.deepEqual([s.unsecured, s.streak, s.stageCorrect, s.lives, s.banked], [CONFIG.base[d.diff], 1, 1, 3, 0]);
});
test('a wrong answer costs a life and resets the streak', () => {
  const s = at(run(), { streak: 6 }); play(s, false);
  assert.deepEqual([s.lives, s.streak, s.unsecured, s.stageCorrect], [2, 0, 0, 0]);
});
test('losing the last life ends the run and forfeits unsecured points only', () => {
  const s = at(run(), { lives: 1, banked: 900, unsecured: 400 }); play(s, false); next(s);
  assert.deepEqual([s.phase, s.banked, s.unsecured, s.lost], ['lost', 900, 0, 400]);
});
test('a question cannot be answered twice', () => {
  const s = run(); play(s, true); const p = s.unsecured; answer(s, 0); eq(s.unsecured, p);
});
test('a checkpoint arrives after five regular questions', () => {
  const s = run();
  for (let i = 0; i < 4; i++) { play(s, true); next(s); while (s.phase === 'stage') next(s); eq(s.phase, 'doors'); }
  play(s, true); next(s); eq(s.phase, 'checkpoint');
});
test('Secure banks everything and keeps the streak', () => {
  const s = at(run(), { phase: 'checkpoint', unsecured: 800, banked: 100, streak: 5 }); secure(s);
  assert.deepEqual([s.banked, s.unsecured, s.streak], [900, 0, 5]);
});
const riskState = (x = {}) => at(run(), { phase: 'checkpoint', unsecured: 800, banked: 100, streak: 5, riskDoor: { cat: 'history', diff: 'hard' }, ...x });
test('Risk It correct doubles unsecured points and banks them', () => {
  const s = riskState(); risk(s); answer(s, right(s));
  assert.deepEqual([s.banked, s.unsecured, s.lives], [1700, 0, 3]);
});
test('Risk It wrong loses unsecured points, a life and the streak', () => {
  const s = riskState(); risk(s); answer(s, wrong(s));
  assert.deepEqual([s.banked, s.unsecured, s.lives, s.streak], [100, 0, 2, 0]);
});
test('risk questions do not count towards the stage or next checkpoint', () => {
  const s = riskState({ sinceCheckpoint: 0, stageCorrect: 1 }); risk(s); answer(s, right(s));
  assert.deepEqual([s.sinceCheckpoint, s.stageCorrect, s.sincePower], [0, 1, 0]);
});
test('stakes shown before committing match what happens', () => {
  for (const p of [null, 'insurance', 'risktaker', 'safecracker']) for (const ok of [true, false]) {
    const s = riskState(); if (p) give(s, p);
    const k = riskStakes(s); const b = s.banked; risk(s); answer(s, ok ? right(s) : wrong(s));
    eq(s.banked - b, ok ? k.win : k.keep, `${p} ${ok}`);
    const t = riskState(); if (p) give(t, p); secure(t); eq(t.banked - 100, k.secure);
  }
});
test('three different powers are offered after five correct regular answers', () => {
  const s = run(); for (let i = 0; i < 5; i++) { play(s, true); if (i < 4) toDoors(s); }
  next(s); secure(s); next(s); eq(s.phase, 'power'); eq(new Set(s.offer.map(o => o.id)).size, 3);
});
test('a sixth permanent power needs a replacement', () => {
  const s = at(run(), { phase: 'power', offer: [{ id: 'risktaker' }] });
  ['compound', 'specialist', 'safecracker', 'insurance', 'laststand'].forEach(id => give(s, id));
  eq(takePower(s, 0), false); eq(s.powers.length, 5);
  eq(takePower(s, 0, 'insurance'), true);
  eq(s.powers.length, 5); assert.ok(s.powers.some(p => p.id === 'risktaker') && !s.powers.some(p => p.id === 'insurance'));
});
test('Inside Man removes two wrong answers and is spent', () => {
  let s; for (let i = 1; ; i++) { s = give(run(i), 'insideman'); pickDoor(s, 0); if (s.q.opts.length === 4) break; }
  usePower(s, 'insideman'); eq(s.q.gone.length, 2); assert.ok(!s.q.gone.includes(right(s))); eq(s.powers.length, 0);
});
test('Inside Man cannot be wasted on a two-answer question', () => {
  let s; for (let i = 1; ; i++) { s = give(run(i), 'insideman'); pickDoor(s, 0); if (s.q.opts.length === 2) break; }
  eq(usePower(s, 'insideman'), false); eq(s.powers.length, 1);
});
test('Clean Slate swaps the question at the same category and difficulty', () => {
  const s = give(run(), 'cleanslate'); pickDoor(s, 0); const q = s.q; usePower(s, 'cleanslate');
  assert.notEqual(s.q.id, q.id); eq(s.q.cat, q.cat); eq(s.q.diff, q.diff);
});
test('Double Agent stays armed through a miss and pays on the next correct answer', () => {
  const s = give(run(), 'doubleagent'); pickDoor(s, 0); usePower(s, 'doubleagent'); answer(s, wrong(s)); eq(s.armed, true);
  next(s); const d = s.doors[0]; play(s, true); eq(s.unsecured, CONFIG.base[d.diff] * 2); eq(s.armed, false);
});
test('Double Agent cannot be stacked on itself', () => {
  const s = give(run(), 'doubleagent', { uses: 2 }); pickDoor(s, 0); usePower(s, 'doubleagent'); eq(usePower(s, 'doubleagent'), false); eq(s.powers[0].uses, 1);
});
test('Second Chance saves the life and streak once', () => {
  const s = give(at(run(), { streak: 6 }), 'secondchance'); play(s, false);
  assert.deepEqual([s.lives, s.streak, s.powers.length], [3, 6, 0]);
});
test('Second Chance on a risk question saves life and streak but not the points', () => {
  const s = give(riskState(), 'secondchance'); risk(s); answer(s, wrong(s));
  assert.deepEqual([s.lives, s.streak, s.unsecured, s.banked], [3, 5, 0, 100]);
});
test('Extra Life never exceeds the maximum', () => {
  const s = at(run(), { phase: 'power', offer: [{ id: 'extralife' }], lives: 3 }); takePower(s, 0); eq(s.lives, 3);
  const t = at(run(), { phase: 'power', offer: [{ id: 'extralife' }], lives: 1 }); takePower(t, 0); eq(t.lives, 2); eq(t.powers.length, 0);
});
test('Extra Life is never offered at full health', () => {
  for (let i = 1; i < 300; i++) { const s = at(run(i), { phase: 'x', sincePower: 5, sinceCheckpoint: 0 }); s.phase = 'result'; next(s);
    eq(s.phase, 'power'); assert.ok(!s.offer.some(o => o.id === 'extralife')); }
});
test('Compound grows every third correct answer and is capped', () => {
  const s = give(run(), 'compound', { n: 2 }); play(s, true); eq(s.powers[0].n, 3);
  const t = give(run(), 'compound', { n: 3 }); eq(scoreQuestion(t, { cat: 'x', diff: 'easy' }).total, 125);
  const u = give(run(), 'compound', { n: 999 }); eq(scoreQuestion(u, { cat: 'x', diff: 'easy' }).total, 100 * (1 + CONFIG.compoundCap));
});
test('Specialist, Last Stand and Jack only fire on their condition', () => {
  const sc = (s, cat = 'music') => scoreQuestion(s, { cat, diff: 'easy' }).total;
  eq(sc(give(run(), 'specialist', { cat: 'music' })), 200); eq(sc(give(run(), 'specialist', { cat: 'music' }), 'space'), 100);
  eq(sc(give(run(), 'laststand')), 100); eq(sc(give(at(run(), { lives: 1 }), 'laststand')), 200);
  eq(sc(give(at(run(), { recent: ['a', 'b', 'c'] }), 'jack')), 150); eq(sc(give(at(run(), { recent: ['a', 'music', 'c'] }), 'jack')), 100);
});
test('stacked power modifiers are capped', () => {
  const s = at(run(), { armed: true, lives: 1, recent: ['a', 'b', 'c'], streak: 16 });
  give(s, 'specialist', { cat: 'music' }); give(s, 'laststand'); give(s, 'jack');
  eq(scoreQuestion(s, { cat: 'music', diff: 'expert' }).total, 500 * 5 * CONFIG.powerCap);
});
test('reaching the stage target opens the next stage', () => {
  const s = at(run(), { stageCorrect: CONFIG.stages[0].need - 1 }); play(s, true); next(s); eq(s.phase, 'stage'); next(s);
  assert.deepEqual([s.stage, s.stageCorrect, s.phase], [1, 0, 'doors']);
});
test('clearing a stage heals by the configured amount, never past the maximum', () => {
  const s = at(run(), { stageCorrect: 2, lives: 1 }); play(s, true); next(s); eq(s.lives, Math.min(CONFIG.maxLives, 1 + (CONFIG.stages[0].heal || 0)));
  const t = at(run(), { stage: 2, stageCorrect: CONFIG.stages[2].need - 1, lives: 3 }); play(t, true); next(t); eq(t.lives, 3);
});
test('clearing the Grand Vault wins and banks what is unsecured', () => {
  const s = at(run(), { stage: 9, stageCorrect: CONFIG.stages[9].need - 1, unsecured: 500, banked: 1000 });
  play(s, true); const u = s.unsecured; next(s); eq(s.phase, 'won'); eq(s.banked, 1000 + u); eq(s.unsecured, 0);
});
test('no question repeats inside a run', () => {
  for (let k = 1; k < 40; k++) { const s = run(k); const ids = [];
    for (let i = 0; i < 90 && !['won', 'lost'].includes(s.phase); i++) { pickDoor(s, i % 3); ids.push(s.q.id); answer(s, right(s)); toDoors(s); }
    eq(new Set(ids).size, ids.length); }
});
test('unseen questions come before ones played in earlier runs', () => {
  const d = run(5).doors[0]; const pool = BANK.filter(q => q.cat === d.cat && q.diff === d.diff); const fresh = pool[0].id;
  const seen = Object.fromEntries(pool.filter(q => q.id !== fresh).map(q => [q.id, 1]));
  const s = newRun(5, seen); pickDoor(s, 0); eq(s.q.id, fresh);
});
test('a saved run resumes exactly where it stopped', () => {
  const s = run(3); play(s, true); toDoors(s); pickDoor(s, 1); const t = JSON.parse(JSON.stringify(s));
  for (const r of [s, t]) { answer(r, right(r)); toDoors(r); play(r, false); toDoors(r); }
  eq(JSON.stringify(s), JSON.stringify(t));
});
test('harder answers turn the stage dial further: 1, 1, 2, 3', () => {
  for (const [diff, n] of [['easy', 1], ['medium', 1], ['hard', 2], ['expert', 3]]) {
    const s = at(run(), { doors: [{ cat: 'music', diff }] }); play(s, true); eq(s.stageCorrect, n, diff); eq(s.sincePower, 1); }
});
test('spare notches do not carry into the next stage', () => {
  const s = at(run(), { stageCorrect: 2, doors: [{ cat: 'music', diff: 'hard' }] }); play(s, true); next(s); next(s); eq(s.stageCorrect, 0);
});
test('the streak multiplier is capped on easy and medium doors', () => {
  const m = (streak, diff) => scoreQuestion(at(run(), { streak }), { cat: 'x', diff }).mult;
  assert.deepEqual([m(4, 'easy'), m(20, 'easy'), m(20, 'medium'), m(20, 'hard'), m(20, 'expert')], [1.5, 2, 3, 5, 5]);
});
test('Double Agent arrives with two uses', () => {
  const s = at(run(), { phase: 'power', offer: [{ id: 'doubleagent' }] }); takePower(s, 0); eq(s.powers[0].uses, 2);
});
