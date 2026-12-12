// Motor de reels de Tino (reconstruido dic-2026).
// Uso: node render.js <reelsFile> <id> <voice.mp3> <words.json> <out.mp4> [--still t1,t2,...]
const fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process');
const { fisherman } = require('./character');
const { icon } = require('./icons');
const W = 1080, H = 1920, FPS = 30, L = '#1E2A36';
const FONT = 'file://' + path.join(__dirname, 'fonts/Fredoka.ttf');

// ---------- utilidades ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const easeOut = x => 1 - Math.pow(1 - clamp(x), 3);
const easeBack = x => { x = clamp(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ ]/g, '');
// ancho aproximado de Fredoka bold
function textW(s, size) {
  let w = 0;
  for (const ch of s) {
    if (ch === ' ') w += .27; else if ('MW'.includes(ch)) w += .82; else if ('IJ1!.,:;¡'.includes(ch)) w += .32;
    else if (ch === ch.toUpperCase() && /[A-ZÁÉÍÓÚÑÜ0-9¿?]/.test(ch)) w += .64; else if ('mw'.includes(ch)) w += .78;
    else if ('ilj'.includes(ch)) w += .26; else w += .53;
  }
  return w * size;
}
function T(s, x, y, size, o = {}) {
  const { fill = '#fff', stroke = L, sw = 0, anchor = 'middle', weight = 700, extra = '' } = o;
  return `<text x="${x}" y="${y}" font-size="${size}" font-family="Fredoka" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}" ${sw ? `stroke="${stroke}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round"` : ''} ${extra}>${esc(s)}</text>`;
}
function fitSize(s, base, maxW) { const w = textW(s, base); return w > maxW ? base * maxW / w : base; }
function wrap2(s, size, maxW) {
  if (textW(s, size) <= maxW) return [s];
  const ws = s.split(' '); let best = null;
  for (let i = 1; i < ws.length; i++) {
    const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' ');
    const m = Math.max(textW(a, size), textW(b, size));
    if (!best || m < best.m) best = { m, l: [a, b] };
  }
  return best ? best.l : [s];
}

// ---------- temas ----------
const THEMES = {
  day: { sky: ['#5BBEEC', '#A9DEF6'], sea: ['#2A90CC', '#1767A6'], sun: '#FFF1A6', halo: 'rgba(255,241,166,.35)', sunPos: [880, 240], cloud: '#FFFFFF', rock: ['#6D7A8A', '#5A6676'], kind: 'sea' },
  dawn: { sky: ['#F7A98B', '#FDE3B5'], sea: ['#3D8DBF', '#1F5F94'], sun: '#FFE08A', halo: 'rgba(255,214,140,.45)', sunPos: [820, 1150], cloud: '#FFE9E0', rock: ['#6D6F86', '#585A70'], kind: 'sea' },
  sunset: { sky: ['#5A4A8C', '#F59A6B'], sea: ['#3B5F99', '#22406E'], sun: '#FFB45C', halo: 'rgba(255,170,90,.45)', sunPos: [300, 1180], cloud: '#F7C4B6', rock: ['#4E4A66', '#3E3A55'], kind: 'sea' },
  night: { sky: ['#0F1E3D', '#2A3F6E'], sea: ['#173761', '#0C2244'], sun: '#FFF3B0', halo: 'rgba(255,243,176,.18)', sunPos: [860, 260], cloud: '#3A4E7A', rock: ['#3A4458', '#2C3445'], kind: 'sea', moon: true },
  river: { sky: ['#6CC6EE', '#C2E8F7'], sea: ['#3C9C9A', '#2A7472'], sun: '#FFF1A6', halo: 'rgba(255,241,166,.35)', sunPos: [880, 240], cloud: '#FFFFFF', rock: ['#5E9E4A', '#4C8A3A'], kind: 'river' },
};

