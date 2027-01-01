// A capivara no lugar da corujinha: mesmas expressões e prêmios, nos 3 humores desenhados (normal, feliz, festa).
import { capivara } from './desenho.js';
import { ENFEITES } from './enfeites.js';

const HUMOR = { feliz: 'feliz', incentivando: 'feliz', surpresa: 'feliz', festa: 'festa', medalha: 'festa' };
const QUADRO = '30 12 260 308'; // sem a folga das bordas: do tamanho da corujinha
const prontos = new Map(); // o desenho é feito uma vez por humor

function base(humor) {
  if (!prontos.has(humor)) prontos.set(humor, capivara.desenho(humor));
  return prontos.get(humor);
}

export function capivaraSvg(exp = 'normal', tamanho = 96, acessorio = 'laco', rotulo = 'Capivara') {
  const e = ENFEITES[acessorio] || ENFEITES.laco;
  // Com enfeite de cabeça, o desenho é pedido sem a laranja: "nada" é uma peça que não existe.
  const desenho = e.cabeca ? capivara.desenho(HUMOR[exp] || 'normal', { cabeca: 'nada' }) : base(HUMOR[exp] || 'normal');
  return desenho.replace(/^<svg class="[^"]*"/, `<svg xmlns="http://www.w3.org/2000/svg" class="clau capivara clau-${exp}" width="${tamanho}" height="${tamanho}"`)
    .replace('viewBox="0 0 320 320"', `viewBox="${QUADRO}"`)
    .replace(/aria-label="[^"]*"/, `aria-label="${rotulo}"`)
    .replace(/<\/svg>$/, `${e.cabeca || ''}${e.extra || ''}</svg>`);
}

// Só a cabeça, para o ícone no lugar do 🦉.
export const capivaraCabeca = () => capivaraSvg('normal', 64, 'nenhum').replace(`viewBox="${QUADRO}"`, 'viewBox="56 30 208 208"');
