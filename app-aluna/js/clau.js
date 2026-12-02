// Clau, a corujinha, desenhada em SVG. Expressões: normal, feliz, festa, pensando, triste.
const COR = { corpo: '#3d4f8a', asa: '#2c3b6e', barriga: '#f7ead0', bico: '#f2a541', laco: '#e86aa6', olho: '#1d2340' };

function olhos(exp) {
  if (exp === 'feliz' || exp === 'festa') {
    return `<path d="M38 50 q8 -9 16 0" class="arco"/><path d="M66 50 q8 -9 16 0" class="arco"/>`;
  }
  const dx = exp === 'pensando' ? 3 : 0;
  const dy = exp === 'pensando' ? -3 : exp === 'triste' ? 3 : 0;
  const pupila = (cx) => `<circle cx="${cx + dx}" cy="${50 + dy}" r="6" fill="${COR.olho}"/>
    <circle cx="${cx + dx + 2}" cy="${48 + dy}" r="2" fill="#fff"/>`;
  const sobrancelha = exp === 'triste'
    ? `<path d="M36 36 l14 4" class="arco"/><path d="M84 36 l-14 4" class="arco"/>` : '';
  return `${sobrancelha}${pupila(46)}${pupila(74)}`;
}

function asas(exp) {
  if (exp === 'festa') {
    return `<path d="M22 70 q-14 -22 -4 -36 q10 14 16 30 z" fill="${COR.asa}"/>
      <path d="M98 70 q14 -22 4 -36 q-10 14 -16 30 z" fill="${COR.asa}"/>`;
  }
  if (exp === 'pensando') {
    return `<path d="M24 66 q-8 18 6 34 q8 -14 6 -32 z" fill="${COR.asa}"/>
      <path d="M96 70 q4 -10 -10 -18 q-8 10 -2 20 z" fill="${COR.asa}"/>`;
  }
  return `<path d="M24 66 q-8 18 6 34 q8 -14 6 -32 z" fill="${COR.asa}"/>
    <path d="M96 66 q8 18 -6 34 q-8 -14 -6 -32 z" fill="${COR.asa}"/>`;
}

const confete = `<g class="confete">
  <rect x="8" y="10" width="6" height="6" fill="#f6c343" transform="rotate(20 11 13)"/>
  <rect x="104" y="14" width="6" height="6" fill="#4cb6a0" transform="rotate(-15 107 17)"/>
  <circle cx="16" cy="34" r="3" fill="#e86aa6"/><circle cx="106" cy="38" r="3" fill="#7a5cc0"/>
  <rect x="96" y="2" width="5" height="5" fill="#e8743b"/></g>`;

export function clau(exp = 'normal', tamanho = 96) {
  return `<svg class="clau clau-${exp}" width="${tamanho}" height="${tamanho}" viewBox="0 0 120 120" role="img" aria-label="Clau, a corujinha">
  <style>.arco{fill:none;stroke:${COR.olho};stroke-width:4;stroke-linecap:round}</style>
  ${exp === 'festa' ? confete : ''}
  <path d="M30 30 l6 -18 l12 14 z M90 30 l-6 -18 l-12 14 z" fill="${COR.corpo}"/>
  <ellipse cx="60" cy="68" rx="38" ry="44" fill="${COR.corpo}"/>
  ${asas(exp)}
  <ellipse cx="60" cy="82" rx="24" ry="26" fill="${COR.barriga}"/>
  <path d="M50 74 q4 4 8 0 M62 74 q4 4 8 0 M56 86 q4 4 8 0" fill="none" stroke="#d9c39b" stroke-width="2"/>
  <circle cx="46" cy="50" r="15" fill="#fff"/><circle cx="74" cy="50" r="15" fill="#fff"/>
  ${olhos(exp)}
  <path d="M55 60 l5 9 l5 -9 z" fill="${COR.bico}"/>
  <path d="M44 110 l4 -6 l4 6 M68 110 l4 -6 l4 6" fill="none" stroke="${COR.bico}" stroke-width="3" stroke-linecap="round"/>
  <path d="M70 22 l10 -6 l0 12 z M90 22 l-10 -6 l0 12 z" fill="${COR.laco}"/><circle cx="80" cy="22" r="3" fill="${COR.laco}"/>
</svg>`;
}

// Balão de fala da Clau (texto já escapado/formatado por quem chama).
export function clauFala(html, exp = 'normal', tamanho = 80) {
  return `<div class="clau-fala">${clau(exp, tamanho)}<div class="balao">${html}</div></div>`;
}