function defs(th) {
  return `<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${th.sky[0]}"/><stop offset="1" stop-color="${th.sky[1]}"/></linearGradient>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${th.sea[0]}"/><stop offset="1" stop-color="${th.sea[1]}"/></linearGradient>
  <filter id="sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#0B2A40" flood-opacity=".28"/></filter>
  </defs>`;
}
function cloud(x, y, s, c) {
  return `<g transform="translate(${x},${y}) scale(${s})" fill="${c}"><ellipse cx="0" cy="20" rx="110" ry="38"/><circle cx="-40" cy="0" r="46"/><circle cx="20" cy="-18" r="58"/><circle cx="70" cy="8" r="40"/></g>`;
}
function bird(x, y, s, t) {
  const f = Math.sin(t * 7 + x) * 8;
  return `<path transform="translate(${x},${y}) scale(${s})" d="M-30,${f} Q-15,-12 0,4 Q15,-12 30,${f}" fill="none" stroke="${L}" stroke-width="5" stroke-linecap="round"/>`;
}
function background(th, t, rays) {
  const [sx, sy] = th.sunPos;
  let s = defs(th) + `<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
  if (th.moon) for (let i = 0; i < 40; i++) { const x = (i * 263) % W, y = (i * 137) % 1150; s += `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="#FFF3B0" opacity="${.4 + .5 * Math.abs(Math.sin(t * 1.5 + i))}"/>`; }
  if (rays > 0) {
    let r = '';
    for (let i = 0; i < 18; i++) { const a = i * 20 + t * 6; r += `<path d="M0,0 L${Math.cos((a - 4) * Math.PI / 180) * 2400},${Math.sin((a - 4) * Math.PI / 180) * 2400} L${Math.cos((a + 4) * Math.PI / 180) * 2400},${Math.sin((a + 4) * Math.PI / 180) * 2400} Z"/>`; }
    s += `<g transform="translate(540,620)" fill="#fff" opacity="${.16 * rays}">${r}</g>`;
  }
  s += `<circle cx="${sx}" cy="${sy}" r="150" fill="${th.halo}"/><circle cx="${sx}" cy="${sy}" r="90" fill="${th.sun}"/>`;
  if (th.moon) s += `<circle cx="${sx + 30}" cy="${sy - 20}" r="78" fill="${th.sky[0]}"/>`;
  const cl = [[120, 330, 1.0], [880, 470, 1.0], [560, 190, .9], [760, 750, 1.0], [60, 610, .9]];
  cl.forEach(([x, y, k], i) => { const xx = ((x + t * (8 + i * 3)) % (W + 300)) - 100; s += cloud(xx, y, k, th.cloud); });
  s += bird((200 + t * 25) % (W + 200) - 100, 580, 1, t) + bird((820 + t * 18) % (W + 200) - 100, 530, .8, t);
  // agua
  const horizon = 1290;
  if (th.kind === 'river') {
    s += `<path d="M0,1180 Q270,1130 540,1170 T1080,1150 L1080,1320 L0,1320 Z" fill="#7BC25A" stroke="${L}" stroke-width="7"/>`;
    for (const [x, y, k] of [[90, 1130, 1], [260, 1110, .8], [860, 1100, 1.1], [1010, 1130, .85]]) s += tree(x, y, k);
    s += `<rect y="${horizon}" width="${W}" height="${H - horizon}" fill="url(#sea)"/>`;
  } else {
    s += `<rect y="${horizon}" width="${W}" height="${H - horizon}" fill="url(#sea)"/>`;
  }
  for (let i = 0; i < 6; i++) {
    const y = horizon + 60 + i * 110, off = Math.sin(t * .9 + i) * 30;
    s += `<path d="M${-100 + off},${y} Q${170 + off},${y - 22} ${440 + off},${y} T${980 + off},${y} T${1520 + off},${y}" fill="none" stroke="#fff" stroke-opacity=".10" stroke-width="10"/>`;
  }
  if (th.kind === 'river') {
    s += reeds(30, 1500, t) + reeds(1000, 1480, t + 1);
  } else {
    s += `<path d="M-10,1495 L-10,1260 Q-10,1185 130,1185 Q285,1190 290,1330 L285,1495 Z" fill="${th.rock[0]}" stroke="${L}" stroke-width="8"/>
      <path d="M40,1250 Q100,1195 210,1230" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="14" stroke-linecap="round"/>
      <path d="M1090,1495 L1090,1290 Q1040,1230 950,1230 Q825,1235 822,1380 L850,1495 Z" fill="${th.rock[1]}" stroke="${L}" stroke-width="8"/>`;
    for (let i = 0; i < 6; i++) {
      const base = i < 3 ? 300 : 850, ph = (t * .35 + i * .37) % 1, x = base + Math.sin(t * 2 + i) * 14 + (i % 3) * 18, y = 1330 - ph * 170;
      s += `<circle cx="${x}" cy="${y}" r="${8 + (i % 3) * 6}" fill="#fff" opacity="${.85 * (1 - ph)}"/>`;
    }
  }
  return s;
}
function tree(x, y, k) {
  return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-12" y="-10" width="24" height="70" fill="#8A5A3A" stroke="${L}" stroke-width="6"/>
  <circle cx="0" cy="-60" r="62" fill="#4FA34A" stroke="${L}" stroke-width="7"/><circle cx="-38" cy="-30" r="40" fill="#5DB556" stroke="${L}" stroke-width="7"/><circle cx="38" cy="-28" r="42" fill="#4FA34A" stroke="${L}" stroke-width="7"/></g>`;
}
function reeds(x, y, t) {
  let s = '';
  for (let i = 0; i < 5; i++) { const sw = Math.sin(t * 1.4 + i) * 8, xx = x + (i - 2) * 22; s += `<path d="M${xx},${y + 120} Q${xx + sw / 2},${y} ${xx + sw},${y - 80 - i * 12}" fill="none" stroke="#3C7A2E" stroke-width="9" stroke-linecap="round"/><rect x="${xx + sw - 9}" y="${y - 120 - i * 12}" width="18" height="50" rx="9" fill="#8A5A3A" stroke="${L}" stroke-width="5"/>`; }
  return s;
}

