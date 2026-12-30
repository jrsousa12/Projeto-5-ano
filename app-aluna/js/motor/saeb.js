// Liga questões do app aos descritores do Saeb (regras em fichas-saeb.js).
import { DESCRITORES, REGRAS } from './fichas-saeb.js';

const porCod = new Map(DESCRITORES.map((d) => [d.cod, d]));
export const descritor = (cod) => porCod.get(cod) || null;

// Código do descritor da questão (ex.: "MA-D17") ou null. q.descritor, se existir, manda.
export function descritorDe(q, assuntoId) {
  if (q.descritor !== undefined) return porCod.has(q.descritor) ? q.descritor : null;
  const texto = String(q.enunciado || q.afirmacao || '').replace(/\*\*/g, '').trim().toLowerCase();
  const regra = (REGRAS[assuntoId] || []).find((r) => (!r.hab || r.hab === q.habilidade) && (!r.fig || r.fig === q.figura?.tipo) && (!r.re || r.re.test(texto)));
  return regra?.d || null;
}

// Assuntos que têm questões ligadas ao descritor (para sugerir reforço).
export const assuntosDoDescritor = (cod) =>
  Object.entries(REGRAS).filter(([, regras]) => regras.some((r) => r.d === cod)).map(([aid]) => aid);
