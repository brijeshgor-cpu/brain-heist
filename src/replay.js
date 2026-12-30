// One move = one small array. The game records them; the server plays them back to work out the score itself.
import { pickDoor, answer, next, secure, risk, takePower, skipPower, usePower } from './engine.js';
import { dailyRun } from './daily.js';
const int = i => Number.isInteger(i) && i >= 0;
const DO = { d: (s, i) => int(i) && pickDoor(s, i), a: (s, i) => int(i) && answer(s, i), n: s => next(s), s: s => secure(s), r: s => risk(s),
  t: (s, i, drop) => int(i) && takePower(s, i, drop), k: s => skipPower(s), u: (s, id) => typeof id === 'string' && usePower(s, id) };
export const apply = (s, m) => Array.isArray(m) && Object.hasOwn(DO, m[0]) && DO[m[0]](s, m[1], m[2]) === true;
export function replay(day, moves) {
  if (!Array.isArray(moves) || moves.length > 1500) throw new Error('bad moves');
  const s = dailyRun(day);
  for (const m of moves) if (['won', 'lost'].includes(s.phase) || !apply(s, m)) throw new Error('bad move');
  if (!['won', 'lost'].includes(s.phase)) throw new Error('unfinished');
  return s;
}