// ---------- capas UI ----------
function progress(p) { return `<rect width="${W}" height="12" fill="#4F8FB8"/><rect width="${W * clamp(p)}" height="12" fill="#FFC93C"/>`; }
function handlePill() { return `<rect x="350" y="214" width="380" height="64" rx="32" fill="#3E6A8C" fill-opacity=".62"/>` + T('@top.fishing.tips', 540, 262, 36); }

function hookLayer(seg, lt, out) {
  // lt: tiempo local desde el inicio del hook; out: 0..1 salida
  const lines = seg.lines, sizes = [];
  const base3 = [96, 160, 96], ys = lines.length === 3 ? [470, 640, 770] : [520, 690];
  lines.forEach((l, i) => sizes.push(fitSize(l, lines.length === 3 ? base3[i] : (i === 0 ? 110 : 150), 920)));
  let s = `<g opacity="${1 - out}" transform="translate(540,0) scale(${1 + out * .15}) translate(-540,0)">`;
  lines.forEach((l, i) => {
    const k = easeBack((lt - .05 - i * .22) / .38), big = (lines.length === 3 && i === 1) || (lines.length === 2 && i === 1);
    if (k <= 0) return;
    const wob = big ? Math.sin(lt * 3) * 1.5 : 0;
    s += `<g transform="translate(540,${ys[i] - sizes[i] * .35}) rotate(${wob}) scale(${k}) translate(-540,${-(ys[i] - sizes[i] * .35)})">` + T(l, 540, ys[i], sizes[i], { fill: big ? '#FFC93C' : '#fff', sw: big ? 26 : 18 }) + '</g>';
  });
  const by = 880;
  const kb = easeBack((lt - .85) / .35);
  if (seg.badge && kb > 0) {
    const bs = fitSize(seg.badge, 52, 640), bw = textW(seg.badge, bs) + 110;
    s += `<g transform="translate(540,${by}) scale(${kb})"><rect x="${-bw / 2}" y="-48" width="${bw}" height="96" rx="48" fill="#FF7A35" stroke="${L}" stroke-width="8"/>${T(seg.badge, 0, bs * .36, bs)}</g>`;
  }
  const ki = easeBack((lt - 1.1) / .45);
  if (seg.icon && ki > 0) {
    const bob = Math.sin(lt * 2.6) * 10;
    s += `<g transform="translate(540,${by + 170 + bob}) scale(${.85 * ki}) rotate(${Math.sin(lt * 1.8) * 4})">${icon(seg.icon, seg.args)}</g>`;
  }
  return s + '</g>';
}
function card(inner, k, out) {
  // entra desde la derecha con giro, sale hacia la izquierda
  const x = (1 - easeOut(k)) * 1100 - easeOut(out) * 1150, r = (1 - easeOut(k)) * 8 - out * 8;
  const op = clamp(k * 3) * (1 - clamp(out * 1.2 - .2));
  return `<g opacity="${op}" transform="translate(${x},0) rotate(${r},540,650)"><g filter="url(#sh)"><rect x="70" y="330" width="940" height="640" rx="56" fill="#FFFDF7" stroke="${L}" stroke-width="9"/></g>${inner}</g>`;
}
function tipLayer(seg, lt, out) {
  const k = clamp(lt / .42);
  let inner = '';
  const titleLines = wrap2(seg.title, 74, 760), ts = titleLines.length > 1 ? fitSize(titleLines.reduce((a, b) => textW(a, 66) > textW(b, 66) ? a : b), 66, 760) : fitSize(seg.title, 74, 760);
  titleLines.forEach((l, i) => inner += T(l, 575, (titleLines.length > 1 ? 410 : 445) + i * ts * 1.02, ts, { fill: L }));
  const iy = titleLines.length > 1 ? 690 : 665, isc = titleLines.length > 1 ? .9 : 1;
  const bob = Math.sin(lt * 2.4) * 9, ik = easeBack((lt - .25) / .45);
  if (seg.icon && ik > 0) inner += `<g transform="translate(540,${iy + bob}) scale(${1.12 * isc * ik}) rotate(${Math.sin(lt * 1.7) * 3})">${icon(seg.icon, seg.args)}</g>`;
  if (seg.sub) inner += T(seg.sub, 540, 925, fitSize(seg.sub, 48, 820), { fill: '#1F7A86' });
  const nk = easeBack((lt - .15) / .35);
  if (nk > 0) inner += `<g transform="translate(118,328) scale(${nk})"><circle r="74" fill="#FFC93C" stroke="${L}" stroke-width="9"/>${T(seg.n, 0, 34, 96, { fill: L })}</g>`;
  return card(inner, k, out);
}
function ctaLayer(seg, lt) {
  const k = clamp(lt / .45);
  let inner = T(seg.title || '¿TE HA SERVIDO?', 540, 450, 70, { fill: L });
  const pk = easeBack((lt - .3) / .4), pulse = 1 + Math.sin(lt * 5) * .03;
  inner += `<g transform="translate(540,640) scale(${pk * pulse})"><rect x="-200" y="-68" width="400" height="136" rx="68" fill="#E4572E" stroke="${L}" stroke-width="9"/>${T('SÍGUEME', 0, 26, 74)}</g>`;
  inner += `<g transform="translate(540,${790 + Math.sin(lt * 3) * 6}) scale(${easeBack((lt - .55) / .4)})">${icon('bookmark')}</g>`;
  inner += T('@top.fishing.tips', 540, 915, 54, { fill: '#1F7A86' });
  return card(inner, k, 0);
}

