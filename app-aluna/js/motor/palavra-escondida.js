// Jogo "Palavra escondida" (#palavraescondida): a aluna toca na 1ª e na última letra de um pedaço da
// palavra grande; se o pedaço for uma das palavras escondidas, ela é achada. Ficha: fichas-palavra-escondida.js.
// Habilidade: EF05LP01 (grafia das palavras), adaptada: olhar letra por letra.
import { embaralhar } from '../util/sorteio.js';
import { PALAVRAS_ESCONDIDAS } from './fichas-palavra-escondida.js';

export const RODADAS_ESCONDIDA = 6;
export const HABILIDADE_ESCONDIDA = 'EF05LP01';
export const TIPOS_ESCONDIDA = {
  animal: { emoji: '🐾', nome: 'um animal' },
  nome: { emoji: '🙋', nome: 'um nome de pessoa' },
  palavra: { emoji: '📝', nome: 'uma palavra' },
};

const minusc = (t) => t.toLocaleLowerCase('pt-BR');
export const letras = (palavra) => [...palavra];

export const montarRodadaEscondida = (al = Math.random) =>
  embaralhar(PALAVRAS_ESCONDIDAS, al).slice(0, RODADAS_ESCONDIDA);

// Pedaço da palavra entre as letras i e j (em qualquer ordem), ou '' se for uma letra só.
export function pedaco(palavra, i, j) {
  const [a, b] = i <= j ? [i, j] : [j, i];
  return a === b ? '' : letras(palavra).slice(a, b + 1).join('');
}

// Qual escondida (índice) é o pedaço marcado; -1 se não for nenhuma. Não liga para maiúscula.
export function acharEscondida(item, i, j) {
  const p = minusc(pedaco(item.palavra, i, j));
  return p ? item.escondidas.findIndex((e) => minusc(e.p) === p) : -1;
}

// Onde a escondida aparece (1ª vez): [início, fim] em letras.
export function posicao(item, k) {
  const ls = letras(minusc(item.palavra));
  const alvo = letras(minusc(item.escondidas[k].p));
  for (let s = 0; s + alvo.length <= ls.length; s++) {
    if (alvo.every((c, t) => ls[s + t] === c)) return [s, s + alvo.length - 1];
  }
  return null;
}

const juntarE = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} e ${l.at(-1)}` : l[0]);
export const resumoEscondida = (item) => `${item.palavra} esconde: ${juntarE(item.escondidas.map((e) => `${TIPOS_ESCONDIDA[e.tipo].emoji} ${e.p}`))}.`;
