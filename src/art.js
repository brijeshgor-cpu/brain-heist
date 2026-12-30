// Every picture in the game, drawn as flat SVG.
import { CONFIG } from './config.js';
const K = '#151B29', C = '#F5F2E8', G = '#F4D36F', R = '#F37880', M = '#68D8B3', L = '#BDA0F4', N = '#242E40';
const svg = (vb, body, x = '') => `<svg viewBox="${vb}" aria-hidden="true" ${x}>${body}</svg>`;
const ring = (n, r, f) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283; return f((r * Math.cos(a)).toFixed(1), (r * Math.sin(a)).toFixed(1), i); }).join('');

const brain = (fill = G, line = K) => `<g><path fill="${fill}" d="M-4-46C-16-56-34-50-37-37C-52-34-58-18-50-7C-60 4-54 22-41 25C-38 40-20 47-4 38ZM4-46C16-56 34-50 37-37C52-34 58-18 50-7C60 4 54 22 41 25C38 40 20 47 4 38Z"/>
<path fill="none" stroke="${line}" stroke-width="4.5" stroke-linecap="round" d="M-18-34C-28-32-27-20-18-19M-50-7C-42-12-31-9-30 0M-41 25C-40 14-28 10-20 16M-15-2C-13 8-21 10-19 2M18-34C28-32 27-20 18-19M50-7C42-12 31-9 30 0M41 25C40 14 28 10 20 16M15-2C13 8 21 10 19 2"/></g>`;