// ---------- subtítulos ----------
function chunks(words, segStarts) {
  const out = []; let cur = [];
  const flush = () => { if (cur.length) out.push(cur); cur = []; };
  words.forEach((w, i) => {
    if (segStarts.has(i)) flush();
    cur.push({ ...w, i });
    const len = cur.map(x => x.text).join(' ').length;
    if (cur.length >= 3 || len >= 15 || /[.,:;?!]$/.test(w.text)) flush();
  });
  flush();
  return out;
}
function subLayer(ch, t) {
  if (!ch) return '';
  const k = easeBack((t - ch[0].start + .02) / .16);
  const words = ch.map(w => w.text.replace(/[.,:;]$/, '').toLowerCase());
  const size = fitSize(words.join(' '), 86, 900);
  const total = textW(words.join(' '), size);
  let s = `<text x="540" y="1090" font-size="${size}" font-family="Fredoka" font-weight="700" text-anchor="middle" stroke="${L}" stroke-width="18" paint-order="stroke" stroke-linejoin="round">`;
  ch.forEach((w, j) => {
    const active = t >= w.start - .03 && (j === ch.length - 1 || t < ch[j + 1].start - .03);
    s += `<tspan fill="${active ? '#FFC93C' : '#fff'}">${esc(words[j])}${j < ch.length - 1 ? ' ' : ''}</tspan>`;
  });
  s += '</text>';
  return `<g transform="translate(540,1060) scale(${.6 + .4 * k}) translate(-540,-1060)">${s}</g>`;
}

