// Clau, a corujinha, desenhada em SVG. Expressões em clau-pecas.js (EXPRESSOES). O acessório vem de definirAcessorio().
import { COR, EXPRESSOES, ACESSORIOS, olhos, asas, extraAtras, extraFrente } from './clau-pecas.js';

let acessorioAtual = 'laco';
export function definirAcessorio(id) { acessorioAtual = ACESSORIOS[id] ? id : 'laco'; }

export function clau(exp = 'normal', tamanho = 96, acessorio = acessorioAtual) {
  if (!EXPRESSOES.includes(exp)) exp = 'normal';
  const aberto = exp === 'surpresa';
  return `<svg class="clau clau-${exp}" width="${tamanho}" height="${tamanho}" viewBox="0 0 120 120" role="img" aria-label="Clau, a corujinha">
  <style>.arco{fill:none;stroke:${COR.olho};stroke-width:4;stroke-linecap:round}</style>
  ${extraAtras(exp)}
  <path class="corpo" d="M30 30 l6 -18 l12 14 z M90 30 l-6 -18 l-12 14 z" fill="${COR.corpo}"/>
  <ellipse class="corpo" cx="60" cy="68" rx="38" ry="44" fill="${COR.corpo}"/>
  <path d="M52 22 l3 -6 l3 6 M60 20 l3 -7 l3 7" fill="none" stroke="${COR.asa}" stroke-width="2.5" stroke-linecap="round"/>
  ${asas(exp)}
  <ellipse cx="60" cy="82" rx="24" ry="26" fill="${COR.barriga}"/>
  <path d="M50 74 q4 4 8 0 M62 74 q4 4 8 0 M56 86 q4 4 8 0" fill="none" stroke="#d9c39b" stroke-width="2"/>
  <circle cx="46" cy="50" r="15" fill="#fff"/><circle cx="74" cy="50" r="15" fill="#fff"/>
  ${olhos(exp)}
  <ellipse cx="33" cy="64" rx="5" ry="3" fill="${COR.laco}" opacity=".35"/><ellipse cx="87" cy="64" rx="5" ry="3" fill="${COR.laco}" opacity=".35"/>
  <path d="${aberto ? 'M55 60 l5 13 l5 -13 z' : 'M55 60 l5 9 l5 -9 z'}" fill="${COR.bico}"/>
  <path d="M44 110 l4 -6 l4 6 M68 110 l4 -6 l4 6" fill="none" stroke="${COR.bico}" stroke-width="3" stroke-linecap="round"/>
  ${extraFrente(exp)}
  ${(ACESSORIOS[acessorio] || ACESSORIOS.laco).desenho}
</svg>`;
}

// Balão de fala da Clau (texto já escapado/formatado por quem chama).
export function clauFala(html, exp = 'normal', tamanho = 80) {
  return `<div class="clau-fala">${clau(exp, tamanho)}<div class="balao">${html}</div></div>`;
}
