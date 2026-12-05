// Fichas de ideias erradas (ferramentas/fichas/teoria/<materia>.json) → sugestões de distratores.
// Regra 8 da receita motor-teoria.md: até 2 sugestões por questão (multipla/lacuna). Só sugere; nunca altera.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ } from './arquivos.js';

const semAcento = (t) => String(t ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const PASTA = join(RAIZ, 'ferramentas', 'fichas', 'teoria');

// Formato da ficha: lista de erros (vazia = ficha certa).
export function checarFicha(ficha) {
  const erros = [];
  if (!Array.isArray(ficha?.teoria)) return ['falta a lista "teoria"'];
  ficha.teoria.forEach((x, i) => {
    const onde = `item ${i + 1}`;
    if (!Array.isArray(x.palavras) || x.palavras.length < 2) erros.push(`${onde}: "palavras" precisa de 2 ou mais`);
    else if (x.palavras.some((p) => typeof p !== 'string' || p !== semAcento(p).trim() || !p)) erros.push(`${onde}: palavras sem acento, minúsculas`);
    if (!String(x.ideia ?? '').trim()) erros.push(`${onde}: falta "ideia"`);
    if (!String(x.por_que ?? '').trim()) erros.push(`${onde}: falta "por_que"`);
  });
  return erros;
}

const cache = new Map();
export function carregarFicha(materia) {
  if (!cache.has(materia)) {
    const arq = join(PASTA, `${materia}.json`);
    cache.set(materia, existsSync(arq) ? JSON.parse(readFileSync(arq, 'utf8')) : { teoria: [] });
  }
  return cache.get(materia);
}

// Plural → singular só nas formas que mudam o começo da palavra (frações → fracao, animais → animal).
const singular = (t) => t.replace(/[oa]es$/, 'ao').replace(/ais$/, 'al').replace(/eis$/, 'el');

// Uma ideia liga à questão quando 2+ palavras da ficha começam alguma palavra do enunciado.
export function sugerir(q, ficha, max = 2) {
  if (!['multipla', 'lacuna'].includes(q.tipo)) return [];
  const termos = (semAcento(q.enunciado).match(/[a-z0-9]+/g) || []).flatMap((t) => [t, singular(t)]);
  const ja = new Set((q.alternativas || []).map((x) => semAcento(x).trim()));
  return (ficha?.teoria || [])
    .map((x) => ({ ...x, acertos: x.palavras.filter((p) => termos.some((t) => t.startsWith(p))).length }))
    .filter((x) => x.acertos >= 2 && !ja.has(semAcento(x.ideia).trim()))
    .sort((a, b) => b.acertos - a.acertos)
    .slice(0, max)
    .map(({ ideia, por_que }) => ({ ideia, por_que }));
}

// Sugestões de um assunto inteiro: [{ id, sugestoes }] só das questões que têm alguma.
export function sugestoesAssunto(a, ficha = carregarFicha(a.materia)) {
  return (a.questoes || []).map((q) => ({ id: q.id, sugestoes: sugerir(q, ficha) })).filter((x) => x.sugestoes.length);
}