// ---------- audio ----------
function audioEnvelope(file) {
  const buf = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
  const n = buf.length / 2, per = 16000 / FPS, frames = Math.ceil(n / per), env = new Float32Array(frames);
  for (let f = 0; f < frames; f++) { let s = 0, c = 0; for (let i = Math.floor(f * per); i < Math.min(n, Math.floor((f + 1) * per)); i++) { const v = buf.readInt16LE(i * 2) / 32768; s += v * v; c++; } env[f] = Math.sqrt(s / Math.max(1, c)); }
  const sorted = Array.from(env).sort((a, b) => a - b), p95 = sorted[Math.floor(sorted.length * .95)] || 1;
  const m = new Float32Array(frames); let prev = 0;
  for (let f = 0; f < frames; f++) { const v = clamp((env[f] / p95 - .08) * 1.25); prev = v > prev ? v : prev * .55 + v * .45; m[f] = prev; }
  return { mouth: m, dur: n / 16000 };
}

// ---------- timeline ----------
function buildTimeline(reel, words) {
  const nw = words.map(w => norm(w.text));
  let from = 0;
  const segs = reel.segs.map((sg, si) => {
    const toks = norm(sg.at).split(' ').filter(Boolean);
    let idx = -1;
    for (let i = from; i < nw.length && idx < 0; i++) if (toks.every((tk, j) => nw[i + j] === tk)) idx = i;
    if (idx < 0) throw new Error(`No encuentro "${sg.at}" en la transcripción (${reel.id})`);
    from = idx + 1;
    return { ...sg, wi: idx, start: si === 0 ? 0 : Math.max(0, words[idx].start - .12) };
  });
  return segs;
}

