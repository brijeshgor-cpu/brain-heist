// Rules only: no DOM, no clock, no Math.random. The whole run is one plain JSON object,
// so it can be saved, resumed, replayed from a seed, or checked by a server later.
import { CONFIG, POWERS } from './config.js';
import { BANK, NEWS, CATS } from './questions.js';

const DIFFS = ['easy', 'medium', 'hard', 'expert'];
const POOL = [...BANK, ...NEWS], EVERGREEN = Object.keys(CATS).filter(c => c !== 'news');

const rand = s => { s.rng = (s.rng + 0x6D2B79F5) | 0; let t = Math.imul(s.rng ^ s.rng >>> 15, 1 | s.rng);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const weighted = (s, list, w) => { let r = rand(s) * list.reduce((a, x) => a + w(x), 0); return list.find(x => (r -= w(x)) < 0) ?? list.at(-1); };
const shuffle = (s, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand(s) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const has = (s, id) => s.powers.find(p => p.id === id);
const stageOf = s => CONFIG.stages[s.stage];
export const permanents = s => s.powers.filter(p => POWERS[p.id].kind === 'permanent');
const spend = (s, p) => { if (--p.uses <= 0) s.powers.splice(s.powers.indexOf(p), 1); };

/** `today` (YYYY-MM-DD) switches on news questions that have not expired. Without it there are none. */
export function newRun(seed, seen = {}, { today = null, news = true } = {}) {
  const s = { v: 1, today: news ? today : null, seed, rng: seed | 0, phase: 'doors', stage: 0, stageCorrect: 0, stageMisses: 0, lives: CONFIG.maxLives, banked: 0, unsecured: 0, lost: 0,
    streak: 0, best: 0, sinceCheckpoint: 0, sincePower: 0, armed: false, powers: [], recent: [], used: [], seen: { ...seen },
    correct: 0, answered: 0, risksWon: 0, risksLost: 0, taken: [], doors: [], q: null, result: null, offer: null, riskDoor: null };
  s.doors = makeDoors(s); return s;
}

const stock = (s, cat, diff) => POOL.filter(q => q.cat === cat && (!diff || q.diff === diff) && !s.used.includes(q.id) && (!q.until || (s.today && q.until >= s.today)));
function makeDoors(s) {
  const sp = has(s, 'specialist'), doors = []; let cats = Object.keys(CATS).filter(c => stock(s, c).length);
  while (doors.length < 3 && cats.length) {
    const cat = weighted(s, cats, c => c === sp?.cat ? CONFIG.specialistPull : 1);
    const left = DIFFS.filter(d => stock(s, cat, d).length);
    const live = left.filter(d => stageOf(s).mix[DIFFS.indexOf(d)] > 0);
    doors.push({ cat, diff: weighted(s, live.length ? live : left, d => stageOf(s).mix[DIFFS.indexOf(d)] || 1) });
    cats = cats.filter(c => c !== cat);
  }
  return doors;
}
function draw(s, { cat, diff }) {
  let pool = stock(s, cat, diff); if (!pool.length) pool = stock(s, cat);
  if (!pool.length) return null;
  const n = q => s.seen[q.id] || 0, low = Math.min(...pool.map(n)); pool = pool.filter(q => n(q) === low);
  const q = pool[Math.floor(rand(s) * pool.length)]; s.used.push(q.id); s.seen[q.id] = n(q) + 1;
  return { id: q.id, cat: q.cat, diff: q.diff, fmt: q.fmt, text: q.text, why: q.why, hl: q.hl, src: q.src, url: q.url, date: q.date, opts: q.fmt === 'mc' ? shuffle(s, q.opts) : q.opts, gone: [] };
}

export function pickDoor(s, i) {
  if (s.phase !== 'doors' || !s.doors[i]) return false;
  s.q = draw(s, s.doors[i]); s.phase = 'question'; s.result = null; return true;
}

export const streakMult = n => CONFIG.streak.find(([k]) => n >= k)[1];
const compoundBonus = p => Math.min(CONFIG.compoundCap, Math.floor((p?.n || 0) / 3) * CONFIG.compoundStep);

export function scoreQuestion(s, { cat, diff }) {
  const base = CONFIG.base[diff], grown = compoundBonus(has(s, 'compound')), streak = Math.min(CONFIG.multCap[diff], streakMult(s.streak)), mult = streak + grown, mods = [];
  if (s.armed) mods.push(['doubleagent', 2]);
  if (has(s, 'specialist')?.cat === cat) mods.push(['specialist', 2]);
  if (has(s, 'laststand') && s.lives === 1) mods.push(['laststand', 2]);
  if (has(s, 'jack') && s.recent.length === 3 && !s.recent.includes(cat)) mods.push(['jack', 1.5]);
  const raw = mods.reduce((a, m) => a * m[1], 1), power = Math.min(CONFIG.powerCap, raw);
  return { base, streak, grown, mult, mods, power, capped: raw > power, total: Math.round(base * mult * power) };
}

export function answer(s, i) {
  if (!['question', 'risk'].includes(s.phase) || !s.q.opts[i] || s.q.gone.includes(i)) return false;
  const isRisk = s.phase === 'risk', ok = s.q.opts[i].ok, r = s.result = { ok, chosen: i, risk: isRisk, before: s.unsecured };
  s.answered++;
  if (ok) {
    if (isRisk) { r.banked = riskStakes(s).win; s.banked += r.banked; s.unsecured = 0; s.risksWon++; }
    else { r.score = scoreQuestion(s, s.q); s.unsecured += r.score.total; s.armed = false; s.stageCorrect += CONFIG.notches[s.q.diff]; s.sincePower++; }
    s.correct++; s.streak++; s.best = Math.max(s.best, s.streak);
    const c = has(s, 'compound'); if (c) c.n = (c.n || 0) + 1;
  } else {
    if (isRisk) { const k = riskStakes(s); r.kept = k.keep; r.lost = s.unsecured - k.keep; s.banked += k.keep; s.lost += r.lost; s.unsecured = 0; s.risksLost++; }
    const sc = has(s, 'secondchance');
    if (sc) { spend(s, sc); r.saved = true; } else { s.lives--; s.streak = 0; s.stageMisses++; }
  }
  if (!isRisk) { s.sinceCheckpoint++; s.recent = [...s.recent, s.q.cat].slice(-3); }
  s.phase = 'result'; return true;
}

/** Exactly what Secure and Risk It will do, for display before the player commits. */
export function riskStakes(s) {
  const u = s.unsecured;
  return { secure: Math.round(u * (has(s, 'safecracker') ? 1.25 : 1)), win: u * (has(s, 'risktaker') ? 3 : 2), keep: has(s, 'insurance') ? Math.floor(u / 2) : 0 };
}
export function secure(s) {
  if (s.phase !== 'checkpoint') return false;
  const n = riskStakes(s).secure; s.banked += n; s.unsecured = 0; s.result = { secured: n }; s.phase = 'banked'; return true;
}
export function risk(s) {
  if (s.phase !== 'checkpoint') return false;
  s.q = draw(s, s.riskDoor); s.result = null; s.phase = 'risk'; return true;
}

/** Move on from a result or interlude to whatever is due next. */
export function next(s) {
  if (s.phase === 'stage') { s.stage++; s.stageCorrect = 0; s.stageMisses = 0; return openDoors(s); }
  if (!['result', 'banked'].includes(s.phase)) return false;
  if (s.lives <= 0) { s.lost += s.unsecured; s.unsecured = 0; s.phase = 'lost'; return true; }
  const cleared = s.stageCorrect >= stageOf(s).need;
  if (cleared && s.stage === CONFIG.stages.length - 1) { s.finalHaul = s.unsecured; s.banked += s.unsecured; s.unsecured = 0; s.phase = 'won'; return true; }
  if (s.sinceCheckpoint >= CONFIG.checkpointEvery) {
    s.sinceCheckpoint = 0;
    if (s.unsecured > 0) { const cats = Object.keys(CATS).filter(c => stock(s, c, stageOf(s).risk).length);
      if (cats.length) { s.riskDoor = { cat: cats[Math.floor(rand(s) * cats.length)], diff: stageOf(s).risk }; s.phase = 'checkpoint'; return true; } }
  }
  if (s.sincePower >= CONFIG.powerEvery) { s.sincePower = 0; s.offer = makeOffer(s); s.phase = 'power'; return true; }
  return settle(s);
}
function settle(s) {
  if (s.stageCorrect < stageOf(s).need) return openDoors(s);
  const was = s.lives; s.lives = Math.min(CONFIG.maxLives, s.lives + (stageOf(s).heal || 0)); s.healed = s.lives - was; s.phase = 'stage'; return true;
}
function openDoors(s) { s.doors = makeDoors(s); s.q = s.result = s.offer = null; s.phase = 'doors'; return true; }

function makeOffer(s) {
  let ids = Object.keys(POWERS).filter(id => { const p = has(s, id);
    if (id === 'extralife') return s.lives < CONFIG.maxLives;
    return !p || (POWERS[id].kind === 'single' && p.uses < CONFIG.maxUses); });
  const out = [];
  while (out.length < 3 && ids.length) {
    const id = weighted(s, ids, k => CONFIG.rarity[POWERS[k].rarity]); ids = ids.filter(k => k !== id);
    out.push(id === 'specialist' ? { id, cat: EVERGREEN[Math.floor(rand(s) * EVERGREEN.length)] } : { id });
  }
  return out;
}
export function takePower(s, i, replace) {
  if (s.phase !== 'power' || !s.offer[i]) return false;
  const o = s.offer[i], P = POWERS[o.id];
  if (P.kind === 'permanent' && permanents(s).length >= CONFIG.maxPermanent) {
    const k = s.powers.findIndex(p => p.id === replace && POWERS[p.id].kind === 'permanent'); if (k < 0) return false; s.powers.splice(k, 1);
  }
  if (o.id === 'extralife') s.lives = Math.min(CONFIG.maxLives, s.lives + 1);
  else { const p = has(s, o.id); const n = P.uses || 1; if (p) p.uses = Math.min(CONFIG.maxUses, p.uses + n); else s.powers.push({ ...o, uses: n }); }
  s.taken.push(o.id); return settle(s);
}
export function skipPower(s) { return s.phase === 'power' && settle(s); }

export const canUse = (s, id) => {
  const p = has(s, id); if (!p || !['question', 'risk'].includes(s.phase)) return false;
  if (id === 'insideman') return s.q.fmt === 'mc' && !s.q.gone.length;
  if (id === 'cleanslate') return stock(s, s.q.cat, s.q.diff).length > 0;
  if (id === 'doubleagent') return s.phase === 'question' && !s.armed;
  return false;
};
export function usePower(s, id) {
  if (!canUse(s, id)) return false;
  if (id === 'insideman') s.q.gone = shuffle(s, s.q.opts.map((o, i) => o.ok ? -1 : i).filter(i => i >= 0)).slice(0, 2);
  if (id === 'cleanslate') s.q = draw(s, s.q);
  if (id === 'doubleagent') s.armed = true;
  spend(s, has(s, id)); return true;
}
