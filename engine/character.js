// Tino, el pescador de top.fishing.tips (reconstruido). Coordenadas locales 600x760.
const C = {
  line: '#1E2A36', skin: '#F6C9A2', skinSh: '#E8AE85', blush: '#F2957F',
  coat: '#FFC93C', coatSh: '#E9A92A', coatLt: '#FFE08A', hat: '#1F7A86', hatDk: '#165C66',
  beard: '#7A4A2A', beardDk: '#5E3820', brow: '#7A4A2A', scarf: '#E4572E', mouth: '#7A1F2B', tongue: '#F07A86'
};
const SW = 9;

function arm(side, ang, thumb, point) {
  const x = side === 'L' ? 165 : 435, y = 450;
  const hand = thumb
    ? `<g transform="translate(0,190)"><circle r="34" fill="${C.skin}" stroke="${C.line}" stroke-width="${SW}"/>
        <rect x="-12" y="-78" width="24" height="52" rx="12" fill="${C.skin}" stroke="${C.line}" stroke-width="${SW}" transform="rotate(180)"/></g>`
    : point ? `<rect x="-12" y="196" width="24" height="70" rx="12" fill="${C.skin}" stroke="${C.line}" stroke-width="${SW}"/><circle cx="0" cy="190" r="34" fill="${C.skin}" stroke="${C.line}" stroke-width="${SW}"/><path d="M-14,206 Q0,214 14,206" stroke="${C.skinSh}" stroke-width="6" fill="none"/>`
    : `<circle cx="0" cy="190" r="34" fill="${C.skin}" stroke="${C.line}" stroke-width="${SW}"/>`;
  return `<g transform="translate(${x},${y}) rotate(${ang})">
    <rect x="-40" y="-20" width="80" height="200" rx="40" fill="${C.coat}" stroke="${C.line}" stroke-width="${SW}"/>
    <rect x="-22" y="-5" width="14" height="150" rx="7" fill="${C.coatLt}" opacity=".7"/>
    <rect x="-42" y="140" width="84" height="26" rx="13" fill="${C.coatSh}" stroke="${C.line}" stroke-width="6"/>
    ${hand}</g>`;
}

function rod(rodAng = 6) {
  // caña desde la mano derecha hacia arriba-derecha con carrete
  return `<g transform="rotate(${rodAng},561,560)">
    <line x1="530" y1="640" x2="820" y2="-100" stroke="${C.line}" stroke-width="12" stroke-linecap="round"/>
    <line x1="530" y1="640" x2="820" y2="-100" stroke="#3B4A5A" stroke-width="5" stroke-linecap="round"/>
    <circle cx="718" cy="160" r="8" fill="#fff" stroke="${C.line}" stroke-width="4"/>
    <circle cx="645" cy="346" r="9" fill="#fff" stroke="${C.line}" stroke-width="4"/>
    <g transform="translate(561,560)"><circle r="40" fill="#8A97A6" stroke="${C.line}" stroke-width="8"/><circle r="13" fill="${C.line}"/></g>
  </g>`;
}

