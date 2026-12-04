// Monte a palavra (#montepalavra): o radical do verbo fica pronto (cant-) e a aluna escolhe a terminação
// (-ávamos) pela pessoa e pelo tempo. Só verbos regulares (modelos-verbos.js), conjugados por conjugar.js.
import { conjugar, TEMPOS, PESSOAS, PREFIXO_SUB } from './conjugar.js';
import { VERBOS } from './modelos-verbos.js';
import { embaralhar } from '../util/sorteio.js';

export const RODADAS_PALAVRA = 8;
const REGULARES = [...VERBOS.ar, ...VERBOS.er, ...VERBOS.ir];
const escolher = (al, l) => l[Math.floor(al() * l.length)];

// { verbo, radical, tempo, pessoa, quem, terminacao, forma, opcoes (4 terminações) }
export function sortearPalavra(al = Math.random) {
  const verbo = escolher(al, REGULARES);
  const radical = verbo.slice(0, -2);
  const tempos = Object.keys(TEMPOS);
  const tempo = escolher(al, tempos);
  const pessoa = Math.floor(al() * PESSOAS.length);
  const forma = conjugar(verbo, tempo, pessoa);
  const fim = (f) => f.slice(radical.length);
  const terminacao = fim(forma);
  // Distratores: mesma pessoa em outro tempo e mesmo tempo em outra pessoa (erros típicos).
  const vizinhas = [...tempos.map((t) => fim(conjugar(verbo, t, pessoa))), ...PESSOAS.map((_, p) => fim(conjugar(verbo, tempo, p)))];
  const distratores = embaralhar([...new Set(vizinhas)].filter((t) => t !== terminacao), al).slice(0, 3);
  const quem = `${tempo.startsWith('sub') ? `${PREFIXO_SUB[tempo]} ` : ''}${PESSOAS[pessoa]}`;
  return { verbo, radical, tempo, pessoa, quem, terminacao, forma, opcoes: embaralhar([terminacao, ...distratores], al) };
}

export function montarRodadaPalavra(al = Math.random, total = RODADAS_PALAVRA) {
  const itens = [];
  while (itens.length < total) {
    const it = sortearPalavra(al);
    if (!itens.some((x) => x.forma === it.forma)) itens.push(it);
  }
  return itens;
}
