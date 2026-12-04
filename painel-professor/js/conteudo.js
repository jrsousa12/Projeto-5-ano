// Conteúdo lido da pasta do app da aluna: matérias, índice (o que está aprovado), habilidades e assuntos.
const BASE = '../app-aluna/conteudo/';
let materias = [];
let indice = {};
let habilidades = {};
const cache = new Map();

const json = async (f) => { const r = await fetch(BASE + f); if (!r.ok) throw new Error(f); return r.json(); };

export async function iniciarConteudo() {
  const [m, i, h] = await Promise.all([json('materias.json'), json('indice.json'), json('habilidades.json')]);
  materias = m.materias; indice = i; habilidades = h;
}

export const listaMaterias = () => materias;
export const pronto = (aid) => Boolean(indice[aid]?.revisada);
export const textoHabilidade = (cod) => habilidades[cod] || '';

export function infoAssunto(aid) {
  for (const m of materias) {
    const a = m.assuntos.find((x) => x.id === aid);
    if (a) return { m, a };
  }
  return null;
}
export const tituloAssunto = (aid) => { const i = infoAssunto(aid); return i ? `${i.m.icone} ${i.a.titulo}` : aid; };

export async function assunto(aid) {
  if (!cache.has(aid)) {
    const dados = await json(`${infoAssunto(aid).m.id}/${aid}.json`);
    dados.questoes = dados.questoes.filter((q) => !q.nova); // só as aprovadas
    cache.set(aid, dados);
  }
  return cache.get(aid);
}