function fisherman(p = {}) {
  const mouth = Math.max(0, Math.min(1, p.mouth || 0)), blink = p.blink || 0, brow = p.brow || 0;
  const armL = p.armL ?? 18, armR = p.armR ?? -22, smile = p.smile ?? 1.2;
  const ey = 1 - blink * 0.92;
  const mh = 6 + mouth * 34; // apertura de boca
  return `<g class="tino">
  ${p.rod !== false ? rod(p.rodAng || 0) : ''}
  ${arm('R', armR, false)}
  <path d="M140,470 C140,410 200,392 300,392 C400,392 460,410 460,470 L505,720 L95,720 Z" fill="${C.coat}" stroke="${C.line}" stroke-width="${SW}" stroke-linejoin="round"/>
  <path d="M395,405 C440,415 455,440 458,470 L500,715 L440,715 Z" fill="${C.coatSh}" opacity=".85"/>
  <path d="M175,430 C190,420 205,418 215,420 L190,720 L130,720 Z" fill="${C.coatLt}" opacity=".55"/>
  <line x1="300" y1="470" x2="300" y2="720" stroke="${C.line}" stroke-width="7"/>
  <rect x="285" y="560" width="30" height="18" rx="9" fill="${C.coatSh}" stroke="${C.line}" stroke-width="5"/>
  <rect x="190" y="590" width="80" height="70" rx="12" fill="${C.coatSh}" stroke="${C.line}" stroke-width="7"/>
  <rect x="330" y="590" width="80" height="70" rx="12" fill="${C.coatSh}" stroke="${C.line}" stroke-width="7"/>
  <path d="M190,590 L270,590" stroke="${C.line}" stroke-width="7"/><path d="M330,590 L410,590" stroke="${C.line}" stroke-width="7"/>
  <!-- cuello y pañuelo -->
  <path d="M215,402 L250,470 L300,425 L350,470 L385,402 Z" fill="${C.coatLt}" stroke="${C.line}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M240,395 C270,420 330,420 360,395 L355,425 C330,445 270,445 245,425 Z" fill="${C.scarf}" stroke="${C.line}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M258,412 C285,426 315,426 342,412" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M300,430 L272,500 L300,488 L328,500 Z" fill="${C.scarf}" stroke="${C.line}" stroke-width="7" stroke-linejoin="round"/>
  ${arm('L', armL, p.thumb, p.point)}
  <!-- orejas -->
  <ellipse cx="183" cy="262" rx="24" ry="30" fill="${C.skin}" stroke="${C.line}" stroke-width="${SW}"/>
  <ellipse cx="417" cy="262" rx="24" ry="30" fill="${C.skin}" stroke="${C.line}" stroke-width="${SW}"/>
  <ellipse cx="185" cy="264" rx="9" ry="13" fill="${C.skinSh}"/><ellipse cx="415" cy="264" rx="9" ry="13" fill="${C.skinSh}"/>
  <!-- cabeza -->
  <ellipse cx="300" cy="252" rx="122" ry="128" fill="${C.skin}" stroke="${C.line}" stroke-width="${SW}"/>
  <!-- barba -->
  <path d="M182,245 C185,330 230,378 300,380 C370,378 415,330 418,245 C410,290 385,300 360,300 C340,300 330,282 300,282 C270,282 260,300 240,300 C215,300 190,290 182,245 Z" fill="${C.beard}" stroke="${C.line}" stroke-width="${SW}" stroke-linejoin="round"/>
  <path d="M240,350 C270,366 330,366 360,350" stroke="${C.beardDk}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>
  <!-- boca -->
  <g transform="translate(300,${318 + mouth * 4})">
    <path d="M-34,-4 Q0,${-4 + 6 * smile} 34,-4 Q30,${mh} 0,${mh + 6} Q-30,${mh} -34,-4 Z" fill="${C.mouth}" stroke="${C.line}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M-28,-2 Q0,6 28,-2 L26,6 Q0,12 -26,6 Z" fill="#fff"/>
    ${mouth > 0.25 ? `<ellipse cx="0" cy="${mh - 4}" rx="16" ry="${4 + mouth * 6}" fill="${C.tongue}"/>` : ''}
  </g>
  <!-- bigote -->
  <path d="M300,300 C285,286 255,288 236,302 C226,310 222,320 230,322 C250,312 275,318 300,308 C325,318 350,312 370,322 C378,320 374,310 364,302 C345,288 315,286 300,300 Z" fill="${C.beard}" stroke="${C.line}" stroke-width="7" stroke-linejoin="round"/>
  <!-- coloretes, nariz -->
  <ellipse cx="226" cy="268" rx="20" ry="13" fill="${C.blush}" opacity=".55"/>
  <ellipse cx="374" cy="268" rx="20" ry="13" fill="${C.blush}" opacity=".55"/>
  <ellipse cx="300" cy="272" rx="28" ry="23" fill="${C.skinSh}" stroke="${C.line}" stroke-width="6"/>
  <ellipse cx="291" cy="264" rx="9" ry="6" fill="#fff" opacity=".6"/>
  <!-- ojos y cejas -->
  <g transform="translate(256,226) scale(1,${ey})"><ellipse rx="15" ry="21" fill="${C.line}"/><circle cx="5" cy="-8" r="6" fill="#fff"/></g>
  <g transform="translate(344,226) scale(1,${ey})"><ellipse rx="15" ry="21" fill="${C.line}"/><circle cx="5" cy="-8" r="6" fill="#fff"/></g>
  <path d="M228,${190 - brow * 8} Q252,${176 - brow * 10} 276,${188 - brow * 6}" stroke="${C.brow}" stroke-width="12" fill="none" stroke-linecap="round"/>
  <path d="M324,${188 - brow * 6} Q348,${176 - brow * 10} 372,${190 - brow * 8}" stroke="${C.brow}" stroke-width="12" fill="none" stroke-linecap="round"/>
  <!-- sombrero -->
  <path d="M190,150 C190,70 240,40 300,40 C360,40 410,70 410,150 Z" fill="${C.hat}" stroke="${C.line}" stroke-width="${SW}" stroke-linejoin="round"/>
  <path d="M215,140 C215,85 240,62 262,58" stroke="#2E9AA8" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>
  <path d="M190,135 L410,135 L410,152 L190,152 Z" fill="${C.hatDk}"/>
  <ellipse cx="300" cy="158" rx="182" ry="24" fill="${C.hat}" stroke="${C.line}" stroke-width="${SW}"/>
  <path d="M135,160 Q300,178 465,160" stroke="#2E9AA8" stroke-width="5" fill="none" opacity=".7"/>
  <!-- pececito del sombrero -->
  <g transform="translate(340,118) rotate(-18)"><ellipse rx="24" ry="13" fill="${C.scarf}" stroke="${C.line}" stroke-width="5"/>
    <path d="M-22,0 L-40,-12 L-40,12 Z" fill="${C.scarf}" stroke="${C.line}" stroke-width="5" stroke-linejoin="round"/><circle cx="12" cy="-3" r="3.5" fill="${C.line}"/>
    <path d="M24,4 Q34,18 22,28" stroke="${C.line}" stroke-width="3" fill="none"/></g>
</g>`;
}
module.exports = { fisherman, C };
