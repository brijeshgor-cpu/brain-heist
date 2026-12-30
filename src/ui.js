import { CONFIG, POWERS } from './config.js';
import { CATS } from './questions.js';
import { newRun, riskStakes, canUse, scoreQuestion, streakMult, permanents } from './engine.js';
import { dailyRun, recordDaily } from './daily.js';
import { apply } from './replay.js';
import { vault, dial, mask, scene, sceneColour, catIcon, powerArt, dealArt, route } from './art.js';

const KEY = 'brain-heist-v1', root = document.documentElement, app = document.getElementById('app'), say = document.getElementById('say');
const DEF = { run: null, other: null, slot: 'main', me: { seen: {}, best: 0, runs: 0, wins: 0, streak: 0, briefed: false, dailyTry: '', daily: { streak: 0, log: [] }, nick: '', key: '', pend: null, posted: null }, set: { sound: true, haptics: true, motion: true, look: 'dark', contrast: false, news: true, text: 'normal' } };
let db = structuredClone(DEF), view = 'home', back = 'home', swap = null, sure = false, wasBest = 0;
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* private window: play on without saving */ } };
const n = x => Number(x).toLocaleString('en-GB'), plural = (x, w) => `${n(x)} ${w}${x === 1 ? '' : 's'}`;
const DN = { easy: 'Easy', medium: 'Medium', hard: 'Hard', expert: 'Expert' }, DI = Object.keys(DN), RN = { common: 'Common', rare: 'Rare', epic: 'Epic', legendary: 'Legendary' };
const RC = { common: '#D8CDF2', rare: '#BDA0F4', epic: '#A07FE8', legendary: '#F4D36F' }, DC = { easy: '#68D8B3', medium: '#F4D36F', hard: '#F2A65E', expert: '#F37880' };
const today = () => { const d = new Date(), z = x => String(x).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
const longDate = d => new Date(d + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
// The daily run and the main run are kept side by side; db.run is whichever is in play.
const slot = k => { if (db.slot !== k) { [db.run, db.other] = [db.other, db.run]; db.slot = k; } };
const ukDay = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const noteSeen = () => { const r = db.run; if (r.daily) db.me.seen[r.q.id] = (db.me.seen[r.q.id] || 0) + 1; else db.me.seen = { ...r.seen }; };
// Every move goes through here. Daily runs keep a list of moves so the leaderboard can check them.
const act = m => { const r = db.run; if (!apply(r, m)) return false; if (r.daily) (r.moves ??= []).push(m); return true; };

// ---- shared leaderboard. It appears only when the score server answers, so the game works without it.
const API = 'https://brain-heist-board.fc27-fpl.workers.dev/api/';
let online = false, board = { from: 'daily', tab: 'board', rows: null, err: '' }, note = '', code = '';
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const call = async (path, body) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000);
  try { const r = await fetch(API + path, { signal: c.signal, ...(body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}) }); const j = await r.json(); if (!r.ok) throw Object.assign(new Error(j.error), { told: true, status: r.status }); return j; } finally { clearTimeout(t); } };
const sorry = e => e.told ? e.message : "Couldn't reach the leaderboard. Check your connection and try again.";
const redraw = () => { if (['home', 'daily', 'board'].includes(view) || (view === 'run' && db.run?.daily && ['won', 'lost'].includes(db.run.phase))) render(1); };
async function sendScore(name) { const p = db.me.pend; if (!p || !online) return; note = 'Posting your score…'; redraw();
  try { const j = await call('score', { day: p.day, moves: p.moves, name, key: db.me.key }); db.me.nick = j.name; if (j.key) db.me.key = j.key; db.me.posted = { day: p.day, rank: j.rank, of: j.of, pts: j.pts, already: j.already }; db.me.pend = null; note = ''; SFX.power(); say.textContent = `Posted. You are number ${j.rank} of ${j.of} today.`; }
  catch (e) { note = sorry(e); if (e.status === 400 && /closed|checked/.test(e.message)) db.me.pend = null; } redraw(); }
async function loadBoard() { const tab = board.tab; board.rows = null; board.err = ''; render(1); try { const j = await call(tab + (tab === 'board' ? '?day=' + ukDay() : '')); if (tab === board.tab) Object.assign(board, { rows: j.entries, last: j.lastWinner }); } catch (e) { if (tab === board.tab) board.err = sorry(e); } if (view === 'board') render(1); }
const postBox = day => { if (!online) return ''; const m = db.me, p = m.posted?.day === day ? m.posted : null;
  const say = p ? `<p><b>${esc(m.nick)}</b>, you are <b>#${p.rank}</b> of ${p.of} today with ${n(p.pts)}.${p.already ? ' Your first score today stands.' : ''}</p>` : m.pend?.day === day ? (m.key ? `<p>${esc(note || 'Your score is ready to post.')}</p>${note === 'Posting your score…' ? '' : btn('post', 'Post my score')}` : `<label for="nick"><b>Join today's leaderboard</b></label><form id="postf" class="row"><input id="nick" maxlength="16" placeholder="Your nickname" autocomplete="nickname" enterkeyhint="send"><button class="btn">Post</button></form><p class="soft">${esc(note || 'Anyone who plays can see your nickname. No account needed.')}</p>`) : note ? `<p class="soft">${esc(note)}</p>` : '';
  return `<section class="post" aria-live="polite">${say}${btn('board', "See today's leaderboard", 'quiet')}</section>`; };
const calm = () => !db.set.motion || matchMedia('(prefers-reduced-motion:reduce)').matches;

// Sound is synthesised, so there are no audio files and nothing to license.
let ac; const tone = (f, at = 0, d = .12, type = 'triangle', v = .16) => { if (!db.set.sound) return; try {
  ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); } catch { /* no audio here */ } };
