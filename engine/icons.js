// Iconos estilo Tino: contorno #1E2A36 grueso, color plano, brillo suave. Centrados en (0,0), ~300px.
const L = '#1E2A36', W = 8;
const st = (f, w = W) => `fill="${f}" stroke="${L}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const txt = (s, x, y, size, fill = L, rot = 0) => s ? `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="Fredoka" font-weight="700" transform="rotate(${rot},${x},${y})">${s}</text>` : '';

function fishBody({ body = '#B8C2CF', back = '#8796A8', belly = '#E6EBF1', fin = '#9AA8B8', len = 1, tall = 1, bands = 0, stripes = 0, spot = null, eyeRing = '#F2B233', extra = '', snout = 0 } = {}) {
  const rx = 125 * len, ry = 78 * tall;
  return `<g>
    <path d="M${-rx + 18},0 L${-rx - 60},${-ry * 0.62} Q${-rx - 40},0 ${-rx - 60},${ry * 0.62} Z" ${st(fin)}/>
    <path d="M${-rx * 0.35},${-ry + 6} Q${-rx * 0.05},${-ry - 55} ${rx * 0.35},${-ry + 4} Z" ${st(fin)}/>
    <ellipse rx="${rx}" ry="${ry}" ${st(body)}/>
    <clipPath id="fc${len}${tall}${bands}"><ellipse rx="${rx}" ry="${ry}"/></clipPath>
    <g clip-path="url(#fc${len}${tall}${bands})">
      <path d="M${-rx},${-ry * 0.05} Q0,${-ry * 0.55} ${rx},${-ry * 0.25} L${rx},${-ry} L${-rx},${-ry} Z" fill="${back}"/>
      <path d="M${-rx},${ry * 0.45} Q0,${ry * 0.15} ${rx},${ry * 0.3} L${rx},${ry} L${-rx},${ry} Z" fill="${belly}"/>
      ${bands >= 1 ? `<rect x="${-rx * 0.78}" y="${-ry}" width="${rx * 0.16}" height="${ry * 2}" fill="${L}" opacity=".9"/>` : ''}
      ${bands >= 2 ? `<rect x="${rx * 0.3}" y="${-ry}" width="${rx * 0.15}" height="${ry * 2}" fill="${L}" opacity=".9"/>` : ''}
      ${stripes ? Array.from({ length: stripes }, (_, i) => `<rect x="${-rx * 0.75 + i * rx * 1.25 / stripes}" y="${-ry}" width="${rx * 0.09}" height="${ry * 2}" fill="${L}" opacity=".55"/>`).join('') : ''}
      ${extra}
    </g>
    <ellipse rx="${rx}" ry="${ry}" fill="none" stroke="${L}" stroke-width="${W}"/>
    <path d="M${rx * 0.5},${-ry * 0.7} Q${rx * 0.38},0 ${rx * 0.5},${ry * 0.7}" fill="none" stroke="${L}" stroke-width="6"/>
    <circle cx="${rx * 0.7}" cy="${-ry * 0.18}" r="20" fill="${eyeRing}" stroke="${L}" stroke-width="5"/>
    <circle cx="${rx * 0.7}" cy="${-ry * 0.18}" r="11" fill="${L}"/><circle cx="${rx * 0.7 + 4}" cy="${-ry * 0.18 - 4}" r="4" fill="#fff"/>
    <path d="M${rx * 0.86},${ry * 0.22} Q${rx * 0.94},${ry * 0.3} ${rx * 0.98},${ry * 0.12}" fill="none" stroke="${L}" stroke-width="5"/>
    <path d="M${-rx * 0.1},${ry * 0.85} Q${rx * 0.05},${ry + 30} ${rx * 0.25},${ry * 0.95}" ${st(fin, 6)}/>
    ${spot ? `<circle cx="${rx * 0.25}" cy="${-ry * 0.2}" r="14" fill="${spot}"/>` : ''}
  </g>`;
}

const I = {
  fish: (a = []) => fishBody(),
  mojarra: () => fishBody({ body: '#C9D1DA', back: '#9AA6B4', tall: 1.12, len: .92, bands: 2 }),
  corvina: () => fishBody({ body: '#B9A78C', back: '#8A7860', belly: '#E8DFCF', fin: '#9E8A6C', len: 1.25, tall: .8, eyeRing: '#D9B35A' }),
  dorada: () => fishBody({ body: '#C5CDD6', back: '#8F9CAC', tall: 1.05, extra: `<rect x="62" y="-90" width="26" height="40" fill="#F2B233"/>` }),
  lubina: () => fishBody({ body: '#C7D0D9', back: '#6F8196', len: 1.2, tall: .85 }),
  soundwave: () => `<g fill="none" stroke="${L}" stroke-width="10" stroke-linecap="round">
    <path d="M-40,-60 Q-5,0 -40,60"/><path d="M0,-95 Q50,0 0,95"/><path d="M40,-130 Q105,0 40,130"/></g>`,
  corvinaSound: () => `<g transform="translate(-55,0) scale(.85)">${I.corvina()}</g><g transform="translate(175,-10) scale(.7)" opacity=".95">${I.soundwave()}</g>${txt('¡ROOM ROOM!', 150, -120, 34, '#E4572E', -8)}`,
  squid: () => `<g transform="rotate(-90)">
    <g fill="#F4A9A0" stroke="${L}" stroke-width="7" stroke-linecap="round">
      ${[-36, -18, 0, 18, 36].map((x, i) => `<path d="M${x},70 Q${x + (i % 2 ? 14 : -14)},120 ${x * 1.2},165" fill="none" stroke="${L}" stroke-width="16"/><path d="M${x},70 Q${x + (i % 2 ? 14 : -14)},120 ${x * 1.2},165" fill="none" stroke="#F4A9A0" stroke-width="8"/>`).join('')}
    </g>
    <path d="M-62,-80 L-110,-150 L0,-185 L110,-150 L62,-80 Z" ${st('#F08F86')}/>
    <path d="M-62,-110 C-66,0 -55,60 -45,80 L45,80 C55,60 66,0 62,-110 Z" ${st('#F4A9A0')}/>
    <circle cx="-30" cy="-10" r="7" fill="#E07870"/><circle cx="20" cy="-40" r="6" fill="#E07870"/><circle cx="10" cy="20" r="8" fill="#E07870"/>
    <circle cx="-28" cy="55" r="18" fill="#fff" stroke="${L}" stroke-width="6"/><circle cx="28" cy="55" r="18" fill="#fff" stroke="${L}" stroke-width="6"/>
    <circle cx="-28" cy="58" r="9" fill="${L}"/><circle cx="28" cy="58" r="9" fill="${L}"/></g>`,
  egi: () => `<g transform="rotate(-12)">
    <path d="M-150,0 Q-120,-48 40,-42 Q120,-36 150,0 Q120,36 40,42 Q-120,48 -150,0 Z" ${st('#FF8A3D')}/>
    <path d="M-120,-8 Q0,-34 120,-10" stroke="#FFD166" stroke-width="10" fill="none"/>
    <path d="M-40,-42 L-10,-80 L20,-42" ${st('#FF6B3D', 6)}/><path d="M-40,42 L-10,80 L20,42" ${st('#FF6B3D', 6)}/>
    <circle cx="105" cy="-8" r="13" fill="#fff" stroke="${L}" stroke-width="5"/><circle cx="108" cy="-8" r="6" fill="${L}"/>
    <g stroke="${L}" stroke-width="6" fill="none" stroke-linecap="round">
    ${[-28, -14, 0, 14, 28].map(y => `<path d="M-150,0 L-190,${y * 2}"/>`).join('')}</g></g>`,
  gift: () => `<g>
    <rect x="-130" y="-40" width="260" height="170" rx="16" ${st('#E4572E')}/>
    <rect x="-150" y="-90" width="300" height="70" rx="16" ${st('#F26B4A')}/>
    <rect x="-24" y="-90" width="48" height="220" fill="#FFC93C" stroke="${L}" stroke-width="${W}"/>
    <path d="M0,-92 C-40,-170 -120,-150 -95,-110 C-80,-90 -30,-92 0,-92 Z" ${st('#FFC93C')}/>
    <path d="M0,-92 C40,-170 120,-150 95,-110 C80,-90 30,-92 0,-92 Z" ${st('#FFC93C')}/>
    <circle cx="0" cy="-92" r="18" ${st('#FFB020', 6)}/></g>`,
  headlamp: () => `<g>
    <path d="M-150,10 Q0,-70 150,10" fill="none" stroke="${L}" stroke-width="34" stroke-linecap="round"/>
    <path d="M-150,10 Q0,-70 150,10" fill="none" stroke="#3E8E9A" stroke-width="20" stroke-linecap="round"/>
    <rect x="-62" y="-70" width="124" height="96" rx="24" ${st('#4A5A6B')}/>
    <circle cx="0" cy="-22" r="34" ${st('#FFF3B0')}/>
    <path d="M-20,40 L-120,170 L120,170 L20,40 Z" fill="#FFF3B0" opacity=".55"/></g>`,
  pliers: (a = []) => `<g transform="rotate(-30)">
    <path d="M-12,-10 L-40,150 Q-42,175 -20,172 L0,30 Z" ${st('#E4572E')}/>
    <path d="M12,-10 L40,150 Q42,175 20,172 L0,30 Z" ${st('#E4572E')}/>
    <path d="M-14,-10 L-10,-150 Q0,-165 2,-150 L6,-10 Z" ${st('#AEB8C4')}/>
    <path d="M14,-10 L10,-150 Q0,-165 -2,-150 L-6,-10 Z" ${st('#C8D0DA')}/>
    <circle cx="0" cy="0" r="16" ${st('#8796A8', 6)}/></g>${txt(a[0], 0, 215, 40)}`,
  tackle: () => `<g>
    <rect x="-150" y="-40" width="300" height="150" rx="18" ${st('#2E9AA8')}/>
    <rect x="-150" y="-80" width="300" height="56" rx="14" ${st('#1F7A86')}/>
    <path d="M-50,-80 Q-50,-130 0,-130 Q50,-130 50,-80" fill="none" stroke="${L}" stroke-width="16"/>
    <rect x="-28" y="-40" width="56" height="34" rx="8" ${st('#FFC93C', 6)}/>
    <path d="M-150,40 L150,40" stroke="${L}" stroke-width="6"/></g>`,
  layers: () => `<g>
    <path d="M-120,-120 L-50,-150 Q0,-120 50,-150 L120,-120 L150,-40 L105,-25 L100,140 L-100,140 L-105,-25 L-150,-40 Z" ${st('#E4572E')}/>
    <path d="M-50,-150 Q0,-95 50,-150" fill="none" stroke="${L}" stroke-width="${W}"/>
    <path d="M0,-118 L0,140" stroke="${L}" stroke-width="7"/>
    ${[-80, -40, 0, 40, 80].map(y => `<circle cx="0" cy="${y}" r="0"/>`).join('')}
    <rect x="-100" y="70" width="200" height="22" fill="#FFC93C" stroke="${L}" stroke-width="6"/>
