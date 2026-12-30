// Daily Heist: one shared seed a day, one attempt, and a record of your results.
import { newRun } from './engine.js';
export const dailySeed = day => { let h = 2166136261; for (const c of 'brain-heist ' + day) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); return (h ^ h >>> 13) | 0; };
/** Ignores which questions a player has seen, and leaves news out, so everyone faces the same heist. */
export const dailyRun = day => Object.assign(newRun(dailySeed(day), {}), { daily: day });
/** The day before, in plain calendar terms. */
const before = day => { const d = new Date(day + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10); };
export function recordDaily(rec = { streak: 0, log: [] }, run) {
  const last = rec.log.at(-1); if (last?.day === run.daily) return rec;
  return { streak: last?.day === before(run.daily) ? rec.streak + 1 : 1, log: [...rec.log, { day: run.daily, score: run.banked, rooms: run.phase === 'won' ? 10 : run.stage, won: run.phase === 'won' }].slice(-60) };
}
