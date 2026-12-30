// Daily leaderboard rules and storage. No Cloudflare code in here, so it can be tested anywhere.
// Same shape as the BG27 word games: nicknames without a login, one device key per player, link codes for other devices.
import { replay } from '../src/replay.js';

const MIN = 6e4, DAY = 864e5, TOP = 100;
const uk = ms => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(ms);
const ukHour = ms => +new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', hourCycle: 'h23' }).format(ms);
const shift = (day, n) => new Date(Date.parse(day + 'T12:00:00Z') + n * DAY).toISOString().slice(0, 10);
const monday = day => shift(day, -((new Date(day + 'T12:00:00Z').getUTCDay() + 6) % 7));
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const hash = async t => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
const newKey = () => hex(crypto.getRandomValues(new Uint8Array(24)));
const newCode = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', c = [...crypto.getRandomValues(new Uint8Array(8))].map(b => A[b % 32]).join(''); return c.slice(0, 4) + '-' + c.slice(4); };

// Whole-name matches for short words (so Scunthorpe is fine), anywhere for the unmistakable ones.
const ANY = ['fuck', 'shit', 'wank', 'nigg', 'faggot', 'bitch', 'whore', 'rapist', 'pedo', 'paedo', 'hitler', 'nazi'], EXACT = ['cunt', 'cock', 'dick', 'twat', 'slut', 'rape', 'arse', 'prick', 'tits', 'anus', 'spastic', 'retard', 'admin', 'brainheist'];
export function cleanName(n) {
  n = String(n ?? '').normalize('NFKC').trim().replace(/\s+/g, ' ');
  if (n.length < 2 || n.length > 16 || !/^[\p{L}\p{N}][\p{L}\p{N} ._'-]*$/u.test(n)) return null;
  const flat = n.toLowerCase().replace(/0/g, 'o').replace(/[1!]/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/[^a-z]/g, '');
  return ANY.some(w => flat.includes(w)) || EXACT.some(w => flat === w || flat === w + 's') ? null : n;
}

export function createBoard(sql, now = Date.now) {
  for (const q of ['CREATE TABLE IF NOT EXISTS players (id INTEGER PRIMARY KEY, name TEXT NOT NULL, lname TEXT NOT NULL UNIQUE)', 'CREATE TABLE IF NOT EXISTS keys (hash TEXT PRIMARY KEY, player INTEGER NOT NULL)',
    'CREATE TABLE IF NOT EXISTS scores (day TEXT NOT NULL, player INTEGER NOT NULL, pts INTEGER NOT NULL, rooms INTEGER NOT NULL, won INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (day, player))',
    'CREATE TABLE IF NOT EXISTS codes (code TEXT PRIMARY KEY, player INTEGER NOT NULL, exp INTEGER NOT NULL)']) sql.exec(q);
  const all = (q, ...b) => sql.exec(q, ...b).toArray(), one = (q, ...b) => all(q, ...b)[0];
  const ok = body => ({ status: 200, body }), no = (status, error) => ({ status, body: { error } });
  const owner = async key => key ? one('SELECT p.id, p.name FROM keys k JOIN players p ON p.id = k.player WHERE k.hash = ?', await hash(String(key))) : undefined;
  const giveKey = async player => { const key = newKey(), h = await hash(key); sql.exec('INSERT INTO keys (hash, player) VALUES (?, ?)', h, player); return key; };
  const rank = rows => { let r = 0; return rows.map((e, i) => ({ rank: r = i && rows[i - 1].pts === e.pts ? r : i + 1, ...e })); };
  const total = (from, to, n = TOP) => all('SELECT p.name, SUM(s.pts) AS pts, COUNT(*) AS played, MAX(s.pts) AS best FROM scores s JOIN players p ON p.id = s.player WHERE s.day >= ? AND s.day <= ? GROUP BY p.id ORDER BY pts DESC, played ASC, p.name LIMIT ?', from, to, n);
  const period = (from, to, pf, pt) => ok({ entries: rank(total(from, to)), lastWinner: total(pf, pt, 1)[0] ?? null });

  const post = {
    async '/api/score'(b) {
      const today = uk(now()), grace = ukHour(now()) < 3 && b.day === shift(today, -1);
      if (b.day !== today && !grace) return no(400, "That day's heist has closed.");
      let run; try { run = replay(b.day, b.moves); } catch { return no(400, "This run couldn't be checked. The game may have been updated since you started it."); }
      const name = cleanName(b.name); let me = await owner(b.key), key;
      if (!me) {
        if (!name) return no(400, 'Pick a nickname of 2 to 16 letters or numbers, and keep it clean.');
        if (one('SELECT id FROM players WHERE lname = ?', name.toLowerCase())) return no(409, 'That nickname is taken. Try another, or link this device from the one that owns it.');
        sql.exec('INSERT INTO players (name, lname) VALUES (?, ?)', name, name.toLowerCase());
        me = one('SELECT id, name FROM players WHERE lname = ?', name.toLowerCase()); key = await giveKey(me.id);
      }
      const had = one('SELECT pts FROM scores WHERE day = ? AND player = ?', b.day, me.id);
      if (!had) sql.exec('INSERT INTO scores (day, player, pts, rooms, won, at) VALUES (?, ?, ?, ?, ?, ?)', b.day, me.id, run.banked, run.phase === 'won' ? 10 : run.stage, run.phase === 'won' ? 1 : 0, now());
      const pts = had ? had.pts : run.banked;
      return ok({ name: me.name, key, pts, already: !!had, rank: one('SELECT COUNT(*) AS n FROM scores WHERE day = ? AND pts > ?', b.day, pts).n + 1, of: one('SELECT COUNT(*) AS n FROM scores WHERE day = ?', b.day).n });
    },
    async '/api/whoami'(b) { const me = await owner(b.key); return me ? ok({ name: me.name }) : no(404, 'Not known.'); },
    async '/api/transfer'(b) { const me = await owner(b.key); if (!me) return no(403, 'Post a score on this device first.');
      sql.exec('DELETE FROM codes WHERE player = ? OR exp < ?', me.id, now()); const code = newCode(); sql.exec('INSERT INTO codes (code, player, exp) VALUES (?, ?, ?)', code, me.id, now() + 15 * MIN); return ok({ code, minutes: 15 }); },
    async '/api/link'(b) { const code = String(b.code ?? '').toUpperCase().trim(), c = one('SELECT player FROM codes WHERE code = ? AND exp >= ?', code, now()); if (!c) return no(400, 'That code is wrong or has run out.');
      sql.exec('DELETE FROM codes WHERE code = ?', code); return ok({ name: one('SELECT name FROM players WHERE id = ?', c.player).name, key: await giveKey(c.player) }); },
    async '/api/admin/remove'(b) { if (b.admin !== true) return no(403, 'Not allowed.'); const p = one('SELECT id FROM players WHERE lname = ?', String(b.name ?? '').trim().toLowerCase()); if (!p) return no(404, 'No such nickname.');
      for (const t of ['scores', 'keys', 'codes']) sql.exec(`DELETE FROM ${t} WHERE player = ?`, p.id); sql.exec('DELETE FROM players WHERE id = ?', p.id); return ok({ removed: true }); } };
  const get = {
    '/api/health': () => ok({ game: 'brain-heist' }),
    '/api/board': q => { const d = /^\d{4}-\d\d-\d\d$/.test(q.get('day')) ? q.get('day') : uk(now()); return ok({ day: d, entries: rank(all('SELECT p.name, s.pts, s.rooms, s.won FROM scores s JOIN players p ON p.id = s.player WHERE s.day = ? ORDER BY s.pts DESC, s.at LIMIT ?', d, TOP)) }); },
    '/api/week': () => { const m = monday(uk(now())); return period(m, shift(m, 6), shift(m, -7), shift(m, -1)); },
    '/api/month': () => { const f = uk(now()).slice(0, 8) + '01', e = shift(f, -1); return period(f, f.slice(0, 8) + '31', e.slice(0, 8) + '01', e); },
    '/api/alltime': () => ok({ entries: rank(all('SELECT p.name, s.pts, s.day, s.rooms FROM scores s JOIN players p ON p.id = s.player ORDER BY s.pts DESC, s.at LIMIT 10')) }) };

  return async (path, query, body) => { const f = body === undefined ? get[path] : post[path]; return f && Object.hasOwn(body === undefined ? get : post, path) ? f(body === undefined ? query : body) : no(404, 'Not found.'); };
}
