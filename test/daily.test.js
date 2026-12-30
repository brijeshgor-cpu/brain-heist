import test from 'node:test';
import assert from 'node:assert/strict';
import { newRun, pickDoor, answer, next, secure, skipPower } from '../src/engine.js';
import { dailySeed, dailyRun, recordDaily } from '../src/daily.js';
const playOut = s => { for (let i = 0; i < 400 && !['won', 'lost'].includes(s.phase); i++) {
  if (s.phase === 'doors') pickDoor(s, i % 3); else if (s.phase === 'question') answer(s, i % 7 ? s.q.opts.findIndex(o => o.ok) : s.q.opts.findIndex(o => !o.ok));
  else if (s.phase === 'checkpoint') secure(s); else if (s.phase === 'power') skipPower(s); else next(s); } return s; };
test('everyone gets the same Daily Heist for the same choices', () => assert.equal(JSON.stringify(playOut(dailyRun('2027-01-02'))), JSON.stringify(playOut(dailyRun('2027-01-02')))));
test('each day is different', () => { assert.equal(new Set(Array.from({ length: 60 }, (_, i) => dailySeed('2027-02-' + i))).size, 60); });
test('a daily run knows its date and carries no news, so mid-day news edits cannot split players', () => {
  for (let i = 10; i < 30; i++) { const s = dailyRun('2027-01-' + i); assert.equal(s.daily, '2027-01-' + i); assert.ok(!s.doors.some(d => d.cat === 'news')); } });
test('finishing on consecutive days builds the daily streak; a gap resets it', () => {
  let d = recordDaily(undefined, { daily: '2027-02-28', banked: 500, stage: 2, phase: 'lost' }); assert.equal(d.streak, 1);
  d = recordDaily(d, { daily: '2027-03-01', banked: 900, stage: 10, phase: 'won' }); assert.equal(d.streak, 2);
  d = recordDaily(d, { daily: '2027-03-03', banked: 100, stage: 0, phase: 'lost' }); assert.equal(d.streak, 1); assert.equal(d.log.length, 3); });
test('a day is only recorded once', () => { const r = { daily: '2027-01-01', banked: 5, stage: 0, phase: 'lost' }; const d = recordDaily(undefined, r); assert.deepEqual(recordDaily(d, { ...r, banked: 999 }), d); });
