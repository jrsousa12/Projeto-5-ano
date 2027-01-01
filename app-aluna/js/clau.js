// O mascote: Clau, a corujinha (desenhada aqui), ou a capivara (capivara/). Expressões em clau-pecas.js (EXPRESSOES). O acessório vem de definirAcessorio().
import { COR, EXPRESSOES, ACESSORIOS, olhos, asas, extraAtras, extraFrente } from './clau-pecas.js';
import { capivaraSvg } from './capivara/index.js';
import { mascoteAtual, nomear } from './mascote-atual.js';

let acessorioAtual = 'laco';
export function definirAcessorio(id) { acessorioAtual = ACESSORIOS[id] ? id : 'laco'; }

// O bichinho em uso (corujinha ou capivara): as telas chamam sempre esta.
export function clau(exp = 'normal', tamanho = 96, acessorio = acessorioAtual) {
  return bicho(mascoteAtual().bicho, exp, tamanho, acessorio);
}

export function bicho(tipo, exp = 'normal', tamanho = 96, acessorio = acessorioAtual) {
  if (!EXPRESSOES.includes(exp)) exp = 'normal';
  if (tipo === 'capivara') return capivaraSvg(exp, tamanho, acessorio, `${nomear('Clau')}, a capivara`);
  const aberto = exp === 'surpresa';
  return `<svg class="clau clau-${exp}" width="${tamanho}" height="${tamanho}" viewBox="0 0 120 120" role="img" aria-label="${nomear('Clau')}, a corujinha">
  <style>.arco{fill:none;stroke:${COR.olho};stroke-width:4;stroke-linecap:round}</style>
  ${extraAtras(exp)}
  <path d="M46 104 l-6 12 l12 -5 z M74 104 l6 12 l-12 -5 z" fill="${COR.asa}"/>
  <path class="corpo" d="M30 32 l5 -22 l14 16 z M90 32 l-5 -22 l-14 16 z" fill="${COR.corpo}"/>
  <path d="M36 26 l2 -9 l6 7 z M84 26 l-2 -9 l-6 7 z" fill="${COR.rosto}"/>
  <ellipse class="corpo" cx="60" cy="68" rx="39" ry="45" fill="${COR.corpo}"/>
  <path d="M60 24 C34 24 24 44 29 60 C34 72 48 70 60 66 C72 70 86 72 91 60 C96 44 86 24 60 24 z" fill="${COR.rosto}"/>
  <path d="M52 24 l3 -6 l3 6 M60 22 l3 -7 l3 7 M68 24 l3 -6 l3 6" fill="none" stroke="${COR.contorno}" stroke-width="2.5" stroke-linecap="round"/>
  ${asas(exp)}
  <ellipse cx="60" cy="84" rx="25" ry="26" fill="${COR.barriga}"/>
  <path d="M46 74 q4 5 8 0 q4 5 8 0 q4 5 8 0 M42 84 q4 5 8 0 q4 5 8 0 q4 5 8 0 q4 5 8 0 M46 94 q4 5 8 0 q4 5 8 0 q4 5 8 0" fill="none" stroke="#d9c39b" stroke-width="2" stroke-linecap="round"/>
  <circle cx="46" cy="50" r="12.5" fill="#fff" stroke="${COR.contorno}" stroke-width="1.5"/><circle cx="74" cy="50" r="12.5" fill="#fff" stroke="${COR.contorno}" stroke-width="1.5"/>
  ${olhos(exp)}
  <ellipse cx="33" cy="64" rx="5" ry="3" fill="${COR.laco}" opacity=".35"/><ellipse cx="87" cy="64" rx="5" ry="3" fill="${COR.laco}" opacity=".35"/>
  <path d="${aberto ? 'M55 60 l5 13 l5 -13 z' : 'M55 60 l5 9 l5 -9 z'}" fill="${COR.bico}"/>
  <path d="M41 112 l3 -8 l4 8 M48 112 l1 -8 l4 8 M65 112 l3 -8 l4 8 M72 112 l1 -8 l4 8" fill="none" stroke="${COR.bico}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  ${extraFrente(exp)}
  ${(ACESSORIOS[acessorio] || ACESSORIOS.laco).desenho}
</svg>`;
}

// Balão de fala da Clau (texto já escapado/formatado por quem chama).
export function clauFala(html, exp = 'normal', tamanho = 80) {
  return `<div class="clau-fala">${clau(exp, tamanho)}<div class="balao">${html}</div></div>`;
}
