import test from 'node:test';
import assert from 'node:assert/strict';
import { newRun, pickDoor } from '../src/engine.js';
import { NEWS, BANK } from '../src/questions.js';
const runs = o => Array.from({ length: 200 }, (_, i) => newRun(i + 1, {}, o));
const hasNews = s => s.doors.some(d => d.cat === 'news');
test('every news question has a source, https link, report date and later expiry', () => {
  assert.ok(NEWS.length >= 24);
  for (const q of NEWS) { assert.ok(q.src && /^https:\/\//.test(q.url), q.text); assert.match(q.date, /^\d{4}-\d\d-\d\d$/); assert.ok(q.until > q.date, q.text); assert.equal(q.opts.filter(o => o.ok).length, 1); }
});
test('news doors appear when a date is given', () => assert.ok(runs({ today: '2026-12-30' }).some(hasNews)));
test('news doors never appear without a date, when switched off, or after expiry', () => {
  for (const o of [undefined, { today: '2026-12-30', news: false }, { today: '2029-01-01' }]) assert.ok(!runs(o).some(hasNews)); });
test('an expired question is not drawn while fresh ones remain', () => {
  const day = '2027-02-15'; let n = 0;
  for (const s of runs({ today: day })) { const i = s.doors.findIndex(d => d.cat === 'news'); if (i < 0) continue; pickDoor(s, i); n++; assert.ok(NEWS.find(q => q.id === s.q.id).until >= day); }
  assert.ok(n > 5); });
test('a drawn news question carries its source for the answer screen', () => {
  const s = runs({ today: '2026-12-30' }).find(hasNews); pickDoor(s, s.doors.findIndex(d => d.cat === 'news')); assert.ok(s.q.src && s.q.url && s.q.date); });
test('source-checked questions carry their source', () => { const c = BANK.filter(q => q.src); assert.equal(c.length, 154); for (const q of c) assert.match(q.url, /^https:/); });
