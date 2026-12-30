// Cloudflare Worker for the Brain Heist leaderboard. One Durable Object holds the whole board, so
// two people can never claim the same nickname at once. Deploying creates the storage; nothing to set up first.
import { createBoard } from './board.js';
const SITES = ['https://brijeshgor-cpu.github.io'], MAX = 60_000;
const cors = o => SITES.includes(o) || /^http:\/\/localhost(:\d+)?$/.test(o ?? '') ? { 'access-control-allow-origin': o, vary: 'Origin' } : { vary: 'Origin' };
const json = (status, body, h) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...h } });

export default { async fetch(req, env) {
  const h = cors(req.headers.get('origin'));
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...h, 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } });
  if (!['GET', 'POST'].includes(req.method)) return json(405, { error: 'Not allowed.' }, h);
  if (+req.headers.get('content-length') > MAX) return json(413, { error: 'Too big.' }, h);
  try { const r = await env.BOARD.get(env.BOARD.idFromName('main')).fetch(req); return new Response(r.body, { status: r.status, headers: { ...Object.fromEntries(r.headers), ...h } }); }
  catch { return json(503, { error: 'The leaderboard is having a rest. Try again in a minute.' }, h); }
} };

export class Board {
  constructor(ctx, env) { this.env = env; this.run = createBoard(ctx.storage.sql); this.hits = new Map(); }
  /** 40 posts per address every ten minutes, counted in memory only. Addresses are never stored. */
  busy(ip) { const t = Date.now(); if (this.hits.size > 5000) this.hits.clear(); const a = (this.hits.get(ip) ?? []).filter(x => t - x < 6e5); a.push(t); this.hits.set(ip, a); return a.length > 40; }
  async fetch(req) {
    const u = new URL(req.url); let body;
    if (req.method === 'POST') {
      if (this.busy(req.headers.get('cf-connecting-ip') ?? '?')) return json(429, { error: 'Too many tries. Wait a few minutes.' });
      const t = await req.text(); if (t.length > MAX) return json(413, { error: 'Too big.' });
      try { body = JSON.parse(t); } catch { /* handled below */ } if (!body || typeof body !== 'object' || Array.isArray(body)) return json(400, { error: 'Bad request.' });
      body.admin = !!this.env.ADMIN_KEY && req.headers.get('x-admin-key') === this.env.ADMIN_KEY;
    }
    const r = await this.run(u.pathname, u.searchParams, body); return json(r.status, r.body);
  }
}
