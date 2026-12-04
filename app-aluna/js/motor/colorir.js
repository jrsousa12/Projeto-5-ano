// Prêmio colorível: terminar uma matéria (estrela em todos os assuntos da prova liberados) libera
// o desenho dela para pintar. Pinturas guardadas em estado.pinturas = { desenho: { regiao: cor } }.
import { DESENHOS, PALETA } from '../colorir-desenhos.js';

export function materiaConcluida(estado, aids) {
  return aids.length > 0 && aids.every((aid) => (estado.assuntos[aid]?.estrelas || 0) >= 1);
}

// aidsPorMateria: { matéria: [assuntos da prova liberados] } → desenhos liberados, na ordem do arquivo.
export function desenhosLiberados(estado, aidsPorMateria) {
  return Object.entries(DESENHOS).filter(([, d]) => materiaConcluida(estado, aidsPorMateria[d.materia] || [])).map(([id]) => id);
}

// Clau: partes com nome; desenhos em arquivo: "p0" … "p<regioes-1>".
function regiaoValida(d, regiao) {
  if (d.partes) return d.partes.some((p) => p.regiao === regiao);
  const m = /^p(\d+)$/.exec(regiao);
  return Boolean(m) && Number(m[1]) < d.regioes;
}

export function pintar(estado, desenho, regiao, cor) {
  const d = DESENHOS[desenho];
  if (!d || !regiaoValida(d, regiao) || !PALETA.includes(cor)) return false;
  ((estado.pinturas ||= {})[desenho] ||= {})[regiao] = cor;
  return true;
}

export function apagarPintura(estado, desenho) {
  if (estado.pinturas) delete estado.pinturas[desenho];
}

export const corDe = (estado, desenho, regiao) => estado.pinturas?.[desenho]?.[regiao] || '#ffffff';
