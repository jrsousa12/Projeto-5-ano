// Escrever certo (#escrita; EF05LP01): falta um pedaço da palavra ou da frase; escolher como se escreve.
// Adaptado do Ler e Brincar (30/12). Rodada: { antes, depois, certa, figura, opcoes, inteira, explica }.
import { embaralhar } from '../util/sorteio.js';
import { FAMILIAS, RODADAS_ESCRITA } from './fichas-escrita.js';

// 'ga[rr]afa 🍾' → { antes: 'ga', certa: 'rr', depois: 'afa', figura: '🍾' }
export function lerMolde(molde) {
  const [, antes, certa, resto] = molde.match(/^(.*)\[(.+)\](.*)$/);
  const [, depois, figura] = resto.match(/^(.*?)\s*(\p{Extended_Pictographic}\uFE0F?)?$/u);
  return { antes, certa, depois, figura: figura || '' };
}

export function montarPalavra(familia, molde, al) {
  const p = lerMolde(molde);
  const inteira = `${p.antes}${p.certa === '(nada)' ? '' : p.certa}${p.depois}`;
  return { ...p, familia: familia.id, opcoes: embaralhar(familia.opcoes, al), inteira,
    explica: `<strong>${inteira}</strong><br>${familia.regra}` };
}

// Uma palavra de cada família, em ordem sorteada (famílias diferentes na mesma rodada).
export const montarRodadaEscrita = (al = Math.random) => embaralhar(FAMILIAS, al).slice(0, RODADAS_ESCRITA)
  .map((f) => montarPalavra(f, embaralhar(f.palavras, al)[0], al));
