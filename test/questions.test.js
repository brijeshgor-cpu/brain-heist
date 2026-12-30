import test from 'node:test';
import assert from 'node:assert/strict';
import { BANK, NEWS, CATS as ALL } from '../src/questions.js';
const { news, ...CATS } = ALL;
const norm = t => t.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(w => w.length > 3);
test('at least 300 questions in ten equal categories', () => {
  assert.ok(BANK.length >= 300); for (const c in CATS) assert.equal(BANK.filter(q => q.cat === c).length, 30, c);
});
test('every category covers every difficulty: 9 / 9 / 7 / 5', () => {
  for (const c in CATS) assert.deepEqual(['easy', 'medium', 'hard', 'expert'].map(d => BANK.filter(q => q.cat === c && q.diff === d).length), [9, 9, 7, 5], c);
});
test('every question is complete, with one right answer and distinct options', () => {
  for (const q of BANK) { assert.ok(q.text && q.why, q.id); assert.equal(q.opts.filter(o => o.ok).length, 1, q.id);
    assert.equal(new Set(q.opts.map(o => o.t.toLowerCase())).size, q.opts.length, q.id); assert.equal(q.opts.length, q.fmt === 'mc' ? 4 : 2, q.id); }
});
test('ids are unique', () => assert.equal(new Set([...BANK, ...NEWS].map(q => q.id)).size, BANK.length + NEWS.length));
test('no near-duplicate questions', () => {
  const W = BANK.map(q => new Set(norm(q.text + ' ' + q.opts.find(o => o.ok).t)));
  for (let i = 0; i < W.length; i++) for (let j = i + 1; j < W.length; j++) {
    const n = [...W[i]].filter(w => W[j].has(w)).length; const u = W[i].size + W[j].size - n;
    assert.ok(!u || n / u < 0.7, BANK[i].text + ' ~ ' + BANK[j].text); }
});
test('two-way questions never appear at hard or expert', () => assert.ok(![...BANK, ...NEWS].some(q => q.fmt !== 'mc' && /hard|expert/.test(q.diff))));
test('true/false is balanced so always answering one way does not pay', () => {
  const t = BANK.filter(q => q.fmt === 'tf'); const r = t.filter(q => q.opts[0].ok).length / t.length; assert.ok(r > .35 && r < .65, r);
  const h = BANK.filter(q => q.fmt === 'hl'); const k = h.filter(q => q.opts[0].ok).length / h.length; assert.ok(k > .35 && k < .65, k);
});
