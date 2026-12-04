// Conjugador da Clau: tabela de um verbo num tempo, com cada forma partida em radical + terminação
// (a terminação aparece colorida). Irregulares (pôr e derivados, ter, ser, haver, estar) vêm inteiros, marcados.
import { conjugar, TEMPOS, PESSOAS, PREFIXO_SUB } from './conjugar.js';
import { IRREGULARES } from './verbos-irregulares.js';
import { VERBOS } from './modelos-verbos.js';

export const VERBOS_CONJUGADOR = [...VERBOS.ar, ...VERBOS.er, ...VERBOS.ir, ...VERBOS.por, ...VERBOS.aux];
export const FUTUROS = ['ind-fut', 'ind-futpret'];
const PRONOMES = ['eu', 'tu', 'ele/ela', 'nós', 'vós', 'eles/elas'];

export const ehIrregular = (inf) => Boolean(IRREGULARES[inf]) || /por$/.test(inf);

export function grupoDoVerbo(inf) {
  if (ehIrregular(inf)) return IRREGULARES[inf] && inf !== 'pôr' ? 'verbo auxiliar (irregular)' : 'verbo pôr e derivados (2ª conjugação, irregular)';
  return { ar: '1ª conjugação (-AR)', er: '2ª conjugação (-ER)', ir: '3ª conjugação (-IR)' }[inf.slice(-2)];
}

// [{ pronome, radical, fim, forma }]: regulares partidos; no futuro o "radical" é o infinitivo inteiro.
export function tabelaConjugacao(inf, tempo) {
  if (!TEMPOS[tempo] || !VERBOS_CONJUGADOR.includes(inf)) return null;
  const irregular = ehIrregular(inf);
  const base = FUTUROS.includes(tempo) ? inf : inf.slice(0, -2);
  const prefixo = PREFIXO_SUB[tempo] ? `${PREFIXO_SUB[tempo]} ` : '';
  return PESSOAS.map((_, p) => {
    const forma = conjugar(inf, tempo, p);
    const partido = !irregular && forma.startsWith(base);
    return { pronome: prefixo + PRONOMES[p], forma, radical: partido ? base : '', fim: partido ? forma.slice(base.length) : forma };
  });
}

export { TEMPOS };
