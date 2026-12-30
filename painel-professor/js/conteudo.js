// Conteúdo lido da pasta do app da aluna: matérias, índice (o que está aprovado), habilidades, assuntos e atividades de casa.
// assunto() já aplica os ajustes do professor (questões escondidas/criadas); assuntoOriginal() é o arquivo puro.
import { aplicarAjustes } from '../../app-aluna/js/motor/ajustes-professor.js';
import { comCalendario } from '../../app-aluna/js/motor/calendario.js';
import { hoje } from '../../app-aluna/js/util/datas.js';
const BASE = '../app-aluna/conteudo/';
let materias = [];
let indice = {};
let habilidades = {};
let atividades = [];
let ajustes = null;
let calendario = null;
const cache = new Map();

const json = async (f) => { const r = await fetch(BASE + f); if (!r.ok) throw new Error(f); return r.json(); };

export async function iniciarConteudo() {
  const [m, i, h, at] = await Promise.all([json('materias.json'), json('indice.json'), json('habilidades.json'),
    json('atividades.json').then((d) => d.atividades).catch(() => [])]);
  materias = m.materias; indice = i; habilidades = h; atividades = at;
}

export function definirCalendario(c) { calendario = c || null; }
// Datas das provas: as do calendário do professor, quando há um. Matérias com "ativa": false ficam no projeto, mas fora do app.
export const listaMaterias = () => materias.filter((m) => m.ativa !== false).map((m) => comCalendario(m, calendario, hoje()));
// Atividades de casa só das matérias ativas.
export const listaAtividades = () => atividades.filter((x) => {
  const i = infoAssunto(x.assunto);
  return !i || i.m.ativa !== false;
});
export function definirAjustes(a) { ajustes = a || null; }
export const pronto = (aid) => Boolean(indice[aid]?.revisada);
export const textoHabilidade = (cod) => habilidades[cod] || '';

// Assuntos prontos (de matérias ativas) que trabalham a habilidade, para sugerir reforço.
export const assuntosDaHabilidade = (cod) => listaMaterias().flatMap((m) =>
  m.assuntos.filter((a) => pronto(a.id) && a.habilidades?.includes(cod)).map((a) => ({ id: a.id, titulo: a.titulo, icone: m.icone })));

export function infoAssunto(aid) {
  for (const m of materias) {
    const a = m.assuntos.find((x) => x.id === aid);
    if (a) return { m, a };
  }
  return null;
}
export const tituloAssunto = (aid) => { const i = infoAssunto(aid); return i ? `${i.m.icone} ${i.a.titulo}` : aid; };

export async function assunto(aid) {
  const dados = await assuntoOriginal(aid);
  return ajustes ? { ...dados, questoes: aplicarAjustes(aid, dados.questoes, ajustes) } : dados;
}

export async function assuntoOriginal(aid) {
  if (!cache.has(aid)) {
    const dados = await json(`${infoAssunto(aid).m.id}/${aid}.json`);
    dados.questoes = dados.questoes.filter((q) => !q.nova); // só as aprovadas
    cache.set(aid, dados);
  }
  return cache.get(aid);
}