const SFX = { tap: () => tone(330, 0, .05), door: () => { tone(140, 0, .12, 'square', .06); tone(95, .09, .2, 'square', .06); }, right: s => { const b = 440 * 2 ** (Math.min(s, 12) / 12); [1, 1.26, 1.5].forEach((m, i) => tone(b * m, i * .07, .16)); },
  wrong: () => { tone(196, 0, .16, 'sawtooth', .08); tone(139, .13, .3, 'sawtooth', .08); }, power: () => [523, 784, 1047, 1568].forEach((f, i) => tone(f, i * .045, .12, 'sine')),
  vault: () => { [0, .12, .24, .36, .48].forEach(t => tone(900, t, .03, 'square', .05)); tone(82, .7, .5, 'sawtooth', .1); [659, 831, 988, 1319].forEach((f, i) => tone(f, 1 + i * .08, .3)); },
  stage: () => [392, 523, 659, 784].forEach((f, i) => tone(f, i * .1, .22)), over: () => [330, 294, 262, 196].forEach((f, i) => tone(f, i * .17, .28)) };
const buzz = p => { if (db.set.haptics) try { navigator.vibrate?.(p); } catch { /* unsupported */ } };

const applySet = () => { const s = db.set; root.dataset.look = s.look; root.dataset.contrast = s.contrast ? 'high' : ''; root.dataset.text = s.text; root.dataset.motion = s.motion ? '' : 'off'; };
const btn = (a, t, c = '', x = '') => `<button class="btn ${c}" data-a="${a}" ${x}>${t}</button>`;
const lives = k => `<span class="lifepic" aria-hidden="true">${Array.from({ length: CONFIG.maxLives }, (_, i) => mask(i < k)).join('')}</span>`;
const place = r => `<aside class="scene">${scene(r.stage)}<div class="sbar"><button data-a="home" class="pause" aria-label="Pause and go to the home screen"><i></i><i></i></button><button data-a="how" class="help" aria-label="How to play">?</button><div class="lives" role="img" aria-label="${r.lives} of ${CONFIG.maxLives} lives">${Array.from({ length: CONFIG.maxLives }, (_, i) => mask(i < r.lives)).join('')}</div></div></aside>`;
const hud = r => { const st = CONFIG.stages[r.stage], done = Math.min(r.stageCorrect, st.need); return `<div class="hud"><div>Banked<span class="num">${n(r.banked)}</span></div><span role="img" aria-label="Multiplier times ${streakMult(r.streak)}. ${done} of ${st.need} notches turned.">${dial(done, st.need, streakMult(r.streak))}</span><div>Unsecured<span class="num loose">${n(r.unsecured)}</span></div></div>`; };
const pips = d => `<span class="pips" aria-hidden="true">${DI.map((_, i) => `<i class="${i <= DI.indexOf(d) ? 'on' : ''}"></i>`).join('')}</span>`;
const pname = p => POWERS[p.id].name + (p.cat ? ': ' + CATS[p.cat] : '');

const kit = (r, live) => { const now = r.powers.filter(p => POWERS[p.id].tap), always = r.powers.filter(p => !POWERS[p.id].tap); if (!r.powers.length && !r.armed) return '';
  return `<div class="kit">${r.armed ? '<span class="armed">Double Agent armed</span>' : ''}${now.map(p => live ? `<button class="use" data-a="use" data-v="${p.id}" ${canUse(r, p.id) ? '' : 'disabled'}>${powerArt(p.id)}${POWERS[p.id].name}${p.uses > 1 ? ` (${p.uses})` : ''}</button>` : `<button class="use icon" data-a="info" data-v="${p.id}" aria-label="${pname(p)}">${powerArt(p.id)}</button>`).join('')}${always.map(p => `<button class="use icon" data-a="info" data-v="${p.id}" aria-label="${pname(p)}">${powerArt(p.id)}</button>`).join('')}</div>`; };

