// Conjugação dos verbos estudados em sala: regulares (-ar, -er, -ir) por regra e
// pôr, ter, ser, haver e estar pelas tabelas do livro (roteiros/material-sala/lp-verbo*.md).
// Pessoas: 0 eu · 1 tu · 2 ele/ela · 3 nós · 4 vós · 5 eles/elas.
import { IRREGULARES } from './verbos-irregulares.js';

export const TEMPOS = {
  'ind-pres': 'presente do indicativo',
  'ind-imperf': 'pretérito imperfeito do indicativo',
  'ind-perf': 'pretérito perfeito do indicativo',
  'ind-mqp': 'pretérito mais-que-perfeito do indicativo',
  'ind-fut': 'futuro do presente do indicativo',
  'ind-futpret': 'futuro do pretérito do indicativo',
  'sub-pres': 'presente do subjuntivo',
  'sub-imperf': 'pretérito imperfeito do subjuntivo',
  'sub-fut': 'futuro do subjuntivo',
};
export const PREFIXO_SUB = { 'sub-pres': 'que', 'sub-imperf': 'se', 'sub-fut': 'quando' };
export const PESSOAS = ['eu', 'tu', 'ele', 'nós', 'vós', 'eles'];
export const NOME_PESSOA = ['1ª pessoa do singular (eu)', '2ª pessoa do singular (tu)', '3ª pessoa do singular (ele/ela)',
  '1ª pessoa do plural (nós)', '2ª pessoa do plural (vós)', '3ª pessoa do plural (eles/elas)'];
// Imperativo: tu, você, nós, vós, vocês.
export const PESSOAS_IMP = ['tu', 'você', 'nós', 'vós', 'vocês'];

// Terminações dos regulares (radical = infinitivo sem -ar/-er/-ir; "+" = infinitivo inteiro).
const T = (s) => s.split(' ');
const TERMINACOES = {
  ar: {
    'ind-pres': T('o as a amos ais am'), 'ind-imperf': T('ava avas ava ávamos áveis avam'),
    'ind-perf': T('ei aste ou amos astes aram'), 'ind-mqp': T('ara aras ara áramos áreis aram'),
    'sub-pres': T('e es e emos eis em'), 'sub-imperf': T('asse asses asse ássemos ásseis assem'),
    'sub-fut': T('ar ares ar armos ardes arem'),
  },
  er: {
    'ind-pres': T('o es e emos eis em'), 'ind-imperf': T('ia ias ia íamos íeis iam'),
    'ind-perf': T('i este eu emos estes eram'), 'ind-mqp': T('era eras era êramos êreis eram'),
    'sub-pres': T('a as a amos ais am'), 'sub-imperf': T('esse esses esse êssemos êsseis essem'),
    'sub-fut': T('er eres er ermos erdes erem'),
  },
  ir: {
    'ind-pres': T('o es e imos is em'), 'ind-imperf': T('ia ias ia íamos íeis iam'),
    'ind-perf': T('i iste iu imos istes iram'), 'ind-mqp': T('ira iras ira íramos íreis iram'),
    'sub-pres': T('a as a amos ais am'), 'sub-imperf': T('isse isses isse íssemos ísseis issem'),
    'sub-fut': T('ir ires ir irmos irdes irem'),
  },
};
const FUTUROS = { 'ind-fut': T('ei ás á emos eis ão'), 'ind-futpret': T('ia ias ia íamos íeis iam') };

export const conjugacaoDe = (inf) => (/(p|P)[oô]r$/.test(inf) ? 2 : { ar: 1, er: 2, ir: 3 }[inf.slice(-2)]);
const terminacao = (inf) => inf.slice(-2);

// Forma regular (também serve para "errar de propósito": conjugar com as terminações de outra conjugação).
export function regular(inf, tempo, pessoa, como = terminacao(inf)) {
  if (FUTUROS[tempo]) return inf + FUTUROS[tempo][pessoa];
  return inf.slice(0, -2) + TERMINACOES[como][tempo][pessoa];
}

// Derivados de pôr (compor, repor…): prefixo + forma de pôr ("pôr" perde o acento: compor).
function irregular(inf) {
  if (IRREGULARES[inf]) return { t: IRREGULARES[inf], pre: '' };
  const m = inf.match(/^(.+)por$/);
  return m ? { t: IRREGULARES.pôr, pre: m[1] } : null;
}
const comPrefixo = (pre, forma) => (pre ? pre + forma.replace(/^pôr/, 'por') : forma);

export function conjugar(inf, tempo, pessoa) {
  const ir = irregular(inf);
  if (ir) return comPrefixo(ir.pre, T(ir.t[tempo])[pessoa]);
  return regular(inf, tempo, pessoa);
}

// Imperativo (afirmativo ou negativo, sem o "não"), pessoa 0..4 de PESSOAS_IMP.
export function imperativo(inf, afirmativo, pessoa) {
  const ir = irregular(inf);
  if (ir) return comPrefixo(ir.pre, T(ir.t[afirmativo ? 'imp-afirm' : 'imp-neg'])[pessoa]);
  const sub = [1, 2, 3, 4, 5].map((p) => conjugar(inf, 'sub-pres', p)); // tu, ele, nós, vós, eles
  if (!afirmativo) return sub[pessoa];
  if (pessoa === 0) return conjugar(inf, 'ind-pres', 1).slice(0, -1); // tu cantas → canta
  if (pessoa === 3) return conjugar(inf, 'ind-pres', 4).slice(0, -1); // vós cantais → cantai
  return sub[pessoa];
}

// Formas nominais: infinitivo, gerúndio e particípio.
export function nominais(inf) {
  const ir = irregular(inf);
  if (ir) return { infinitivo: inf, gerundio: comPrefixo(ir.pre, ir.t.ger), participio: comPrefixo(ir.pre, ir.t.part) };
  const r = inf.slice(0, -2);
  const t = terminacao(inf);
  return { infinitivo: inf, gerundio: r + { ar: 'ando', er: 'endo', ir: 'indo' }[t], participio: r + { ar: 'ado', er: 'ido', ir: 'ido' }[t] };
}

// Em quais tempos aparece esta forma (para não perguntar o tempo de uma forma que serve a dois).
export function temposDaForma(inf, forma) {
  return Object.keys(TEMPOS).filter((t) => [0, 1, 2, 3, 4, 5].some((p) => conjugar(inf, t, p) === forma));
}
