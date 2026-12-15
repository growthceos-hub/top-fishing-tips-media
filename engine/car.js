// Generador de carruseles de Tino (1080x1350). Uso: node car.js <datos.js> <outDir> [id...]
const fs = require('fs'), path = require('path');
const { fisherman } = require('./character');
const { icon } = require('./icons');
const W = 1080, H = 1350, L = '#1E2A36';
const FONT = 'file://' + path.join(__dirname, 'fonts/Fredoka.ttf');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function textW(s, size) {
  let w = 0;
  for (const ch of s) {
    if (ch === ' ') w += .27; else if ('MW'.includes(ch)) w += .82; else if ('IJ1!.,:;¡·'.includes(ch)) w += .32;
    else if (ch === ch.toUpperCase() && /[A-ZÁÉÍÓÚÑÜ0-9¿?€]/.test(ch)) w += .64; else if ('mw'.includes(ch)) w += .78;
    else if ('ilj'.includes(ch)) w += .26; else w += .53;
  }
  return w * size;
}
const fit = (s, base, maxW) => Math.min(base, base * maxW / textW(s, base));
function T(s, x, y, size, o = {}) {
  const { fill = '#fff', stroke = L, sw = 0, anchor = 'middle', weight = 700 } = o;
  return `<text x="${x}" y="${y}" font-size="${size.toFixed(1)}" font-family="Fredoka" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}" ${sw ? `stroke="${stroke}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round"` : ''}>${esc(s)}</text>`;
}
// parte texto en líneas que quepan en maxW
function wrap(s, size, maxW) {
  const out = []; let cur = '';
  for (const w of s.split(' ')) { const t = cur ? cur + ' ' + w : w; if (textW(t, size) > maxW && cur) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur); return out;
}
const THEMES = {
  day: ['#5BBEEC', '#BfE6F8', '#2A90CC', '#1767A6'],
  sunset: ['#FF9A6B', '#FFD79A', '#2A90CC', '#1767A6'],
  night: ['#0F1E3D', '#34508A', '#173761', '#0C2244'],
  dawn: ['#F7A98B', '#FDE3B5', '#3D8DBF', '#1F5F94'],
  winter: ['#7FB2D9', '#E3F1FA', '#3D7FB0', '#1F5784'],
  xmas: ['#B8242F', '#E85A4F', '#1F6E4A', '#134A31'],
};
function bg(th) {
  const [a, b, c, d] = THEMES[th] || THEMES.day;
  let s = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>
  <filter id="sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#0B2A40" flood-opacity=".28"/></filter></defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>`;
  if (th === 'night') for (let i = 0; i < 40; i++) s += `<circle cx="${(i * 263) % W}" cy="${(i * 137) % 1000}" r="${2 + i % 3}" fill="#FFF3B0" opacity=".7"/>`;
  if (th === 'xmas' || th === 'winter') for (let i = 0; i < 45; i++) s += `<circle cx="${(i * 197) % W}" cy="${(i * 311) % 1100}" r="${4 + i % 4}" fill="#fff" opacity=".55"/>`;
  else s += `<g fill="#fff" opacity=".85"><ellipse cx="190" cy="140" rx="120" ry="38"/><circle cx="150" cy="118" r="48"/><circle cx="215" cy="100" r="58"/><ellipse cx="880" cy="230" rx="100" ry="30"/></g>`;
  s += `<path d="M0,1120 Q270,1095 540,1115 T1080,1105 L1080,${H} L0,${H} Z" fill="url(#sea)"/>`;
  for (let i = 0; i < 3; i++) s += `<path d="M-50,${1170 + i * 60} Q220,${1150 + i * 60} 490,${1170 + i * 60} T1030,${1170 + i * 60} T1570,${1170 + i * 60}" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="9"/>`;
  return s;
}
const handle = () => `<rect x="340" y="1270" width="400" height="58" rx="29" fill="#0B2A40" fill-opacity=".55"/>` + T('@top.fishing.tips', 540, 1311, 32);
const dots = (i, n) => Array.from({ length: n }, (_, k) => `<circle cx="${540 + (k - (n - 1) / 2) * 28}" cy="1235" r="${k === i ? 10 : 7}" fill="${k === i ? L : '#fff'}" opacity="${k === i ? 1 : .8}"/>`).join('');
const tino = (x, y, k, p = {}) => `<g transform="translate(${x},${y}) scale(${k})">${fisherman({ smile: 1.4, ...p })}</g>`;

function cover(c, n) {
  const lines = c.hook; // [{t, y?:bool}] y = amarillo
  let s = bg(c.theme), y = 175;
  const sizes = lines.map(l => fit(l.t, l.big ? 150 : 112, 960));
  lines.forEach((l, i) => { y += sizes[i] * (i ? 1.02 : .55); s += T(l.t, 540, y, sizes[i], { fill: l.y ? '#FFC93C' : '#fff', sw: l.y ? 24 : 18 }); });
  if (c.coverIcon) s += `<g transform="translate(${c.coverIconX || 770},${Math.max(y + 290, 760)}) scale(${c.coverIconK || .95})" filter="url(#sh)">${icon(c.coverIcon)}</g>`;
  if (c.tag) { const tw = textW(c.tag, 40) + 70; s += `<g transform="rotate(-4,540,${y + 60})"><rect x="${540 - tw / 2}" y="${y + 22}" width="${tw}" height="72" rx="36" fill="#E4572E" stroke="${L}" stroke-width="6"/>${T(c.tag, 540, y + 72, 40)}</g>`; }
  s += tino(150, 830, .62, { armL: 150, point: true });
  s += `<rect x="770" y="1130" width="250" height="72" rx="36" fill="${L}"/>` + T('DESLIZA →', 895, 1179, 36);
  return s + handle();
}
function itemSlide(c, it, i, n) {
  let s = bg(c.theme);
  const rows = it.rows, top = 150, cardH = 150 + rows.length * 260 + (it.note ? 70 : 0);
  s += `<rect x="70" y="${top}" width="940" height="${cardH}" rx="48" fill="#FFFDF7" stroke="${L}" stroke-width="9" filter="url(#sh)"/>`;
  if (it.num != null) s += `<circle cx="140" cy="${top + 10}" r="68" fill="#FFC93C" stroke="${L}" stroke-width="9"/>` + T(String(it.num), 140, top + 42, 92, { fill: L });
  const ts = fit(it.title, 70, it.num != null ? 720 : 840);
  s += T(it.title, it.num != null ? 590 : 540, top + 100, ts, { fill: L });
  rows.forEach((r, k) => {
    const ry = top + 170 + k * 260;
    if (r.icon) s += `<g transform="translate(215,${ry + 105}) scale(${r.k ? r.k * 1.25 : .62})">${icon(r.icon)}</g>`;
    else if (r.big) s += T(r.big, 215, ry + 135, fit(r.big, 92, 250), { fill: r.bigFill || '#E4572E' });
    const x = 375, bs = fit(r.b, 58, 600);
    s += T(r.b, x, ry + 80, bs, { fill: L, anchor: 'start' });
    wrap(r.s, 41, 600).slice(0, 2).forEach((ln, j) => { s += T(ln, x, ry + 138 + j * 50, 41, { fill: '#1F7A86', anchor: 'start', weight: 600 }); });
    if (k < rows.length - 1) s += `<line x1="130" y1="${ry + 245}" x2="950" y2="${ry + 245}" stroke="#E6E1D3" stroke-width="4"/>`;
  });
  if (it.note) s += T(it.note, 540, top + cardH - 45, fit(it.note, 38, 860), { fill: '#E4572E' });
  const tinoY = Math.max(top + cardH + 20, 900);
  if (tinoY < 1000) s += tino(790, tinoY - 10, .46, { armL: 150 });
  s += dots(i, n);
  return s + handle();
}
function finalSlide(c, i, n) {
  let s = bg(c.theme);
  const fl = wrap(c.final.text, 44, 840), by = 320 + fl.length * 56 + 60;
  s += `<rect x="70" y="130" width="940" height="${by + 170 - 130}" rx="48" fill="#FFFDF7" stroke="${L}" stroke-width="9" filter="url(#sh)"/>`;
  s += T(c.final.title, 540, 240, fit(c.final.title, 70, 860), { fill: L });
  fl.forEach((ln, j) => { s += T(ln, 540, 320 + j * 56, 44, { fill: '#1F7A86', weight: 600 }); });
  const bt = [['GUÁRDALO', 'para tu próxima salida', 'bookmark'], ['COMPÁRTELO', c.final.share || 'con tu compañero de pesca', 'fish']];
  bt.forEach(([a, b, ic], k) => {
    const y = by + k * 100;
    s += `<g transform="translate(190,${y}) scale(.26)">${icon(ic)}</g>` + T(a, 260, y + 14, 46, { fill: '#E4572E', anchor: 'start' }) + T(b, 260 + textW(a, 46) + 18, y + 14, fit(b, 34, 960 - 260 - textW(a, 46) - 18), { fill: L, anchor: 'start', weight: 600 });
  });
  s += tino(300, Math.max(760, by + 230), .62, { armL: 150, point: true });
  s += `<rect x="600" y="900" width="420" height="96" rx="48" fill="#FFC93C" stroke="${L}" stroke-width="7"/>` + T('SÍGUEME', 810, 965, 52, { fill: L });
  s += dots(i, n);
  return s + handle();
}
function slides(c) {
  const n = c.items.length + 2, out = [cover(c, n)];
  c.items.forEach((it, k) => out.push(itemSlide(c, it, k + 1, n)));
  out.push(finalSlide(c, n - 1, n));
  return out;
}
async function main() {
  const [, , dataFile, outDir, ...ids] = process.argv;
  const data = require(path.resolve(dataFile));
  fs.mkdirSync(outDir, { recursive: true });
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: W, height: H } });
  const htmlFile = path.join(__dirname, '_car.html');
  fs.writeFileSync(htmlFile, `<html><head><style>@font-face{font-family:Fredoka;src:url('${FONT}');font-weight:300 700}html,body{margin:0}#r{width:${W}px;height:${H}px}</style></head><body><div id="r"></div></body></html>`);
  await p.goto('file://' + htmlFile); await p.evaluate(() => document.fonts.load('700 50px Fredoka'));
  for (const c of data.filter(c => !ids.length || ids.includes(c.id))) {
    const ss = slides(c);
    for (let k = 0; k < ss.length; k++) {
      await p.evaluate(s => document.getElementById('r').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">${s}</svg>`, ss[k]);
      await p.screenshot({ path: `${outDir}/${c.id}_0${k + 1}.jpg`, type: 'jpeg', quality: 90 });
    }
    console.log('OK', c.id, ss.length);
  }
  await browser.close();
}
main().catch(e => { console.error(e); process.exit(1); });