const dailyState = () => { const d = ukDay(), done = db.me.daily.log.find(x => x.day === d), live = db.other?.daily === d ? db.other : null; return { d, done, live, gone: !done && !live && db.me.dailyTry === d }; };
const dailyLabel = () => { const { done, live } = dailyState(); return done ? `Daily Heist: ${n(done.score)} today` : live ? 'Continue the Daily Heist' : "Play today's Daily Heist"; };
const V = {
  home() { const r = db.run, m = db.me; return `<aside class="scene home">${vault(false)}</aside><main><h1 class="logo" tabindex="-1">Brain Heist</h1><p class="soft">Ten rooms, three lives, one vault. Knowledge is your weapon.</p>
    ${r ? btn('resume', `Continue: ${CONFIG.stages[r.stage].name}`) + btn('start', sure ? 'Tap again to give up this run' : 'Start a new heist', 'quiet') : btn('start', 'Start the heist')}
    ${btn('daily', dailyLabel(), 'day')}${online ? btn('board', 'Leaderboard', 'quiet') : ''}
    <div class="facts"><div>Best score<b>${n(m.best)}</b></div><div>Heists won<b>${n(m.wins)} of ${n(m.runs)}</b></div><div>Best streak<b>${n(m.streak)}</b></div></div>
    <div class="row">${btn('how', 'How to play', 'quiet')}${btn('settings', 'Settings', 'quiet')}</div></main>`; },

  daily() { const { d, done, live, gone } = dailyState(), log = db.me.daily.log.slice(-7).reverse(), top = Math.max(1, ...log.map(x => x.score)), day = x => new Date(x + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    return `<main><div class="row">${btn('home', 'Back', 'quiet')}</div><h1 class="big" tabindex="-1">Daily Heist</h1><p>${longDate(d)}. One heist a day, the same for everyone who makes the same choices. You get one attempt.</p>
    ${done ? `<p class="num big" style="color:var(--goldt)">${n(done.score)}</p><p>${done.won ? 'You cracked the Grand Vault.' : `You cleared ${plural(done.rooms, 'room')}.`} The next one opens at midnight, UK time.</p>${btn('shareday', 'Copy result')}` : live ? btn('playday', `Continue: ${CONFIG.stages[live.stage].name}`) : gone ? '<p>You have used today\'s attempt. The next one opens at midnight, UK time.</p>' : btn('playday', 'Start, one attempt only')}
    ${postBox(d)}
    ${log.length ? `<h2>Your last ${log.length > 1 ? log.length + ' results' : 'result'}</h2><div class="bars days">${log.map(x => `<div><span>${day(x.day)}</span><i style="width:${Math.max(2, x.score / top * 100)}%"></i><b>${n(x.score)}</b></div>`).join('')}</div><p class="soft">Daily streak: ${plural(db.me.daily.streak, 'day')}</p>` : ''}
    ${online ? '' : '<p class="soft">Results are saved on this device. The shared leaderboard is not available right now.</p>'}</main>`; },

  board() { const T = [['board', 'Today'], ['week', 'Week'], ['month', 'Month'], ['alltime', 'All time']], sum = ['week', 'month'].includes(board.tab), me = db.me.nick.toLowerCase(), R = board.rows;
    return `<main><div class="row">${btn(board.from, 'Back', 'quiet')}</div><h1 class="big" tabindex="-1">Leaderboard</h1><div class="tabs">${T.map(([k, t]) => `<button data-a="tab" data-v="${k}" aria-pressed="${k === board.tab}">${t}</button>`).join('')}</div>
    ${board.last && sum ? `<p>Last ${board.tab}'s champion: <b>${esc(board.last.name)}</b> with ${n(board.last.pts)}</p>` : ''}
    ${board.err ? `<p>${esc(board.err)}</p>${btn('tab', 'Try again', 'quiet', `data-v="${board.tab}"`)}` : !R ? '<p class="soft">Loading…</p>' : !R.length ? '<p>No scores yet. Play the Daily Heist to be first.</p>' : `<ol class="rank">${R.map(e => `<li class="${me && e.name.toLowerCase() === me ? 'me' : ''}"><b class="p p${+e.rank}">${+e.rank}</b><span>${esc(e.name)}${me && e.name.toLowerCase() === me ? ' (you)' : ''}<small>${sum ? `${plural(+e.played, 'day')}, best ${n(+e.best)}` : `${e.day ? esc(longDate(e.day)) + ', ' : ''}${+e.rooms === 10 ? 'cracked the vault' : plural(+e.rooms, 'room') + ' cleared'}`}</small></span><b class="num">${n(+e.pts)}</b></li>`).join('')}</ol>`}
    <details><summary>Your nickname on another device</summary>${db.me.key ? `<p>This device plays as <b>${esc(db.me.nick)}</b>. Get a code here, then enter it on the other device.</p>${code ? `<p class="num big">${esc(code)}</p><p class="soft">Works once, for 15 minutes.</p>` : btn('getcode', 'Get a code', 'quiet')}` : ''}<label for="linkc">Have a code from another device?</label><form id="linkf" class="row"><input id="linkc" maxlength="9" placeholder="ABCD-1234" autocapitalize="characters" autocomplete="off"><button class="btn">Link</button></form></details></main>`; },

  doors(r) { const st = CONFIG.stages[r.stage]; return `${place(r)}<main>${hud(r)}<h1 class="mid" tabindex="-1">${st.name}</h1><p class="soft">Room ${r.stage + 1} of 10. Pick a door. ${plural(st.need - r.stageCorrect, 'notch').replace('notchs', 'notches')} to go.</p>
    <div class="doors">${r.doors.map((d, i) => { const p = scoreQuestion(r, d).total, k = CONFIG.notches[d.diff]; return `<div class="way"><button class="door" style="--dc:${DC[d.diff]}" data-a="door" data-v="${i}" aria-label="${CATS[d.cat]}, ${DN[d.diff]}, ${p} points, ${k} ${k > 1 ? 'notches' : 'notch'}"><span class="port">${catIcon(d.cat)}</span><b>${CATS[d.cat]}</b><i class="knob"></i><span class="grade">${DN[d.diff]}${pips(d.diff)}</span><span class="plate"><span class="pts">${n(p)}</span><small>${k} ${k > 1 ? 'notches' : 'notch'}</small></span></button></div>`; }).join('')}</div>${kit(r)}</main>`; },

  question(r) { const q = r.q, res = r.result, done = r.phase === 'result', isRisk = r.phase === 'risk' || res?.risk, two = q.opts.length === 2, year = q.hl?.unit === 'year';
    const val = v => year ? v : n(v), unit = year || !q.hl ? '' : q.hl.unit, name = o => year ? (o.t === 'Higher' ? 'Later' : 'Earlier') : o.t;
    const opts = q.opts.map((o, i) => { const c = !done ? (q.gone.includes(i) ? 'gone' : '') : o.ok ? 'right' : i === res.chosen ? 'wrong' : 'hide'; if (c === 'hide' && !two) return '';
      const g = two && q.fmt === 'hl' ? (o.t === 'Higher' ? '▲' : '▼') : i + 1; return `<button class="ans ${c}" data-a="ans" data-v="${i}" ${done || c === 'gone' ? 'disabled' : ''}><kbd aria-hidden="true">${c === 'right' ? '✓' : c === 'wrong' ? '✕' : two && q.fmt === 'tf' ? '' : g}</kbd><span>${name(o)}</span>${done && c !== 'hide' ? `<small>${o.ok ? (i === res.chosen ? 'Correct' : 'Right answer') : 'Your answer'}</small>` : ''}</button>`; }).join('');
    return `${place(r)}<main>${hud(r)}<div class="meta"><span>${catIcon(q.cat)}${CATS[q.cat]}</span>${isRisk && !done ? `<span class="tag">Risk It: ${n(r.unsecured)} at stake</span>` : `<span>${DN[q.diff]}${pips(q.diff)}</span>`}</div>
    ${q.fmt === 'hl' ? `<h1 class="q" tabindex="-1">${q.hl.metric}: ${year ? 'later or earlier' : 'higher or lower'}?</h1><div class="hl"><div>${q.hl.a}<span><span class="num">${val(q.hl.av)}</span> <small>${unit}</small></span></div><div class="b">${q.hl.b}<span><span class="num" ${done ? `data-count="${q.hl.bv}" data-raw="${year ? 1 : ''}"` : ''}>${done ? val(q.hl.bv) : '?'}</span> <small>${done ? unit : ''}</small></span></div></div>`
      : `<h1 class="q" tabindex="-1">${q.text}</h1>${q.fmt === 'tf' && !done ? '<p class="soft">True or false?</p>' : ''}`}
    <div class="answers ${two ? 'two' : ''}">${opts}</div>${done ? verdict(r) : kit(r, true)}</main>`; },

  checkpoint(r) { const k = riskStakes(r), d = r.riskDoor; return `${place(r)}<main>${hud(r)}<h1 class="mid" tabindex="-1">${n(r.unsecured)} points in the bag. Bank them?</h1>
    <button class="deal sec" data-a="secure">${dealArt('sec')}<h2>Secure</h2><p>Bank ${n(k.secure)} now. Your streak carries on.</p></button>
    <button class="deal rsk" data-a="risk">${dealArt('rsk')}<h2>Risk It</h2><p>One extra ${DN[d.diff].toLowerCase()} question on ${CATS[d.cat].toLowerCase()}.</p><span class="o"><b>Right</b><span>Bank ${n(k.win)}. That is ${n(k.win - k.secure)} more than Secure.</span><b>Wrong</b><span>${k.keep ? `Lose ${n(r.unsecured - k.keep)}, bank ${n(k.keep)}.` : `Lose all ${n(r.unsecured)}.`} ${r.powers.some(p => p.id === 'secondchance') ? 'Second Chance saves your life and streak.' : `Lose a life and your streak.${r.lives === 1 ? ' This is your last life.' : ''}`}</span></span></button>${kit(r)}</main>`; },

  banked(r) { return `<aside class="scene vaultbox">${vault(true)}</aside><main><h1 class="big ok" tabindex="-1">Banked</h1><p class="num big" data-count="${r.result.secured}" data-late="1">${n(r.result.secured)}</p><p class="soft">${n(r.banked)} in total, safe whatever happens next.</p>${btn('next', 'Carry on', 'end')}</main>`; },

  power(r) { if (swap != null) return `${place(r)}<main>${hud(r)}<h1 class="mid" tabindex="-1">Your kit is full. Drop one for ${POWERS[r.offer[swap].id].name}?</h1>${permanents(r).map(p => card(p, 'drop', p.id, r)).join('')}${btn('keep', 'Go back', 'quiet end')}</main>`;
    return `${place(r)}<main>${hud(r)}<h1 class="mid" tabindex="-1">Pick a power</h1>${r.offer.map((o, i) => card(o, 'take', i, r)).join('')}${btn('skip', 'Take none', 'quiet')}</main>`; },

  stage(r) { const st = CONFIG.stages[r.stage + 1]; return `<aside class="scene stagepic">${scene(r.stage + 1)}</aside><main><p class="soft">${CONFIG.stages[r.stage].name} cleared${r.stageMisses ? '' : ' without a mistake'}.${r.healed ? ' You catch your breath: one life restored.' : ''}</p><h1 class="big" tabindex="-1">${st.name}</h1>
    <div role="img" aria-label="${r.stage + 1} of 10 rooms cleared">${route(r.stage + 1)}</div>
    <div class="list"><p>Notches to clear<b>${st.need}</b></p><p>Hard or expert doors<b>${st.mix[2] + st.mix[3]}%</b></p><p>Lives<b>${r.lives} of ${CONFIG.maxLives}</b></p><p>Banked<b>${n(r.banked)}</b></p></div>${btn('next', 'Go in', 'end')}</main>`; },

  end(r) { const win = r.phase === 'won', rec = !r.daily && r.banked > wasBest; return `<aside class="scene ${win ? 'vaultbox' : 'stagepic'}">${win ? vault(true) : scene(r.stage)}</aside><main><h1 class="big" tabindex="-1">${win ? 'You cracked the Grand Vault' : `Caught in ${CONFIG.stages[r.stage].name.replace('The', 'the')}`}</h1>
    <p class="num big" style="color:var(--goldt)" data-count="${r.banked}">${n(r.banked)}</p>${rec ? '<p class="ok"><b>New best score</b></p>' : r.daily ? `<p class="soft">Daily Heist, ${longDate(r.daily)}</p>` : `<p class="soft">Your best is ${n(wasBest)}.</p>`}
    <div class="list"><p>${win ? 'Banked on the way out' : 'Lost on the way out'}<b>${n(win ? r.finalHaul : r.lost)}</b></p><p>Rooms cleared<b>${win ? 10 : r.stage} of 10</b></p><p>Accuracy<b>${r.answered ? Math.round(100 * r.correct / r.answered) : 0}% of ${r.answered}</b></p><p>Best streak<b>${r.best}</b></p><p>Risks won<b>${r.risksWon} of ${r.risksWon + r.risksLost}</b></p></div>
    ${r.taken.length ? `<div class="kit" aria-label="Powers collected">${r.taken.map(id => `<button class="use icon" data-a="info" data-v="${id}" aria-label="${POWERS[id].name}">${powerArt(id)}</button>`).join('')}</div>` : ''}
    ${r.daily ? postBox(r.daily) + btn('daily', 'See your daily results', 'end') : btn('start', 'Play again', 'end')}<div class="row">${btn('share', 'Copy result', 'quiet')}${btn('home', 'Home', 'quiet')}</div></main>`; },

  brief() { return `<aside class="scene stagepic intro">${scene(0)}</aside><main><h1 class="big" tabindex="-1">Your first heist</h1><ol class="steps">
    <li>${dial(2, 3, 1)}<span><b>Turn the dial</b>Pick a door, answer its question. Right answers fill the dial and clear the room.</span></li>
    <li>${lives(3)}<span><b>Guard your lives</b>You have three. Each miss costs one and resets your streak.</span></li>
    <li><i class="chip" style="--dc:#68D8B3">Secure</i><span><b>Bank your points</b>If you lose your last life, you keep only what is banked.</span></li></ol>
    ${btn('go', 'Go in', 'end')}${btn('how', 'Read the full guide', 'quiet')}</main>`; },

  how() { const st = CONFIG.streak.slice().reverse(), top = CONFIG.streak[0][1], fix = Object.keys(POWERS), eg = 800, heal = CONFIG.stages.flatMap((x, k) => x.heal ? [k + 1] : []);
    const group = (t, f) => `<h3>${t}</h3>${fix.filter(f).map(id => card({ id }, 'none', '')).join('')}`;
    return `<main><div class="how"><div class="row">${btn('back', 'Back', 'quiet')}</div><h1 class="big" tabindex="-1">How to play</h1>
    <p>Crack ten rooms to reach the Grand Vault. You have ${CONFIG.maxLives} lives, and your score is whatever you bank.</p>
    <nav class="jump" aria-label="Guide sections">${[['doors', 'Doors'], ['answers', 'Questions'], ['streaks', 'Streaks'], ['banking', 'Banking'], ['lives', 'Lives'], ['powers', 'Powers'], ['tips', 'Tips']].map(([k, t]) => `<button data-a="jump" data-v="${k}">${t}</button>`).join('')}</nav>

    <section id="g-doors"><h2 tabindex="-1">Pick a door</h2><p>Each door shows its category, difficulty and points before you commit. Harder doors pay more and turn the dial further.</p>
    <div class="strips">${DI.map(d => `<div style="--dc:${DC[d]}"><b>${DN[d]}</b>${pips(d)}<span>${CONFIG.base[d]} points</span><span>${CONFIG.notches[d]} ${CONFIG.notches[d] > 1 ? 'notches' : 'notch'}</span></div>`).join('')}</div>
    <div class="pic">${dial(3, 5, 2)}<p>The gold notches are your progress through the room. Fill the ring to clear it. The number in the middle is your streak multiplier.</p></div></section>

    <section id="g-answers"><h2 tabindex="-1">Answer the question</h2><div class="list"><p><span>Four answers</span><span>One is right</span></p><p><span>True or false</span><span>Easy and medium only</span></p><p><span>Higher or lower</span><span>Compare two facts</span></p></div><p>There is no timer, so take as long as you like.</p><p>Doors marked In the news ask about recent events. The answer screen links to the report behind each one. You can turn them off in Settings.</p></section>

    <section id="g-streaks"><h2 tabindex="-1">Build a streak</h2><p>Right answers in a row raise your multiplier. One miss resets it.</p>
    <div class="bars">${st.map(([k, m]) => `<div><span>${k ? `After ${k}` : 'Start'}</span><i style="width:${m / top * 100}%">×${m}</i></div>`).join('')}</div>
    <p>Easy doors stop at ×${CONFIG.multCap.easy} and medium doors at ×${CONFIG.multCap.medium}. Only hard and expert doors reach ×${top}.</p>
    <div class="sum"><p><span>Hard question</span><span>350</span></p><p><span>Streak of 8</span><span>×3</span></p><p><span>Double Agent</span><span>×2</span></p><p class="tot"><span>You earn</span><span>2,100</span></p></div></section>

    <section id="g-banking"><h2 tabindex="-1">Secure or Risk It</h2><p>New points are unsecured. After every ${CONFIG.checkpointEvery} questions you choose what to do with them. With ${eg} unsecured:</p>
    <div class="deal sec"><h2>Secure</h2><p>Bank ${eg}. Your streak carries on.</p></div>
    <div class="deal rsk"><h2>Risk It</h2><p>Answer one extra question. You see its category and difficulty first.</p><span class="o"><b>Right</b><span>Bank ${n(eg * 2)}.</span><b>Wrong</b><span>Lose all ${eg}, a life and your streak.</span></span></div>
    <p>Points you have banked are always safe. Unsecured points are lost if your run ends.</p></section>

    <section id="g-lives"><h2 tabindex="-1">Stay alive</h2><div class="pic">${lives(2)}<p>Each miss costs a life. Lose all ${CONFIG.maxLives} and the run is over. Clearing rooms ${heal.join(' and ')} gives one back, up to ${CONFIG.maxLives}.</p></div></section>

    <section id="g-powers"><h2 tabindex="-1">Collect powers</h2><p>After every ${CONFIG.powerEvery} right answers you pick one of three powers. You can hold ${CONFIG.maxPermanent} permanent ones, then a new one replaces an old one. On a question, a button showing the power's name uses it. A button with only a picture tells you what it does.</p>
    ${group('Tap to use', id => POWERS[id].tap)}${group('Works by itself', id => !POWERS[id].tap)}</section>

    <section id="g-tips"><h2 tabindex="-1">Tips for a better score</h2><ul><li>Pick a strong category over a high price. A miss costs more than a cheap door.</li><li>Save hard doors for a long streak, when they pay up to ×${top}.</li><li>Risk It on subjects you know. Secure when you are on your last life.</li><li>Tap Double Agent before a hard or expert question, not an easy one.</li><li>Use Clean Slate or Inside Man when you are stuck. They are worth nothing once the run ends.</li></ul></section>
    ${btn('back', 'Back')}</div></main>`; },

  settings() { const s = db.set, t = (k, l, h = '') => `<div class="set"><span id="l-${k}">${l}${h ? `<small>${h}</small>` : ''}</span><button class="tog" id="t-${k}" role="switch" aria-checked="${s[k]}" aria-labelledby="l-${k}" data-a="tog" data-v="${k}"></button></div>`;
    const pick = (k, l, o) => `<div class="set"><label for="s-${k}">${l}</label><select id="s-${k}" data-k="${k}">${o.map(([v, x]) => `<option value="${v}" ${s[k] === v ? 'selected' : ''}>${x}</option>`).join('')}</select></div>`;
    return `<main><div class="row">${btn('back', 'Back', 'quiet')}</div><h1 class="big" tabindex="-1">Settings</h1><div>${t('sound', 'Sound effects')}${t('haptics', 'Vibration', 'Android only for now. iPhone needs the native app.')}${t('motion', 'Animation')}${t('contrast', 'High contrast')}${t('news', 'News questions', 'Applies from your next heist.')}${pick('look', 'Theme', [['dark', 'Dark'], ['light', 'Light']])}${pick('text', 'Text size', [['normal', 'Normal'], ['large', 'Large'], ['huge', 'Largest']])}</div>
    <p class="soft">Progress is saved in this browser on this device.</p></main>`; }
};
const card = (o, a, v, r) => { const P = POWERS[o.id], held = r && a === 'take' && r.powers.find(p => p.id === o.id), el = a === 'none' ? 'div' : 'button';
  return `<${el} class="card" style="--rc:${RC[P.rarity]}" ${a === 'none' ? '' : `data-a="${a}" data-v="${v}"`}>${powerArt(o.id)}<span><small>${RN[P.rarity]}, ${P.kind === 'permanent' ? 'permanent' : 'single use'}</small><b>${P.name}${o.cat ? ': ' + CATS[o.cat] : ''}</b>${P.text}<small>${held ? `You hold ${held.uses}. ` : ''}${P.when}</small></span></${el}>`; };

function verdict(r) { const x = r.result, s = x.score; let h, lines = [];
  if (x.ok && !x.risk) { h = ['Correct', 'ok']; lines = [[`${DN[r.q.diff]} question`, n(s.base)], ...(s.streak > 1 ? [['Streak', '×' + s.streak]] : []), ...(s.grown ? [['Compound', '+×' + s.grown]] : []), ...s.mods.map(([id, m]) => [POWERS[id].name, '×' + m]), ...(s.capped ? [['Power limit', '×' + s.power + ' at most']] : [])]; }
  else if (x.ok) { h = ['The risk pays off', 'ok']; lines = [['Unsecured', n(x.before)], [r.powers.some(p => p.id === 'risktaker') ? 'Risk Taker' : 'Risk It', '×' + x.banked / x.before]]; }
  else h = [x.saved ? 'Second Chance saves you' : r.lives ? 'Wrong' : 'Out of lives', x.saved ? '' : 'no'];
  const tot = x.ok ? ['Total', x.risk ? x.banked : s.total] : null;
  const note = x.ok ? '' : x.risk ? `<p>${n(x.lost)} points lost${x.kept ? `, ${n(x.kept)} banked by Insurance` : ''}.${x.saved ? ' You keep your life and streak.' : ' One life and your streak are gone.'}</p>` : x.saved ? '<p>No life lost. Your streak is safe.</p>' : `<p>One life lost${r.lives ? `, ${r.lives} left` : ''}. Your streak is back to zero.</p>`;
  return `<div class="verdict"><h2 class="${h[1]}">${h[0]}</h2><p>${r.q.why}</p>${r.q.url ? `<p class="src">Source: <a href="${r.q.url}" target="_blank" rel="noopener">${r.q.src}</a>${r.q.date ? ', ' + longDate(r.q.date) : ''}</p>` : ''}${note}${tot ? `<div class="sum">${lines.map(([a, b], i) => `<p style="--i:${i}"><span>${a}</span><span>${b}</span></p>`).join('')}<p class="tot" style="--i:${lines.length}"><span>${tot[0]}</span><span data-count="${tot[1]}">${n(tot[1])}</span></p></div>` : ''}${btn('next', 'Continue')}</div>`; }

function counts() { if (calm()) return; for (const e of app.querySelectorAll('[data-count]')) { const to = +e.dataset.count, raw = e.dataset.raw, f = v => e.textContent = raw ? Math.round(v) : n(to % 1 ? v.toFixed(1) : Math.round(v)), t0 = performance.now() + (e.dataset.late ? 900 : 0), T = 550; f(0);
  const go = t => { if (!e.isConnected) return; const p = Math.min(1, Math.max(0, (t - t0) / T)); p < 1 ? f(to * (1 - (1 - p) ** 3)) : e.textContent = raw ? to : n(to); if (p < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); } }
// The page takes on the colour of the room you are in.
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
function tint() { const r = db.run, room = ['run', 'how'].includes(view) && r ? sceneColour(Math.min(9, r.stage + (r.phase === 'stage' ? 1 : 0))) : '#3A3470', { look, contrast } = db.set, day = look === 'light', st = root.style;
  const bg = mix(room, day ? '#F7F4EA' : '#0A0E1A', day ? .87 : .6), ink = day ? '#151B29' : '#F5F2E8', v = { bg, panel: day ? mix(bg, '#FFFFFF', .62) : mix(bg, room, .62), line: mix(bg, ink, day ? .3 : .3), soft: mix(bg, ink, day ? .74 : .74), edge: mix(bg, '#05070F', day ? .2 : .55), room };
  for (const k in v) contrast && k !== 'room' && k !== 'edge' ? st.removeProperty('--' + k) : st.setProperty('--' + k, v[k]);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', contrast ? (day ? '#ffffff' : '#05070c') : v.bg); }

// Short reactions to what just happened. All of it is skipped when animation is off.
const mid = e => { const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
const drop = (cls, x, y) => { const c = document.createElement('i'); c.className = cls; c.style.cssText = `left:${x}px;top:${y}px`; document.body.append(c); return c; };
const FX = {
  coins(from, to, k) { if (calm() || !from || !to) return; const [x, y] = mid(from), [X, Y] = mid(to); for (let i = 0; i < k; i++) { const c = drop('coin', x, y), dx = (Math.random() - .5) * 190, dy = -30 - Math.random() * 90;
    c.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 0 }, { transform: `translate(${dx}px,${dy}px) scale(1.1) rotateY(180deg)`, opacity: 1, offset: .35, easing: 'cubic-bezier(.6,0,.8,.4)' }, { transform: `translate(${X - x}px,${Y - y}px) scale(.5) rotateY(540deg)`, opacity: 1 }], { duration: 620 + i * 38, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => c.remove(); }
    to.animate([{ transform: 'none' }, { transform: 'scale(1.28)' }, { transform: 'none' }], { duration: 320, delay: 620 }); app.querySelector('.hud .dial')?.animate([{ transform: 'none' }, { transform: 'scale(1.16) rotate(8deg)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); },
  rain(k) { if (calm()) return; for (let i = 0; i < k; i++) { const c = drop('coin', Math.random() * innerWidth, -30), s = .7 + Math.random() * .8; c.animate([{ transform: `scale(${s})` }, { transform: `translate(${(Math.random() - .5) * 120}px,${innerHeight + 70}px) scale(${s}) rotateY(${900 + Math.random() * 900}deg) rotate(${Math.random() * 90}deg)` }], { duration: 1300 + Math.random() * 1100, delay: 750 + Math.random() * 900, easing: 'cubic-bezier(.4,.1,.8,.7)', fill: 'backwards' }).onfinish = () => c.remove(); } },
  alarm(lives) { if (calm()) return; const a = drop('alarm', 0, 0); a.animate([{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 0 }], { duration: 650 }).onfinish = () => a.remove();
    app.querySelectorAll('.sbar .mask')[lives]?.animate([{ transform: 'scale(1.7)', opacity: 1 }, { transform: 'translateY(26px) rotate(38deg)', opacity: 0, offset: .7 }, { transform: 'none', opacity: 1 }], { duration: 800 }); } };
let last = '';
function render(quiet) { const r = db.run; const ph = view === 'run' ? r.phase : view, key = ({ risk: 'question', result: 'question', won: 'end', lost: 'end' })[ph] || ph;
  tint(); app.innerHTML = V[key](r); save(); if (!quiet) { counts(); }
  const id = key + (ph === 'result' ? 'r' : '') + (r?.answered ?? ''); if (id !== last) { last = id; document.querySelectorAll('.coin').forEach(c => c.remove()); const v = app.querySelector('.verdict');
    if (v) { app.querySelector('.verdict .btn').focus({ preventScroll: true }); v.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); const x = r.result; say.textContent = `${x.ok ? 'Correct' : 'Wrong. The answer is ' + r.q.opts.find(o => o.ok).t}. ${r.q.why}`; }
    else { scrollTo(0, 0); app.querySelector('main')?.scrollTo?.(0, 0); app.querySelector('h1')?.focus({ preventScroll: true }); } } }
let tt; const toast = t => { const e = document.getElementById('toast'); e.textContent = t; e.classList.add('up'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('up'), 3400); };

function finish() { const r = db.run, m = db.me; if (r.daily) { m.daily = recordDaily(m.daily, r); m.pend = { day: r.daily, moves: r.moves ?? [] }; note = ''; if (m.key) sendScore(m.nick); } else { m.runs++; if (r.phase === 'won') m.wins++; wasBest = m.best; m.best = Math.max(m.best, r.banked); } m.streak = Math.max(m.streak, r.best); r.phase === 'won' ? SFX.vault() : SFX.over(); }
let busy = false;
const ACT = {
  start() { if (db.run && view === 'home' && !sure) { sure = true; return render(1); } sure = false; if (db.run && view === 'home') { db.me.runs++; db.me.best = Math.max(db.me.best, db.run.banked); }
    db.run = newRun(Math.floor(Math.random() * 2 ** 31), db.me.seen, { today: today(), news: db.set.news }); view = db.me.briefed || db.me.runs ? 'run' : 'brief'; db.me.briefed = true; SFX.stage(); render(); },
  go() { view = 'run'; SFX.door(); render(); },
  jump(v) { const e = document.querySelector(`#g-${v}`); e.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); e.querySelector('h2').focus({ preventScroll: true }); },
  resume() { view = 'run'; SFX.tap(); render(); },
  home() { if (['won', 'lost'].includes(db.run?.phase)) db.run = null; slot('main'); view = 'home'; sure = false; render(); },
  daily() { ACT.home(); view = 'daily'; render(); },
  playday() { const d = ukDay(), st = dailyState(); if (st.done || st.gone) return render(); slot('daily'); if (db.run?.daily !== d) { db.run = dailyRun(d); db.me.dailyTry = d; } view = db.me.briefed || db.me.runs ? 'run' : 'brief'; db.me.briefed = true; SFX.stage(); render(); },
  post() { sendScore(db.me.nick); },
  board() { board.from = view === 'home' ? 'home' : 'daily'; if (view === 'run') ACT.home(); view = 'board'; board.tab = 'board'; code = ''; render(); loadBoard(); }, tab(v) { board.tab = v; loadBoard(); },
  async getcode() { try { code = (await call('transfer', { key: db.me.key })).code; render(1); app.querySelector('details').open = true; } catch (e) { toast(sorry(e)); } },
  shareday() { const x = dailyState().done; copy(`Brain Heist Daily, ${longDate(x.day)}: ${n(x.score)} points\n${'█'.repeat(x.rooms)}${'░'.repeat(10 - x.rooms)} ${x.won ? 'cracked the Grand Vault' : plural(x.rooms, 'room') + ' cleared'}`); },
  how() { back = view; view = 'how'; render(); }, settings() { back = view; view = 'settings'; render(); }, back() { view = back; render(); },
  door(v, el) { if (busy) return; busy = true; SFX.door(); el.classList.add('go'); el.closest('.doors').classList.add('picked'); setTimeout(() => { busy = false; if (view !== 'run') return; act(['d', +v]); noteSeen(); render(); }, calm() ? 0 : 300); },
  ans(v) { const r = db.run; if (!act(['a', +v])) return; r.result.ok ? (r.result.risk ? SFX.vault() : SFX.right(r.streak)) : SFX.wrong(); buzz(r.result.ok ? 15 : [40, 40, 60]); render();
    r.result.ok ? FX.coins(app.querySelector('.ans.right'), app.querySelector(r.result.risk ? '.hud .num' : '.hud .loose'), r.result.risk ? 16 : 5 + 2 * Math.min(5, r.streak)) : FX.alarm(r.result.saved ? 99 : r.lives); },
  next() { const r = db.run; act(['n']); if (['won', 'lost'].includes(r.phase)) finish(); else if (r.phase === 'stage') SFX.stage(); else SFX.tap(); render(); if (r.phase === 'won') FX.rain(46); },
  secure() { act(['s']); SFX.vault(); render(); FX.rain(16); }, risk() { act(['r']); noteSeen(); SFX.door(); render(); },
  take(v) { const r = db.run; if (act(['t', +v])) { SFX.power(); if (r.phase === 'stage') SFX.stage(); } else swap = +v; render(); },
  drop(v) { const i = swap; swap = null; act(['t', i, v]); SFX.power(); render(); }, keep() { swap = null; render(); }, skip() { act(['k']); render(); },
  use(v) { if (act(['u', v])) { noteSeen(); SFX.power(); buzz(20); render(1); if (v === 'cleanslate') app.querySelector('h1').focus({ preventScroll: true }); } },
  info(v) { const p = db.run?.powers.find(p => p.id === v) || { id: v }, c = p.id === 'compound' && p.n >= 3 ? ` Now +×${Math.min(CONFIG.compoundCap, Math.floor(p.n / 3) * CONFIG.compoundStep)}.` : ''; toast(`${pname(p)}. ${POWERS[v].text}${c} ${POWERS[v].when}`); },
  tog(v) { db.set[v] = !db.set[v]; applySet(); SFX.tap(); render(1); document.getElementById('t-' + v)?.focus(); },
  share() { const r = db.run, won = r.phase === 'won', c = won ? 10 : r.stage, t = `Brain Heist${r.daily ? ' Daily, ' + longDate(r.daily) : ''}: ${n(r.banked)} points\n${'█'.repeat(c)}${'░'.repeat(10 - c)} ${won ? 'cracked the Grand Vault' : `caught in ${CONFIG.stages[r.stage].name.replace('The', 'the')}`}\nBest streak ${r.best}, ${Math.round(100 * r.correct / r.answered)}% right`; copy(t); }
};
const copy = async t => { try { await navigator.clipboard.writeText(t); toast('Result copied. Paste it anywhere.'); } catch { toast(t); } };
addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) ACT[b.dataset.a]?.(b.dataset.v, b); });
addEventListener('submit', async e => { e.preventDefault(); if (e.target.id === 'postf') { const v = document.getElementById('nick').value.trim(); if (v) sendScore(v); }
  if (e.target.id === 'linkf') try { const j = await call('link', { code: document.getElementById('linkc').value }); db.me.nick = j.name; db.me.key = j.key; toast(`This device now plays as ${j.name}.`); render(1); } catch (x) { toast(sorry(x)); } });
addEventListener('change', e => { const k = e.target.dataset.k; if (k) { db.set[k] = e.target.value; applySet(); tint(); save(); } });
addEventListener('keydown', e => { if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || view !== 'run') return; const i = +e.key - 1; if (i >= 0 && i < 4) app.querySelectorAll('.door,.ans,.card,.deal')[i]?.click(); });
const start = d => { const s = read() || d?.db; if (s) db = { run: s.run?.v === 1 ? s.run : null, other: s.other?.v === 1 ? s.other : null, slot: s.slot || 'main', me: { ...structuredClone(DEF.me), ...s.me }, set: { ...DEF.set, ...s.set } }; if (['won', 'lost'].includes(db.run?.phase)) db.run = null; applySet(); if (d?.view === 'run' && db.run) view = 'run'; else slot('main'); render(); };
call('health').then(j => { online = j.game === 'brain-heist'; if (online && db.me.pend && db.me.pend.day !== ukDay()) db.me.pend = null; redraw(); }, () => { /* no server: play on without the board */ });
window.claude?.hot?.snapshot(() => ({ db, view }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
