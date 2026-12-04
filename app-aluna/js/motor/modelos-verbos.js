// Questões de verbos sorteadas (Português): quais verbos, tempos e tipos de pergunta cada assunto usa.
// **Calibrar aqui** (listas de verbos, níveis, habilidades), não no motor (verbos-sorteados.js).
// Verbos regulares sem mudança de grafia (nada de -car, -gar, -çar, -ger) e com particípio regular.
export const VERBOS = {
  ar: ['cantar', 'falar', 'andar', 'desenhar', 'cortar', 'gostar', 'pular', 'nadar', 'estudar', 'ajudar', 'morar', 'lavar', 'cozinhar', 'conversar'],
  er: ['vender', 'comer', 'correr', 'beber', 'aprender', 'receber', 'varrer', 'bater', 'entender', 'esconder', 'responder'],
  ir: ['partir', 'dividir', 'assistir', 'decidir', 'discutir', 'permitir', 'unir', 'insistir', 'garantir', 'resistir'],
  por: ['pôr', 'compor', 'repor', 'dispor', 'propor'],
  aux: ['ter', 'ser', 'haver', 'estar'],
};
const REGULARES = [...VERBOS.ar, ...VERBOS.er, ...VERBOS.ir];

const IND = ['ind-pres', 'ind-imperf', 'ind-perf', 'ind-mqp', 'ind-fut', 'ind-futpret'];
const SUB = ['sub-pres', 'sub-imperf', 'sub-fut'];

// Um conjunto de modelos por conjugação regular (-ar, -er, -ir).
const regulares = (aid, verbos) => [
  { assunto: aid, id: 'conjugar-ind', gerador: 'conjugar', verbos, tempos: IND, habilidade: 'EF05LP05', nivel: 1 },
  { assunto: aid, id: 'conjugar-sub', gerador: 'conjugar', verbos, tempos: SUB, habilidade: 'EF06LP04', nivel: 2 },
  { assunto: aid, id: 'tempo', gerador: 'tempo', verbos, tempos: IND, habilidade: 'EF05LP05', nivel: 2 },
  { assunto: aid, id: 'plural', gerador: 'plural', verbos, tempos: IND, habilidade: 'EF05LP05', nivel: 2 },
  { assunto: aid, id: 'nominais', gerador: 'nominais', verbos, tempos: IND, habilidade: 'EF06LP04', nivel: 1 },
  { assunto: aid, id: 'imperativo', gerador: 'imperativo', verbos, habilidade: 'EF06LP04', nivel: 3 },
];

export const MODELOS_VERBOS = [
  ...regulares('lp-verbos-1conj', VERBOS.ar),
  ...regulares('lp-verbos-2conj', VERBOS.er),
  ...regulares('lp-verbos-3conj', VERBOS.ir),
  { assunto: 'lp-verbo-por', id: 'conjugar-ind', gerador: 'conjugar', verbos: VERBOS.por, tempos: IND, habilidade: 'EF06LP04', nivel: 1 },
  { assunto: 'lp-verbo-por', id: 'conjugar-sub', gerador: 'conjugar', verbos: VERBOS.por, tempos: SUB, habilidade: 'EF06LP04', nivel: 2 },
  { assunto: 'lp-verbo-por', id: 'tempo', gerador: 'tempo', verbos: VERBOS.por, tempos: [...IND, ...SUB], habilidade: 'EF06LP04', nivel: 3 },
  { assunto: 'lp-verbo-por', id: 'plural', gerador: 'plural', verbos: VERBOS.por, tempos: IND, habilidade: 'EF05LP06', nivel: 2 },
  { assunto: 'lp-verbo-por', id: 'conjugacao', gerador: 'conjugacao', verbos: VERBOS.por, habilidade: 'EF06LP04', nivel: 1 },
  { assunto: 'lp-verbo-por', id: 'imperativo', gerador: 'imperativo', verbos: VERBOS.por, habilidade: 'EF06LP04', nivel: 3 },
  { assunto: 'lp-verbos-auxiliares', id: 'conjugar-ind', gerador: 'conjugar', verbos: VERBOS.aux, tempos: IND, habilidade: 'EF05LP05', nivel: 1 },
  { assunto: 'lp-verbos-auxiliares', id: 'conjugar-sub', gerador: 'conjugar', verbos: VERBOS.aux, tempos: SUB, habilidade: 'EF06LP04', nivel: 2 },
  { assunto: 'lp-verbos-auxiliares', id: 'tempo', gerador: 'tempo', verbos: VERBOS.aux, tempos: IND, habilidade: 'EF05LP05', nivel: 2 },
  { assunto: 'lp-verbos-auxiliares', id: 'auxiliar', gerador: 'auxiliar', verbos: REGULARES, habilidade: 'EF06LP04', nivel: 2 },
  { assunto: 'lp-verbos-auxiliares', id: 'imperativo', gerador: 'imperativo', verbos: VERBOS.aux, habilidade: 'EF06LP04', nivel: 3 },
  { assunto: 'lp-verbos', id: 'conjugacao', gerador: 'conjugacao', verbos: [...REGULARES, ...VERBOS.por], habilidade: 'EF05LP05', nivel: 1 },
  { assunto: 'lp-verbos', id: 'tempo', gerador: 'tempo', verbos: REGULARES, tempos: ['ind-pres', 'ind-perf', 'ind-fut'], habilidade: 'EF05LP05', nivel: 1 },
  { assunto: 'lp-verbos', id: 'plural', gerador: 'plural', verbos: REGULARES, tempos: ['ind-pres', 'ind-perf', 'ind-fut'], habilidade: 'EF05LP06', nivel: 2 },
  { assunto: 'lp-verbos', id: 'nominais', gerador: 'nominais', verbos: REGULARES, tempos: IND, habilidade: 'EF05LP05', nivel: 2 },
];
