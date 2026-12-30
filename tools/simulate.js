// Plays full runs through the real engine. node tools/simulate.js [runsPerProfile] [--json]
import * as E from '../src/engine.js';
import { CONFIG, POWERS } from '../src/config.js';
const N = +process.argv[2] || 4000;
// Chance of knowing the answer at easy / medium / hard / expert. ASSUMPTIONS, not measured from players.
const P = {
  casual: { k: [.86, .66, .42, .30], risk: 'ev' }, average: { k: [.93, .77, .55, .38], risk: 'ev' },
  experienced: { k: [.96, .87, .70, .52], risk: 'ev' }, expert: { k: [.985, .94, .84, .72], risk: 'ev' },
  'risk-averse': { k: [.93, .77, .55, .38], risk: 'never' }, aggressive: { k: [.93, .77, .55, .38], risk: 'always' } };
const D = ['easy', 'medium', 'hard', 'expert'];
// Each simulated player has strong and weak categories: the same skill shifted up or down.
const shift = (p, d) => 1 / (1 + Math.exp(-(Math.log(p / (1 - p)) + d)));
let r = 1; const rnd = () => { r = (r * 48271) % 2147483647; return r / 2147483647; };
const like = { extralife: 9, secondchance: 8, compound: 8, specialist: 7, insideman: 6, jack: 5, doubleagent: 5, safecracker: 4, cleanslate: 4, laststand: 3, risktaker: 4, insurance: 2 };
// Rough worth of a life: more when few are left, when the streak is long, and early in the run.
const LC = +process.env.LC || 1;
const lifeCost = s => LC * [0, 9000, 3500, 1800][s.lives] * E.streakMult(s.streak) / 2.5;
export function play(pr, seed, ban, doorRule = 'mixed', powerRule = 'like') {
  const s = E.newRun(seed, {}), bias = {}; let guard = 0;
  const k = (d, c) => shift(pr.k[D.indexOf(d)], bias[c] ??= (rnd() + rnd() - 1) * 1.6);
  while (!['won', 'lost'].includes(s.phase) && guard++ < 2000) {
    if (s.phase === 'doors') {
      const v = d => doorRule === 'safe' ? k(d.diff, d.cat) : doorRule === 'greedy' ? E.scoreQuestion(s, d).total
        : (p => p * (E.scoreQuestion(s, d).total + 120 * CONFIG.notches[d.diff]) - (1 - p) * lifeCost(s))(k(d.diff, d.cat));
      E.pickDoor(s, s.doors.map((d, i) => [v(d), i]).sort((a, b) => b[0] - a[0])[0][1]);
    } else if (s.phase === 'question' || s.phase === 'risk') {
      let knows = rnd() < k(s.q.diff, s.q.cat);
      if (!knows && E.canUse(s, 'insideman')) E.usePower(s, 'insideman');
      else if (!knows && E.canUse(s, 'cleanslate')) { E.usePower(s, 'cleanslate'); knows = rnd() < k(s.q.diff, s.q.cat); }
      if (s.streak >= 5 && knows) E.usePower(s, 'doubleagent');
      const live = s.q.opts.map((_, i) => i).filter(i => !s.q.gone.includes(i)), ok = s.q.opts.findIndex(o => o.ok);
      if (!knows && s.q.gone.length) knows = rnd() < .5;       // guess between two
      E.answer(s, knows ? ok : live.find(i => i !== ok));
    } else if (s.phase === 'checkpoint') {
      const t = E.riskStakes(s), p = k(s.riskDoor.diff, s.riskDoor.cat), ev = p * t.win + (1 - p) * t.keep - (1 - p) * lifeCost(s);
      pr.risk === 'always' || (pr.risk === 'ev' && ev > t.secure) ? E.risk(s) : E.secure(s);
    } else if (s.phase === 'power') {
      const o = s.offer.map((x, i) => [x.id === ban ? -1 : powerRule === 'random' ? rnd() : like[x.id], i]).sort((a, b) => b[0] - a[0])[0];
      const own = E.permanents(s).map(p => p.id).sort((a, b) => like[a] - like[b]);
      if (o[0] < 0 || !E.takePower(s, o[1], own[0])) E.skipPower(s);
    } else E.next(s);
  }
  return s;
}
const med = a => a.sort((x, y) => x - y)[a.length >> 1], pc = (a, b) => (100 * a / b).toFixed(1) + '%';
const sum = f => (a, x) => a + f(x);
if (process.argv[1].endsWith('simulate.js')) {
  console.log(`${N} runs per profile\n`);
  const all = {};
  for (const [n, pr] of Object.entries(P)) {
    const R = all[n] = Array.from({ length: N }, (_, i) => play(pr, i * 7919 + 13)), sc = R.map(s => s.banked).sort((a, b) => a - b);
    const reach = k => pc(R.filter(s => s.stage >= k || s.phase === 'won').length, N), rw = R.reduce(sum(s => s.risksWon), 0), rl = R.reduce(sum(s => s.risksLost), 0);
    console.log(n.padEnd(12), 'questions', (R.reduce(sum(s => s.answered), 0) / N).toFixed(1).padStart(5), '| reach st3', reach(2), 'st6', reach(5), 'st10', reach(9), '| win', pc(R.filter(s => s.phase === 'won').length, N),
      '| score p10/50/90', sc[N * .1 | 0], sc[N >> 1], sc[N * .9 | 0], '| risks', (rw + rl) / N < .01 ? '0' : ((rw + rl) / N).toFixed(1) + ' won ' + pc(rw, rw + rl));
  }
  const M = Math.min(N, 4000), avg = (f) => { const R = Array.from({ length: M }, (_, i) => f(i * 7919 + 13)); return [R.reduce(sum(s => s.banked), 0) / M | 0, med(R.map(s => s.banked)), pc(R.filter(s => s.phase === 'won').length, M)].join(' / '); };
  console.log('\nExperienced player: mean / median / win rate');
  for (const d of ['mixed', 'safe', 'greedy']) console.log(' doors', d.padEnd(8), avg(x => play(P.experienced, x, 0, d)));
  for (const k of ['never', 'ev', 'always']) console.log(' risk ', k.padEnd(8), avg(x => play({ ...P.experienced, risk: k }, x)));
  console.log('\nPower value: runs where it was taken by random choice (experienced), mean score and win rate vs all runs');
  const R = Array.from({ length: M * 3 }, (_, i) => play(P.experienced, i * 7919 + 13, 0, 'mixed', 'random')).filter(s => s.taken.length >= 4);
  const mean = a => a.reduce(sum(s => s.banked), 0) / a.length, wr = a => pc(a.filter(s => s.phase === 'won').length, a.length);
  console.log(' all runs with 4+ powers', mean(R) | 0, wr(R));
  // look only at the first four picks so long runs do not flatter every power
  for (const id in POWERS) { const h = R.filter(s => s.taken.slice(0, 4).includes(id)); console.log(' ', id.padEnd(13), 'n', String(h.length).padStart(5), ' score ×' + (mean(h) / mean(R)).toFixed(2), wr(h)); }
}