/** The vault. `open` plays the opening; `inside` is what it holds. */
export const vault = (open, cls = '') => svg('-170 -170 340 340', `
<circle r="166" fill="#0E1320"/><circle r="158" fill="#3A4863"/><path d="M-158 0A158 158 0 0 0 112 112L98 98A138 138 0 0 1-138 0Z" fill="#2C374E"/>
<circle r="132" fill="#0B0F19"/>
<g class="loot"><circle r="118" fill="#3b2f12"/><circle r="86" fill="#5d4a18"/>
${[[-70, 74], [-22, 74], [26, 74], [-46, 50], [2, 50]].map(([x, y]) => `<path d="M${x} ${y + 22}l7-22h32l7 22z" fill="${G}"/><path d="M${x + 7} ${y}h32l2 6h-36z" fill="#FFF0B8"/>`).join('')}
<g transform="translate(0 -12) scale(1.05)">${brain()}</g></g>
<g class="vdoor"><circle r="132" fill="#5B6E92"/><path d="M-132 0A132 132 0 0 0 93 93L80 80A113 113 0 0 1-113 0Z" fill="#485877"/><circle r="104" fill="#40506F"/>
${ring(12, 118, (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${N}"/><circle cx="${+x - 1.5}" cy="${+y - 1.5}" r="3" fill="#AEBBCF"/>`)}
<g class="wheel">${ring(40, 94, (x, y, i) => `<path d="M${x} ${y}L${(x * (i % 5 ? .94 : .87)).toFixed(1)} ${(y * (i % 5 ? .94 : .87)).toFixed(1)}" stroke="${C}" stroke-width="${i % 5 ? 2 : 4}"/>`)}
${ring(5, 78, (x, y) => `<path d="M0 0L${x} ${y}" stroke="${G}" stroke-width="13" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="13" fill="${G}"/><circle cx="${+x - 3}" cy="${+y - 4}" r="4" fill="#FFF0B8"/>`)}</g>
<circle r="60" fill="${K}"/><g transform="translate(0 2) scale(.84)">${brain()}</g></g>`, `class="vault ${open ? 'opening' : ''} ${cls}"`);

/** Stage progress as the notches of a combination dial, multiplier in the middle. */
export const dial = (done, need, mult) => {
  const gap = .1, seg = 6.283 / need, pt = (a, r) => `${(r * Math.sin(a)).toFixed(2)} ${(-r * Math.cos(a)).toFixed(2)}`;
  return svg('-50 -50 100 100', `<circle r="50" fill="var(--bg)"/><circle r="45" fill="var(--panel)"/>` + Array.from({ length: need }, (_, i) => {
    const a = i * seg + gap / 2, b = (i + 1) * seg - gap / 2;
    return `<path d="M${pt(a, 38)}A38 38 0 ${b - a > 3.14 ? 1 : 0} 1 ${pt(b, 38)}" fill="none" stroke="${i < done ? 'var(--gold)' : 'var(--line)'}" stroke-width="${i < done ? 11 : 7}"/>`; }).join('') +
    `<text class="mult" y="8" text-anchor="middle" font-size="${String(mult).length > 3 ? 18 : 23}" fill="var(--ink)">×${mult}</text>`, 'class="dial"');
};

export const mask = on => svg('0 0 40 24', `<path d="M2 5C10 0 16 5 20 6C24 5 30 0 38 5C40 16 33 23 26 22C22 21 21 17 20 17C19 17 18 21 14 22C7 23 0 16 2 5Z" fill="${on ? G : 'none'}" stroke="${on ? G : '#AEBBCF'}" stroke-width="2" ${on ? '' : 'stroke-dasharray="3 3"'}/>${on ? `<ellipse cx="12" cy="12" rx="4.500" ry="3.200" fill="${K}"/><ellipse cx="28" cy="12" rx="4.500" ry="3.200" fill="${K}"/>` : ''}`, 'class="mask"');

// Ten places, one per stage. The middle band (y 100-200) must read on its own: phones crop to it.
const SC = [
  ['#2B3B5E', `${Array.from({ length: 13 }, (_, r) => Array.from({ length: 8 }, (_, c) => (r * 5 + c * 3) % 4 ? '' : `<rect x="${c * 56 - (r % 2) * 28}" y="${r * 24}" width="52" height="20" fill="#354872"/>`).join('')).join('')}<path d="M118 78L200 60L282 78L310 300H90Z" fill="#4a5a80"/><rect x="150" y="84" width="100" height="216" fill="${K}"/><rect x="158" y="92" width="84" height="208" fill="${R}"/><rect x="170" y="106" width="60" height="40" fill="#b9535c"/><circle cx="230" cy="176" r="6" fill="${G}"/><path d="M180 60h40l8 18h-56z" fill="${G}"/><g fill="${C}"><circle cx="62" cy="128" r="3"/><circle cx="340" cy="112" r="2"/><circle cx="366" cy="150" r="3"/></g>`],
  ['#1F4A52', `<rect y="196" width="400" height="104" fill="#16363d"/><rect x="60" y="178" width="280" height="24" fill="#C98F52"/><rect x="76" y="202" width="248" height="98" fill="#8f6035"/><g class="sway" style="transform-origin:200px 0"><path d="M200 0V88" stroke="${K}" stroke-width="4"/><path d="M168 112L184 84H216L232 112Z" fill="${G}"/><path d="M168 112H232L300 178H100Z" fill="${G}" opacity=".22"/></g><path d="M120 178v-26h30v26zM150 158h10v12h-10" fill="${C}"/><path d="M236 178c0-32 60-32 60 0z" fill="#22304d"/><path d="M228 178h78l8-9h-90z" fill="${K}"/><path d="M260 158h12v10h-12z" fill="${G}"/>`],
  ['#4B3158', `<rect x="40" y="70" width="320" height="230" fill="#38233f"/><rect x="56" y="100" width="130" height="66" fill="${K}"/><path class="dash" d="M62 134h20l10-20 14 38 12-26 10 8h50" fill="none" stroke="${M}" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<circle ${i % 4 === 1 ? 'class="blink"' : ''} cx="${216 + (i % 5) * 32}" cy="${118 + (i / 5 | 0) * 32}" r="11" fill="${[R, G, M, L, C][(i * 3) % 5]}"/>`).join('')}${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${76 + i * 50} 184v70" stroke="${K}" stroke-width="8"/><rect x="${62 + i * 50}" y="${190 + (i * 17) % 40}" width="28" height="14" fill="${G}"/>`).join('')}`],
  ['#1C3A59', `${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<rect x="${18 + (i % 4) * 94}" y="${22 + (i / 4 | 0) * 90}" width="82" height="76" fill="${K}"/><rect x="${25 + (i % 4) * 94}" y="${29 + (i / 4 | 0) * 90}" width="68" height="56" fill="${['#2f5f86', '#28506f', '#3c7a96'][i % 3]}"/>`).join('')}<path d="M112 150C150 98 250 98 288 150C250 202 150 202 112 150Z" fill="${C}" stroke="${K}" stroke-width="8"/><g class="look"><circle cx="200" cy="150" r="29" fill="${M}"/><circle cx="200" cy="150" r="14" fill="${K}"/><circle cx="208" cy="142" r="5" fill="${C}"/></g>`],
  ['#5C2F3C', `<g fill="none" stroke-width="16"><ellipse cx="200" cy="150" rx="210" ry="120" stroke="#73404e"/><ellipse cx="200" cy="150" rx="150" ry="84" stroke="#8d5462"/></g><ellipse cx="200" cy="154" rx="96" ry="46" fill="#3a1a25"/><ellipse cx="200" cy="146" rx="96" ry="46" fill="#C98F52"/>${[[200, 96], [304, 128], [276, 196], [124, 196], [96, 128]].map(([x, y], i) => `<path d="M${x - 17} ${y + 20}c0-24 34-24 34 0z" fill="${K}"/><circle cx="${x}" cy="${y - 6}" r="11" fill="${[G, R, M, L, C][i]}"/>`).join('')}<path d="M172 138h34v20h-34z" fill="${C}"/><path d="M214 148l22-8" stroke="${R}" stroke-width="5"/>`],
  ['#7A2C38', `<g class="turn" style="transform-origin:200px 128px"><path d="M200 128L-140-60V250ZM200 128L540 20V330Z" fill="${R}" opacity=".35"/></g>${Array.from({ length: 11 }, (_, i) => `<rect x="${8 + i * 38}" y="0" width="13" height="300" fill="${K}"/>`).join('')}<rect y="196" width="400" height="22" fill="${G}"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${i * 40} 218l22-22h16l-22 22z" fill="${K}"/>`).join('')}<path d="M162 156c0-62 76-62 76 0z" fill="${R}"/><path d="M178 146c0-28 14-30 14-30" stroke="${C}" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="150" y="154" width="100" height="20" fill="${C}"/>`],
  ['#1F4539', `<path d="M0 0L130 90V210L0 300ZM400 0L270 90V210L400 300Z" fill="#183529"/><rect x="130" y="90" width="140" height="120" fill="#2c5f4f"/><path d="M0 300L130 210H270L400 300Z" fill="#122a21"/><rect x="180" y="120" width="40" height="90" fill="${K}"/><g stroke="${R}" stroke-width="4"><g class="laser"><path d="M0 110L400 176M0 190L400 104"/></g><path d="M0 146L400 146"/></g><g fill="${C}"><circle cx="4" cy="146" r="7"/><circle cx="396" cy="146" r="7"/></g><path d="M192 116q8-10 16 0l4 26-6 22h-12l-6-22z" fill="${G}"/>`],
  ['#4A3823', `${[0, 1, 2].map(r => `<rect y="${84 + r * 100 - 6}" width="400" height="10" fill="#2e2114"/>` + Array.from({ length: 18 }, (_, i) => { const h = 58 + (i * 37 + r * 19) % 26; return `<rect x="${i * 23 + 2}" y="${78 + r * 100 - h}" width="${17 + (i % 3) * 2}" height="${h}" fill="${['#8d5462', '#6f8f86', '#b98645', '#7d74a8', '#3e5a7e'][(i * 2 + r) % 5]}"/>`; }).join('')).join('')}<path d="M150 0L262 26V278L150 300Z" fill="#0d0a07"/><path d="M150 0L262 26V278L150 300Z" fill="${G}" opacity=".16"/><path d="M200 172v-40" stroke="${C}" stroke-width="12"/><path class="blink" d="M200 100c14 14 9 28 0 28s-14-14 0-28z" fill="${G}"/><path d="M182 172h36v8h-36z" fill="${G}"/>`],
  ['#35305F', `<g fill="none" stroke="#4a4480" stroke-width="10"><circle cx="200" cy="150" r="180"/><circle cx="200" cy="150" r="230"/></g><path d="M158 130V96a42 42 0 0 1 84 0v34" fill="none" stroke="#AEBBCF" stroke-width="18"/><rect x="128" y="118" width="144" height="118" fill="${L}"/><path d="M128 212h144v24H128z" fill="#9478cc"/><circle cx="200" cy="160" r="17" fill="${K}"/><path d="M192 166h16l7 38h-30z" fill="${K}"/>`],
  ['#6B5420', `<path d="M200 150L-60-60H60ZM200 150L140-60H260ZM200 150L340-60H460ZM200 150L460 90V210ZM200 150L-60 90V210ZM200 150L-60 360H60ZM200 150L140 360H260ZM200 150L340 360H460Z" fill="#86692a"/><circle cx="200" cy="150" r="92" fill="${K}"/><circle cx="200" cy="150" r="84" fill="#5B6E92"/><circle cx="200" cy="150" r="62" fill="#40506F"/><g transform="translate(200 150)"><g class="turn">${ring(5, 48, (x, y) => `<path d="M0 0L${x} ${y}" stroke="${G}" stroke-width="10" stroke-linecap="round"/>`)}</g><circle r="30" fill="${K}"/><g transform="scale(.42)">${brain()}</g></g>`] ];
export const scene = i => svg('0 0 400 300', `<rect width="400" height="300" fill="${SC[i][0]}"/>${SC[i][1]}`, 'preserveAspectRatio="xMidYMid slice"');
export const sceneColour = i => SC[i][0];

// 24-unit category marks, single colour.
const IC = {
  geography: '<path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>',
  history: '<path d="M12 2L2 8v2h20V8zM4 11h3v7H4zm6.500 0h3v7h-3zm6.500 0h3v7h-3zM2 19h20v3H2z"/>',
  science: '<path d="M9 2h6v2h-1v5l6 11c1 1 0 2-1 2H5c-1 0-2-1-1-2l6-11V4H9zM8.500 15h7L13 10.500h-2z"/>',
  sport: '<path d="M6 2h12v3h4c0 5-2 7-5 8-1 2-2 3-3 3v3h3v3H7v-3h3v-3c-1 0-2-1-3-3-3-1-5-3-5-8h4zm0 5H4c0 2 1 3 2 4zm12 0v4c1-1 2-2 2-4z"/>',
  screen: '<path d="M2 8l19-5 1 3L6 10h16v12H2zM6 12v3h3v-3zm5 0v3h3v-3zm5 0v3h3v-3z"/>',
  music: '<path d="M8 4l13-2v14a3.500 3.500 0 1 1-3-3.400V7l-7 1v11a3.500 3.500 0 1 1-3-3.400z"/>',
  food: '<path d="M5 2h2v7h1V2h2v9c0 1-1 2-2 2v9H6v-9c-1 0-2-1-2-2V2zm10 0c3 0 5 4 5 8 0 2-1 4-3 4v8h-3V2z"/>',
  nature: '<path d="M21 2C9 2 3 7 3 14c0 2 .5 3 1 4l-2 3 2 1 2-3c9 2 15-4 15-17zM7 16c2-5 5-8 9-10-3 3-6 6-7 11z"/>',
  space: '<path d="M12 6a6 6 0 0 1 6 5c3-2 4-4 3.500-5S18 5 15 6a7 7 0 0 0-3 0zM6 12a6 6 0 0 0 9 5.200C9 20 3 21 2 19s2-5 4-7zm6-6a6 6 0 0 0-5.500 8C11 13 15 10.500 17.500 9.500A6 6 0 0 0 12 6zm-2 11.700a6 6 0 0 0 8-6c-2 2-5 4.500-8 6z"/>',
  news: '<path d="M2 3h16v14h2V7h2v12c0 1-1 2-2 2H4c-1 0-2-1-2-2zm3 3v5h5V6zm7 0v2h4V6zm0 3v2h4V9zm-7 4v2h11v-2zm0 3v2h11v-2z"/>',
  arts: '<path d="M2 4c4-1 7 0 9 2v15c-2-2-5-3-9-2zm20 0c-4-1-7 0-9 2v15c2-2 5-3 9-2z"/>' };
export const catIcon = c => svg('0 0 24 24', IC[c], 'class="ci" fill="currentColor"');

// Power card pictures, 100 x 100, drawn to be cropped by the card edge.
const agent = (x, f) => `<path d="M${x - 26} 100c0-34 52-34 52 0z" fill="${f}"/><circle cx="${x}" cy="54" r="15" fill="${C}"/><path d="M${x - 24} 46h48l-9-6-3-15H${x - 12}l-3 15z" fill="${f}"/>`;
const PA = {
  insideman: `<rect x="30" y="14" width="46" height="90" fill="${K}"/><path d="M42 14h34v90H42z" fill="${G}"/>${agent(56, K)}<path d="M8 104V14h22v90z" fill="${C}"/><circle cx="24" cy="60" r="4" fill="${K}"/>`,
  cleanslate: `<rect x="16" y="22" width="68" height="60" fill="${K}"/><path d="M26 40h26M26 54h40" stroke="${C}" stroke-width="5" stroke-dasharray="7 5"/><path d="M44 66L76 34l16 14-32 32H50z" fill="${R}"/><path d="M44 66l10-10 16 14-10 10H50z" fill="${C}"/>`,
  safecracker: `<circle cx="50" cy="52" r="38" fill="${K}"/><circle cx="50" cy="52" r="24" fill="${C}"/><path d="M50 52V32" stroke="${R}" stroke-width="6"/>${ring(12, 31, (x, y) => `<circle cx="${50 + +x}" cy="${52 + +y}" r="2.500" fill="${G}"/>`)}<path d="M50 52C80 60 60 96 100 88" stroke="${G}" stroke-width="5" fill="none"/><circle cx="50" cy="52" r="8" fill="${K}"/>`,
  insurance: `<path d="M50 10C30 10 14 26 12 46h76C86 26 70 10 50 10z" fill="${K}"/><path d="M50 10C40 18 36 32 36 46h28c0-14-4-28-14-36z" fill="${R}"/><path d="M50 46v34c0 12 16 12 16 0" stroke="${K}" stroke-width="6" fill="none"/><path d="M22 66l8 22H12zM82 62l8 22H72z" fill="${G}"/>`,
  jack: `<path d="M14 36L30 18 44 40 50 10 56 40 70 18 86 36 74 62H26z" fill="${K}"/><g fill="${G}"><circle cx="14" cy="36" r="6"/><circle cx="50" cy="10" r="6"/><circle cx="86" cy="36" r="6"/></g><path d="M28 62h44l-6 30H34z" fill="${C}"/><path d="M36 72h8M56 72h8M40 82q10 8 20 0" stroke="${K}" stroke-width="4" fill="none"/>`,
  doubleagent: `${agent(68, '#5d43a0')}${agent(34, K)}<path d="M22 54h24" stroke="${K}" stroke-width="7"/>`,
  specialist: `<circle cx="50" cy="50" r="40" fill="${K}"/><circle cx="50" cy="50" r="28" fill="${C}"/><circle cx="50" cy="50" r="16" fill="${R}"/><circle cx="50" cy="50" r="5" fill="${K}"/><path d="M50 50L92 10" stroke="${G}" stroke-width="6"/><path d="M80 10l14-6 2 14-10 4z" fill="${G}"/>`,
  laststand: `<path d="M22 100L30 60h40l8 40z" fill="${K}"/><rect x="40" y="34" width="20" height="30" fill="${C}"/><path class="blink" d="M50 2c18 18 11 32 0 32S32 20 50 2z" fill="${R}"/><path d="M50 16c8 8 5 16 0 16s-8-8 0-16z" fill="${G}"/>`,
  secondchance: `<path d="M50 8L86 20v28c0 24-18 38-36 46C32 86 14 72 14 48V20z" fill="${K}"/><path d="M34 50a16 16 0 1 1 6 13" fill="none" stroke="${G}" stroke-width="8"/><path d="M22 42h24L34 60z" fill="${G}"/>`,
  extralife: `<path d="M50 88C10 62 8 40 18 28s26-8 32 6c6-14 22-18 32-6s8 34-32 60z" fill="${K}"/><path d="M44 36h12v12h12v12H56v12H44V60H32V48h12z" fill="${G}"/>`,
  risktaker: `<rect x="10" y="34" width="50" height="50" fill="${K}" transform="rotate(-12 35 59)"/><rect x="48" y="16" width="42" height="42" fill="${C}" transform="rotate(14 69 37)"/><g fill="${G}"><circle cx="22" cy="50" r="5"/><circle cx="36" cy="59" r="5"/><circle cx="49" cy="70" r="5"/></g><g fill="${R}"><circle cx="60" cy="26" r="4.500"/><circle cx="80" cy="31" r="4.500"/><circle cx="57" cy="44" r="4.500"/><circle cx="76" cy="49" r="4.500"/></g>`,
  compound: `<path d="M12 90h16V68H12zM34 90h16V52H34zM56 90h16V34H56zM78 90h16V12H78z" fill="${K}"/><path d="M10 56L40 36l18-14 26-18" stroke="${R}" stroke-width="6" fill="none"/><path d="M68 2h20v20z" fill="${R}"/>` };
export const powerArt = id => svg('0 0 100 100', PA[id], 'class="pa"');