</g>`,
  beanie: () => `<g>
    <path d="M-130,40 C-130,-80 -70,-130 0,-130 C70,-130 130,-80 130,40 Z" ${st('#E4572E')}/>
    ${[-80, -40, 0, 40, 80].map(x => `<path d="M${x},-110 Q${x * 1.15},-30 ${x * 1.2},40" fill="none" stroke="#C2421F" stroke-width="8"/>`).join('')}
    <rect x="-145" y="20" width="290" height="70" rx="22" ${st('#F26B4A')}/>
    <circle cx="0" cy="-150" r="36" ${st('#FFFDF7')}/></g>`,
  gloves: () => `<g>
    ${[-70, 70].map((x, i) => `<g transform="translate(${x},0) scale(${i ? -1 : 1},1)">
      <path d="M-55,140 L-60,-10 Q-60,-60 -40,-60 L-40,-110 Q-28,-128 -16,-110 L-14,-60 L-2,-120 Q10,-136 22,-118 L20,-55 L34,-100 Q48,-112 56,-92 L52,0 L70,-30 Q90,-36 88,-10 L55,140 Z" ${st('#FFC93C')}/>
      <rect x="-62" y="110" width="124" height="44" rx="10" ${st('#E9A92A', 6)}/></g>`).join('')}</g>`,
  spool: (a = []) => {
    const c = a[0] || '#4CAF50', label = a[1] || '';
    return `<g>
    <rect x="-95" y="-130" width="190" height="34" rx="10" ${st('#4A5A6B')}/>
    <rect x="-95" y="96" width="190" height="34" rx="10" ${st('#4A5A6B')}/>
    <rect x="-75" y="-96" width="150" height="192" ${st(c)}/>
    ${[-70, -40, -10, 20, 50, 80].map(y => `<path d="M-75,${y} L75,${y - 14}" stroke="${L}" stroke-width="3" opacity=".35"/>`).join('')}
    <path d="M75,-20 Q130,-20 150,-90" fill="none" stroke="${c}" stroke-width="10"/>
    ${txt(label, 0, 185, 44)}</g>`;
  },
  braidVsMono: () => `<g transform="translate(-105,-10) scale(.72)">${I.spool(['#3FAE5A', 'TRENZADO'])}</g><g transform="translate(110,-10) scale(.72)">${I.spool(['#BFE7F2', 'NYLON'])}</g>${txt('VS', 2, 10, 54, '#E4572E')}`,
  leader: () => `<g transform="scale(1.3)">
    <path d="M-150,-40 Q-60,-40 -10,0" fill="none" stroke="#3FAE5A" stroke-width="14" stroke-linecap="round"/>
    <path d="M10,0 Q60,40 150,40" fill="none" stroke="#9AD7EA" stroke-width="12" stroke-linecap="round"/>
    <circle r="26" ${st('#FFC93C', 6)}/>
    <path d="M-12,-8 Q0,10 12,-8" fill="none" stroke="${L}" stroke-width="5"/>
    ${txt('BAJO DE LÍNEA', 0, 110, 34)}</g>`,
  tide: (a = []) => `<g>
    <rect x="-150" y="-150" width="300" height="300" rx="40" ${st('#E8F6FB')}/>
    <clipPath id="tclip"><rect x="-146" y="-146" width="292" height="292" rx="36"/></clipPath>
    <g clip-path="url(#tclip)"><path d="M-160,10 Q-110,-20 -60,10 T40,10 T140,10 L160,160 L-160,160 Z" fill="#2E9AD0"/>
    <path d="M-160,60 Q-110,30 -60,60 T40,60 T140,60 L160,160 L-160,160 Z" fill="#1E78B0"/></g>
    <rect x="-150" y="-150" width="300" height="300" rx="40" fill="none" stroke="${L}" stroke-width="${W}"/>
    <path d="M110,-120 L110,120" stroke="${L}" stroke-width="6"/>
    ${[-100, -60, -20, 20, 60, 100].map(y => `<path d="M95,${y} L125,${y}" stroke="${L}" stroke-width="5"/>`).join('')}
    ${txt(a[0] || '', -20, -60, 70, '#1E78B0')}</g>`,
  coef: () => `<g>
    <path d="M-150,60 A150,150 0 0 1 150,60" fill="none" stroke="${L}" stroke-width="44" stroke-linecap="round"/>
    <path d="M-150,60 A150,150 0 0 1 -75,-70" fill="none" stroke="#7CC4E4" stroke-width="28" stroke-linecap="round"/>
    <path d="M-75,-70 A150,150 0 0 1 75,-70" fill="none" stroke="#2E9AD0" stroke-width="28"/>
    <path d="M75,-70 A150,150 0 0 1 150,60" fill="none" stroke="#E4572E" stroke-width="28" stroke-linecap="round"/>
    <path d="M0,60 L95,-40" stroke="${L}" stroke-width="12" stroke-linecap="round"/><circle cy="60" r="20" fill="${L}"/>
    ${txt('20', -150, 130, 44)}${txt('120', 150, 130, 44)}</g>`,
  moon: () => `<g><circle r="120" ${st('#FFF3B0')}/><circle cx="-40" cy="-30" r="22" fill="#F2DC85"/><circle cx="45" cy="30" r="30" fill="#F2DC85"/><circle cx="10" cy="-70" r="12" fill="#F2DC85"/></g>`,
  moonTide: () => `<g transform="translate(-80,-60) scale(.6)">${I.moon()}</g><g transform="translate(60,40) scale(.75)">${I.waves()}</g>`,
  waves: () => `<g fill="none" stroke-linecap="round">
    ${[-60, 0, 60].map((y, i) => `<path d="M-160,${y} Q-120,${y - 40} -80,${y} T0,${y} T80,${y} T160,${y}" stroke="${L}" stroke-width="30"/><path d="M-160,${y} Q-120,${y - 40} -80,${y} T0,${y} T80,${y} T160,${y}" stroke="${['#7CC4E4', '#2E9AD0', '#1E78B0'][i]}" stroke-width="16"/>`).join('')}</g>`,
  sinkerPyr: () => `<g><path d="M0,-130 L110,90 L-110,90 Z" ${st('#8A97A6')}/><path d="M0,-130 L0,90" stroke="${L}" stroke-width="6"/><path d="M0,-130 L40,90 L0,90 Z" fill="#6B7888"/>
    <circle cx="0" cy="-148" r="18" fill="none" stroke="${L}" stroke-width="8"/></g>`,
  sinkerOlive: () => `<g transform="rotate(-20)"><path d="M-160,0 L-120,0" stroke="${L}" stroke-width="6"/><path d="M120,0 L160,0" stroke="${L}" stroke-width="6"/><ellipse rx="120" ry="66" ${st('#8A97A6')}/><path d="M-110,-20 Q0,-60 110,-20" fill="none" stroke="#B3BECB" stroke-width="12" stroke-linecap="round"/><circle cx="-120" r="10" fill="${L}"/><circle cx="120" r="10" fill="${L}"/></g>`,
  sinkers: () => `<g transform="translate(-95,10) scale(.68)">${I.sinkerPyr()}</g><g transform="translate(105,20) scale(.62)">${I.sinkerOlive()}</g>${txt('PIRÁMIDE', -95, 150, 36)}${txt('OLIVA', 105, 150, 36)}`,
  sand: () => `<g><path d="M-160,60 Q-80,20 0,50 T160,40 L160,120 L-160,120 Z" ${st('#F2D28B')}/><g transform="translate(0,-40) scale(.85)">${I.sinkerPyr()}</g></g>`,
  tap: () => `<g>
    <rect x="-150" y="-120" width="60" height="120" rx="10" ${st('#AEB8C4')}/>
    <path d="M-90,-90 L40,-90 Q90,-90 90,-40 L90,-10 L50,-10 L50,-40 Q50,-50 40,-50 L-90,-50 Z" ${st('#C8D0DA')}/>
    <rect x="-20" y="-140" width="40" height="50" rx="8" ${st('#2E9AA8')}/><rect x="-60" y="-160" width="120" height="30" rx="14" ${st('#2E9AA8')}/>
    ${[0, 1, 2].map(i => `<path d="M${70},${20 + i * 50} q-16,26 0,34 q16,-8 0,-34" ${st('#7CC4E4', 5)}/>`).join('')}</g>`,
  reel: () => `<g>
    <rect x="-20" y="-150" width="40" height="110" rx="10" ${st('#4A5A6B')}/>
    <circle r="100" ${st('#AEB8C4')}/><circle r="62" ${st('#3FAE5A')}/><circle r="20" ${st('#4A5A6B')}/>
    <path d="M100,0 L150,0 L150,50" fill="none" stroke="${L}" stroke-width="14" stroke-linecap="round"/><circle cx="150" cy="62" r="18" ${st('#FFC93C', 6)}/></g>`,
  reelClean: () => `<g transform="translate(-40,0) scale(.85)">${I.reel()}</g>${[0, 1, 2, 3].map(i => `<path transform="translate(${100 + (i % 2) * 40},${-120 + i * 55})" d="M0,0 q-18,30 0,40 q18,-10 0,-40" ${st('#7CC4E4', 5)}/>`).join('')}`,
  drop: () => `<path d="M0,-140 Q100,0 80,60 Q60,140 0,140 Q-60,140 -80,60 Q-100,0 0,-140 Z" ${st('#7CC4E4')}/><path d="M-40,40 Q-40,90 0,100" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`,
  salt: () => `<g><path d="M-80,-60 L80,-60 L95,140 L-95,140 Z" ${st('#FFFDF7')}/><rect x="-85" y="-120" width="170" height="64" rx="18" ${st('#AEB8C4')}/>
    ${[-40, 0, 40].map(x => `<circle cx="${x}" cy="-90" r="8" fill="${L}"/>`).join('')}${txt('SAL', 0, 60, 64, '#E4572E')}</g>`,
  seagull: () => `<g>
    <path d="M-20,-10 Q-90,-110 -170,-70 Q-100,-60 -60,20 Z" ${st('#E6EBF1')}/>
    <ellipse cx="10" cy="20" rx="95" ry="48" ${st('#FFFFFF')}/>
    <path d="M80,-20 Q120,-60 150,-20 Q140,20 90,30 Z" ${st('#FFFFFF')}/>
    <path d="M150,-14 L200,-4 L150,8 Z" ${st('#FFC93C', 6)}/>
    <circle cx="128" cy="-20" r="8" fill="${L}"/>
    <path d="M-80,30 L-140,50 L-90,60 Z" ${st('#8796A8', 6)}/>
    <path d="M10,-20 Q60,-120 140,-110 Q90,-80 70,0 Z" ${st('#D3DAE2')}/></g>`,
  splash: () => `<g>
    <g transform="translate(0,-40) rotate(-35) scale(.7)">${fishBody({ body: '#C7D0D9', back: '#6F8196' })}</g>
    <path d="M-160,110 Q-120,40 -80,100 Q-40,30 0,100 Q40,30 80,100 Q120,40 160,110 Z" ${st('#E8F6FB')}/>
    ${[[-130, 20], [130, 10], [-90, -10], [110, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" ${st('#E8F6FB', 5)}/>`).join('')}</g>`,
  foam: () => `<g><path d="M-160,40 Q-120,-30 -60,10 Q-20,-50 30,0 Q80,-50 120,10 Q170,0 160,60 L160,120 L-160,120 Z" ${st('#FFFFFF')}/>
    <path d="M-160,90 Q-80,60 0,90 T160,90 L160,120 L-160,120 Z" fill="#2E9AD0" stroke="${L}" stroke-width="${W}"/>
    ${[[-100, -40], [40, -70], [120, -40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" ${st('#FFFFFF', 5)}/>`).join('')}</g>`,
  warning: () => `<g><path d="M0,-140 L150,120 L-150,120 Z" ${st('#FFC93C')}/><rect x="-14" y="-60" width="28" height="110" rx="14" fill="${L}"/><circle cx="0" cy="85" r="17" fill="${L}"/></g>`,
  check: () => `<g><circle r="130" ${st('#3FAE5A')}/><path d="M-60,0 L-15,50 L70,-50" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  cross: () => `<g><circle r="130" ${st('#E4572E')}/><path d="M-50,-50 L50,50 M50,-50 L-50,50" stroke="#fff" stroke-width="30" stroke-linecap="round"/></g>`,
  ruler: (a = []) => `<g transform="rotate(-8)"><rect x="-160" y="-46" width="320" height="92" rx="16" ${st('#FFD166')}/>
    ${Array.from({ length: 15 }, (_, i) => `<path d="M${-140 + i * 20},-46 L${-140 + i * 20},${i % 5 ? -18 : -2}" stroke="${L}" stroke-width="6"/>`).join('')}
    ${txt(a[0] || 'TALLA MÍNIMA', 0, 30, 32)}</g>`,
  calendar: (a = []) => `<g><rect x="-130" y="-110" width="260" height="240" rx="26" ${st('#FFFDF7')}/><path d="M-130,-40 L130,-40 L130,-84 Q130,-110 104,-110 L-104,-110 Q-130,-110 -130,-84 Z" ${st('#E4572E')}/>
    <rect x="-80" y="-140" width="20" height="56" rx="10" fill="${L}"/><rect x="60" y="-140" width="20" height="56" rx="10" fill="${L}"/>
    ${txt(a[0] || '', 0, 70, a[0] && a[0].length > 4 ? 52 : 90, '#1F7A86')}</g>`,
  thermo: (a = []) => `<g><rect x="-30" y="-150" width="60" height="230" rx="30" ${st('#FFFDF7')}/><circle cy="100" r="56" ${st(a[0] === 'hot' ? '#E4572E' : '#2E9AD0')}/>
    <rect x="-14" y="${a[0] === 'hot' ? -120 : -10}" width="28" height="${a[0] === 'hot' ? 220 : 110}" rx="14" fill="${a[0] === 'hot' ? '#E4572E' : '#2E9AD0'}"/>
    ${[-110, -70, -30].map(y => `<path d="M30,${y} L56,${y}" stroke="${L}" stroke-width="6"/>`).join('')}</g>`,
  snow: () => `<g stroke="${L}" stroke-width="30" stroke-linecap="round">${[0, 60, 120].map(r => `<path transform="rotate(${r})" d="M0,-130 L0,130 M-30,-100 L0,-70 L30,-100 M-30,100 L0,70 L30,100"/>`).join('')}</g>
    <g stroke="#BFE7F2" stroke-width="14" stroke-linecap="round">${[0, 60, 120].map(r => `<path transform="rotate(${r})" d="M0,-130 L0,130 M-30,-100 L0,-70 L30,-100 M-30,100 L0,70 L30,100"/>`).join('')}</g>`,
  clock: (a = []) => `<g><circle r="135" ${st('#FFFDF7')}/><path d="M0,0 L0,-85 M0,0 L60,30" stroke="${L}" stroke-width="16" stroke-linecap="round"/><circle r="12" fill="${L}"/>${txt(a[0] || '', 0, 200, 48)}</g>`,
  night: () => `<g><path d="M40,-130 A130,130 0 1 0 130,40 A100,100 0 1 1 40,-130 Z" ${st('#FFF3B0')}/>${[[-120, -110], [120, -60], [90, 110]].map(([x, y]) => `<path transform="translate(${x},${y})" d="M0,-24 L7,-7 L24,0 L7,7 L0,24 L-7,7 L-24,0 L-7,-7 Z" fill="#FFF3B0" stroke="${L}" stroke-width="5"/>`).join('')}</g>`,
  bookmark: () => `<path d="M-40,-60 L40,-60 L40,60 L0,30 L-40,60 Z" ${st('#FFD166', 7)}/>`,
  hook: () => `<g fill="none" stroke-linecap="round"><path d="M30,-140 L30,60 Q30,130 -30,130 Q-90,130 -90,60 L-60,80" stroke="${L}" stroke-width="30"/><path d="M30,-140 L30,60 Q30,130 -30,130 Q-90,130 -90,60 L-60,80" stroke="#AEB8C4" stroke-width="14"/><circle cx="30" cy="-150" r="20" stroke="${L}" stroke-width="10"/></g>`,
  rodbend: () => `<g fill="none" stroke-linecap="round"><path d="M-150,140 Q20,40 60,-120" stroke="${L}" stroke-width="20"/><path d="M-150,140 Q20,40 60,-120" stroke="#4A5A6B" stroke-width="8"/><path d="M60,-120 L120,140" stroke="${L}" stroke-width="4" stroke-dasharray="10 8"/></g><circle cx="-95" cy="105" r="30" ${st('#AEB8C4', 6)}/>`,
  wind: () => `<g fill="none" stroke-linecap="round">${[[-50, 200], [0, 260], [50, 170]].map(([y, w]) => `<path d="M-150,${y} L${w - 170},${y} Q${w - 110},${y} ${w - 120},${y - 50} Q${w - 140},${y - 80} ${w - 170},${y - 50}" stroke="${L}" stroke-width="28"/><path d="M-150,${y} L${w - 170},${y} Q${w - 110},${y} ${w - 120},${y - 50} Q${w - 140},${y - 80} ${w - 170},${y - 50}" stroke="#BFE7F2" stroke-width="14"/>`).join('')}</g>`,
  rocks: () => `<g><path d="M-160,120 Q-150,-30 -60,-50 Q0,-120 70,-60 Q150,-50 160,120 Z" ${st('#8A97A6')}/><path d="M-100,-20 Q-60,-50 -20,-40" fill="none" stroke="#B3BECB" stroke-width="12" stroke-linecap="round"/></g>`,
  herrera: () => fishBody({ body: '#D3D9E0', back: '#A6B0BC', len: 1.1, tall: .9, stripes: 7, eyeRing: '#E6EBF1' }),
  lisa: () => fishBody({ body: '#AEB8C4', back: '#5E6E80', belly: '#E6EBF1', fin: '#8796A8', len: 1.25, tall: .72, eyeRing: '#E6EBF1', extra: [-.4, -.15, .1, .35].map(k => `<path d="M-150,${k * 90} L150,${k * 90 - 10}" stroke="#4A5A6B" stroke-width="5" opacity=".45"/>`).join('') }),
  arana: () => `<g>${fishBody({ body: '#E3CF8E', back: '#B8A160', belly: '#F2E7C2', fin: '#C9B57A', len: 1.15, tall: .7, eyeRing: '#E3CF8E' })}
    <path d="M-40,-50 L-30,-120 L-10,-58 L0,-118 L18,-56 L28,-110 L40,-52 Z" fill="${L}" stroke="${L}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M60,-20 L20,-6" stroke="${L}" stroke-width="7" stroke-linecap="round"/></g>
    <g transform="translate(130,-130) scale(.35)">${'<path d="M0,-140 L150,120 L-150,120 Z" fill="#FFC93C" stroke="#1E2A36" stroke-width="14" stroke-linejoin="round"/><rect x="-14" y="-60" width="28" height="110" rx="14" fill="#1E2A36"/><circle cx="0" cy="85" r="17" fill="#1E2A36"/>'}</g>`,
  firstaid: () => `<g><rect x="-140" y="-110" width="280" height="220" rx="30" ${st('#FFFDF7')}/><path d="M-50,-140 L-50,-110 M50,-140 L50,-110" stroke="${L}" stroke-width="10"/><rect x="-60" y="-160" width="120" height="40" rx="14" fill="none" stroke="${L}" stroke-width="${W}"/>
    <path d="M-25,-70 L25,-70 L25,-25 L70,-25 L70,25 L25,25 L25,70 L-25,70 L-25,25 L-70,25 L-70,-25 L-25,-25 Z" ${st('#E4572E', 6)}/></g>`,
  sand2: () => `<g><path d="M-160,40 Q-80,0 0,30 T160,20 L160,130 L-160,130 Z" ${st('#F2D28B')}/>${[[-90, 80], [30, 95], [110, 70], [-20, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#C9A45C"/>`).join('')}
    <path d="M-60,100 q15,-30 30,0 t30,0 t30,0" fill="none" stroke="#E07870" stroke-width="12" stroke-linecap="round"/><g transform="translate(0,-70) scale(.7)">${fishBody({ body: '#D3D9E0', back: '#A6B0BC', len: 1.1, tall: .9, stripes: 7, eyeRing: '#E6EBF1' })}</g></g>`,
  worm: () => `<g fill="none" stroke-linecap="round"><path d="M-150,40 C-110,-60 -50,100 0,0 S110,-80 150,20" stroke="${L}" stroke-width="44"/><path d="M-150,40 C-110,-60 -50,100 0,0 S110,-80 150,20" stroke="#E98A7E" stroke-width="28"/>
    ${[-110, -70, -30, 30, 70, 110].map((x, i) => `<path d="M${x},${[-5, 40, 20, -30, -30, -10][i] - 12} l0,24" stroke="#C4645A" stroke-width="5"/>`).join('')}</g><circle cx="150" cy="20" r="5" fill="${L}"/>`,
  wormhook: () => `<g transform="scale(1.05)"><g fill="none" stroke-linecap="round"><path d="M30,-140 L30,60 Q30,130 -30,130 Q-90,130 -90,60 L-60,80" stroke="${L}" stroke-width="26"/><path d="M30,-140 L30,60 Q30,130 -30,130 Q-90,130 -90,60 L-60,80" stroke="#AEB8C4" stroke-width="12"/>
    <path d="M30,-150 L30,70 Q30,118 -20,122" stroke="${L}" stroke-width="40"/><path d="M30,-150 L30,70 Q30,118 -20,122" stroke="#E98A7E" stroke-width="26"/>
    <path d="M30,-150 Q70,-170 100,-130 Q130,-90 160,-120" stroke="${L}" stroke-width="40"/><path d="M30,-150 Q70,-170 100,-130 Q130,-90 160,-120" stroke="#E98A7E" stroke-width="26"/></g></g>`,
  bread: () => `<g><path d="M-150,40 Q-160,-90 -60,-100 Q0,-130 60,-100 Q160,-90 150,40 L150,90 Q150,110 130,110 L-130,110 Q-150,110 -150,90 Z" ${st('#E9A95C')}/>
    <path d="M-120,30 Q-125,-60 -55,-70 Q0,-95 55,-70 Q125,-60 120,30 L120,85 L-120,85 Z" fill="#FCE6B8"/>${[[-50, -10], [20, 20], [60, -20], [-20, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#E9C98A"/>`).join('')}</g>`,
  float: () => `<g><path d="M0,-170 L0,170" stroke="${L}" stroke-width="6"/><path d="M0,-150 L0,-60" stroke="${L}" stroke-width="22" stroke-linecap="round"/><path d="M0,-150 L0,-60" stroke="#E4572E" stroke-width="10" stroke-linecap="round"/>
    <path d="M0,-70 Q55,-10 0,90 Q-55,-10 0,-70 Z" ${st('#FFFDF7')}/><path d="M0,-70 Q30,-40 30,-10 L-30,-10 Q-30,-40 0,-70 Z" fill="#E4572E"/>
    <path d="M-160,40 Q-120,20 -80,40 T0,40 T80,40 T160,40" fill="none" stroke="#2E9AD0" stroke-width="10"/></g>`,
  circlehook: () => { const p = 'M60,-150 L60,20 A90,90 0 0 1 -120,20 Q-120,-70 -40,-62 L-2,-40'; return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${p}" stroke="${L}" stroke-width="30"/><path d="${p}" stroke="#AEB8C4" stroke-width="14"/><circle cx="60" cy="-165" r="18" stroke="${L}" stroke-width="10"/></g>`; },
  nail: () => `<g><path d="M-80,160 L-80,-40 Q-80,-140 0,-140 Q80,-140 80,-40 L80,160 Z" ${st('#F6C9A2')}/><path d="M-55,-30 Q-55,-115 0,-115 Q55,-115 55,-30 L55,40 L-55,40 Z" ${st('#FBE3D3', 6)}/>
    <g transform="translate(20,-40) rotate(-35)"><path d="M0,-150 L0,40 Q0,90 -40,90" fill="none" stroke="${L}" stroke-width="24" stroke-linecap="round"/><path d="M0,-150 L0,40 Q0,90 -40,90" fill="none" stroke="#AEB8C4" stroke-width="10" stroke-linecap="round"/></g></g>`,
  file: () => `<g transform="rotate(-35)"><rect x="-30" y="-150" width="60" height="200" rx="10" ${st('#AEB8C4')}/>${Array.from({ length: 9 }, (_, i) => `<path d="M-30,${-135 + i * 20} L30,${-125 + i * 20}" stroke="${L}" stroke-width="4" opacity=".5"/>`).join('')}<rect x="-36" y="50" width="72" height="110" rx="22" ${st('#E4572E')}/></g>`,
  calm: () => `<g><circle cx="80" cy="-70" r="60" ${st('#FFF1A6')}/><path d="M-160,40 L160,40" stroke="${L}" stroke-width="30" stroke-linecap="round"/><path d="M-160,40 L160,40" stroke="#7CC4E4" stroke-width="16" stroke-linecap="round"/><path d="M-120,100 L120,100" stroke="${L}" stroke-width="30" stroke-linecap="round"/><path d="M-120,100 L120,100" stroke="#2E9AD0" stroke-width="16" stroke-linecap="round"/>
    <g fill="none" stroke="${L}" stroke-width="10" stroke-linecap="round"><path d="M-40,-80 L-140,-80 M-60,-40 L-150,-40"/></g></g>`,
  bucket: () => `<g><path d="M-120,-70 L120,-70 L95,140 L-95,140 Z" ${st('#2E9AA8')}/><ellipse cx="0" cy="-70" rx="120" ry="30" ${st('#C9A45C')}/>${[[-50, -75], [10, -65], [60, -78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#E9C98A" stroke="${L}" stroke-width="4"/>`).join('')}
    <path d="M-120,-70 Q0,-230 120,-70" fill="none" stroke="${L}" stroke-width="10"/><path d="M-90,20 L90,20" stroke="#1F7A86" stroke-width="10"/></g>`,
  target: () => `<g><circle r="140" ${st('#FFFDF7')}/><circle r="95" ${st('#E4572E')}/><circle r="52" ${st('#FFFDF7')}/><circle r="20" fill="${L}"/></g>`,
  curly: () => `<g><g transform="translate(-60,0) scale(.7)">${'<rect x="-95" y="-130" width="190" height="34" rx="10" fill="#4A5A6B" stroke="#1E2A36" stroke-width="8"/><rect x="-95" y="96" width="190" height="34" rx="10" fill="#4A5A6B" stroke="#1E2A36" stroke-width="8"/><rect x="-75" y="-96" width="150" height="192" fill="#BFE7F2" stroke="#1E2A36" stroke-width="8"/>'}</g>
    <path d="M0,0 c30,-40 60,40 90,0 c-20,-40 40,-60 40,-10 c0,40 50,30 40,-20" fill="none" stroke="${L}" stroke-width="16" stroke-linecap="round"/><path d="M0,0 c30,-40 60,40 90,0 c-20,-40 40,-60 40,-10 c0,40 50,30 40,-20" fill="none" stroke="#BFE7F2" stroke-width="7" stroke-linecap="round"/></g>`,
  scissors: () => `<g transform="rotate(-20)"><path d="M-10,-10 L120,-90" stroke="${L}" stroke-width="30" stroke-linecap="round"/><path d="M-10,-10 L120,-90" stroke="#C8D0DA" stroke-width="16" stroke-linecap="round"/><path d="M-10,10 L120,90" stroke="${L}" stroke-width="30" stroke-linecap="round"/><path d="M-10,10 L120,90" stroke="#AEB8C4" stroke-width="16" stroke-linecap="round"/>
    <circle cx="-70" cy="-45" r="42" fill="none" stroke="${L}" stroke-width="26"/><circle cx="-70" cy="-45" r="42" fill="none" stroke="#E4572E" stroke-width="12"/><circle cx="-70" cy="45" r="42" fill="none" stroke="${L}" stroke-width="26"/><circle cx="-70" cy="45" r="42" fill="none" stroke="#E4572E" stroke-width="12"/><circle r="10" fill="${L}"/></g>`,
  glasses: () => `<g><path d="M-150,-40 L-170,-70 M150,-40 L170,-70" stroke="${L}" stroke-width="14" stroke-linecap="round"/><rect x="-160" y="-50" width="140" height="100" rx="36" ${st('#2E5C7A')}/><rect x="20" y="-50" width="140" height="100" rx="36" ${st('#2E5C7A')}/>
    <path d="M-20,-20 Q0,-40 20,-20" fill="none" stroke="${L}" stroke-width="12"/><path d="M-130,-25 L-90,-25 M50,-25 L90,-25" stroke="#7CC4E4" stroke-width="12" stroke-linecap="round"/></g>`,
  sunicon: () => `<g><g stroke="${L}" stroke-width="24" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45})" d="M0,-150 L0,-115"/>`).join('')}</g><g stroke="#FFC93C" stroke-width="10" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45})" d="M0,-150 L0,-115"/>`).join('')}</g><circle r="90" ${st('#FFC93C')}/></g>`,
};
function icon(name, args) {
  const f = I[name];
  if (!f) throw new Error('icon desconocido: ' + name);
  return f(args || []);
}
module.exports = { icon, ICONS: Object.keys(I) };