function frameSVG(ctx, t) {
  const { reel, th, segs, chs, env, dur } = ctx;
  let si = 0; for (let i = 0; i < segs.length; i++) if (t >= segs[i].start) si = i;
  const seg = segs[si], next = segs[si + 1], lt = t - seg.start;
  const outT = next ? clamp((t - (next.start - .28)) / .28) : 0;
  const f = Math.min(env.mouth.length - 1, Math.floor(t * FPS));
  const mouth = t < env.dur ? env.mouth[f] : 0;
  const blinkPh = (t + 0.7) % 3.6, blink = blinkPh < .13 ? Math.sin(blinkPh / .13 * Math.PI) : 0;
  const isHook = seg.kind === 'hook', isCta = seg.kind === 'cta';
  const point = isHook && lt > .2 && lt < 2.6 || isCta;
  const armL = point ? 145 + Math.sin(t * 4) * 4 : 18 + Math.sin(t * 2.2) * 6 * (mouth > .1 ? 1 : .3);
  const armR = -22 + Math.sin(t * 1.7) * 3;
  const bob = Math.sin(t * 2.4) * 4 + mouth * 5, tilt = Math.sin(t * 1.3) * 1.5;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`;
  s += background(th, t, isHook ? 1 - outT : 0);
  s += handlePill();
  if (isHook) s += hookLayer(seg, lt, outT);
  else if (seg.kind === 'tip') s += tipLayer(seg, lt, outT);
  else if (isCta) s += ctaLayer(seg, lt);
  if (!isHook && !isCta) { const ch = chs.find((c, i) => t >= c[0].start - .05 && (i === chs.length - 1 || t < chs[i + 1][0].start - .05) && t < c[c.length - 1].end + .6); s += subLayer(ch, t); }
  s += `<g transform="translate(160,${1175 + bob}) scale(1.25) rotate(${tilt},300,700)">${fisherman({ mouth, blink, brow: mouth * .6 + (isHook ? .4 : 0), armL, armR, point, smile: 1.4 })}</g>`;
  s += progress(t / dur);
  return s + '</svg>';
}

async function main() {
  const [reelsFile, id, voice, wordsFile, out, ...rest] = process.argv.slice(2);
  const mod = require(path.resolve(reelsFile)); const list = Object.values(mod).find(Array.isArray);
  const reel = list.find(r => r.id === id); if (!reel) throw new Error('No existe ' + id);
  const words = JSON.parse(fs.readFileSync(wordsFile, 'utf8')).filter(w => w.text && w.text.trim());
  const env = audioEnvelope(voice);
  const segs = buildTimeline(reel, words);
  const dur = env.dur + .5;
  const segStarts = new Set(segs.map(s => s.wi));
  const chs = chunks(words.slice(segs[1] ? segs[1].wi : 0), segStarts).filter(c => c.length);
  const ctaW = segs.find(s => s.kind === 'cta'); const chs2 = ctaW ? chs.filter(c => c[0].i < ctaW.wi) : chs;
  const ctx = { reel, th: THEMES[reel.theme] || THEMES.day, segs, chs: chs2, env, dur };
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const html = `<html><head><style>@font-face{font-family:Fredoka;src:url('${FONT}');font-weight:300 700}html,body{margin:0;background:#000}#r{width:${W}px;height:${H}px}</style></head><body><div id="r"></div></body></html>`;
  const htmlFile = path.join(__dirname, '_page.html'); fs.writeFileSync(htmlFile, html);
  const newPage = async () => { const p = await browser.newPage({ viewport: { width: W, height: H } }); await p.goto('file://' + htmlFile); await p.evaluate(() => document.fonts.load('700 50px Fredoka')); return p; };
  const stillIdx = rest.indexOf('--still');
  if (stillIdx >= 0) {
    const p = await newPage();
    for (const ts of rest[stillIdx + 1].split(',').map(Number)) {
      await p.evaluate(s => document.getElementById('r').innerHTML = s, frameSVG(ctx, ts));
      await p.screenshot({ path: `${out}_${ts}.png`, clip: { x: 0, y: 0, width: W, height: H } });
    }
    await browser.close(); return;
  }
  const N = Math.ceil(dur * FPS), WORKERS = 3, per = Math.ceil(N / WORKERS), tmp = out + '.parts'; fs.mkdirSync(tmp, { recursive: true });
  await Promise.all(Array.from({ length: WORKERS }, async (_, w) => {
    const p = await newPage();
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', `${tmp}/p${w}.mp4`]);
    for (let f = w * per; f < Math.min(N, (w + 1) * per); f++) {
      await p.evaluate(s => document.getElementById('r').innerHTML = s, frameSVG(ctx, f / FPS));
      const img = await p.screenshot({ type: 'jpeg', quality: 93, clip: { x: 0, y: 0, width: W, height: H } });
      if (!ff.stdin.write(img)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }));
  await browser.close();
  fs.writeFileSync(`${tmp}/list.txt`, Array.from({ length: WORKERS }, (_, w) => `file 'p${w}.mp4'`).join('\n'));
  // ambiente suave + voz
  const amb = reel.theme === 'river' ? 'anoisesrc=color=pink:amplitude=0.5,lowpass=f=1200,highpass=f=300' : 'anoisesrc=color=brown:amplitude=0.6,lowpass=f=700,highpass=f=60';
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', `${tmp}/list.txt`, '-i', voice, '-f', 'lavfi', '-t', String(dur), '-i', amb,
    '-filter_complex', `[1:a]aresample=44100,loudnorm=I=-15:TP=-1.5:LRA=9,adelay=0|0[v];[2:a]aresample=44100,volume=0.10,tremolo=f=0.12:d=0.6,afade=t=in:d=1,afade=t=out:st=${(dur - 1).toFixed(2)}:d=1[a];[v][a]amix=inputs=2:duration=longest:normalize=0[m]`,
    '-map', '0:v', '-map', '[m]', '-t', String(dur), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-maxrate', '4500k', '-bufsize', '9000k', '-pix_fmt', 'yuv420p', '-g', '60', '-r', '30',
    '-c:a', 'aac', '-b:a', '128k', '-ar', '44100', '-ac', '2', '-movflags', '+faststart', out]);
  fs.rmSync(tmp, { recursive: true });
  console.log('OK', out, dur.toFixed(1) + 's');
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { frameSVG, THEMES, buildTimeline, chunks, audioEnvelope };
