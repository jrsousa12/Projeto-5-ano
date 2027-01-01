// Carrega o índice das matérias e os assuntos (arquivos JSON em conteudo/).
import { previaLigada } from './estado.js';
import { aplicarAjustes } from './motor/ajustes-professor.js';
import { comCalendario } from './motor/calendario.js';
import { hoje as diaDeHoje, diaDeReferencia } from './util/datas.js';

let materias = null;
let indice = null;
let degraus = {}; // reforço: descritor → temas do passo "Degrau" (conteudo/reforco/)
let atividades = [];
let ajustes = null; // questões escondidas/criadas pelo professor (estado.professor)
let calendario = null; // datas do professor (estado.calendario.atual)
const cache = new Map();

async function json(caminho) {
  const r = await fetch(caminho);
  if (!r.ok) throw new Error(`Não abriu ${caminho}`);
  return r.json();
}

export async function iniciarConteudo() {
  [materias, indice, atividades, degraus] = await Promise.all([json('conteudo/materias.json'), json('conteudo/indice.json'),
    json('conteudo/atividades.json').then((d) => d.atividades).catch(() => []), json('conteudo/degraus.json').catch(() => ({}))]);
  return materias.materias;
}

// Matérias com "ativa": false ficam no projeto, mas fora do app (foco em LP e Matemática).
// As datas das provas vêm do calendário do professor, quando há um.
const refHoje = () => diaDeReferencia(diaDeHoje());
const ativas = (ref) => materias.materias.filter((m) => m.ativa !== false).map((m) => comCalendario(m, calendario, ref));
export const listaMaterias = () => ativas(refHoje());
export const listaAtividades = () => atividades;
export function definirAjustes(a) { ajustes = a || null; }
export function definirCalendario(c) { calendario = c || null; }
export function materia(id) {
  const m = materias.materias.find((x) => x.id === id);
  return m && comCalendario(m, calendario, refHoje());
}
export const materiaDoAssunto = (aid) => materias.materias.find((m) => m.assuntos.some((a) => a.id === aid));

// Pronto para a aluna: existe e foi revisado (ou o modo prévia está ligado).
export function disponivel(aid) {
  const i = indice[aid];
  return Boolean(i && (i.revisada || previaLigada()));
}
export const emRevisao = (aid) => Boolean(indice[aid] && !indice[aid].revisada);

export async function assunto(aid) {
  if (!cache.has(aid)) {
    const m = materiaDoAssunto(aid);
    const dados = await json(`conteudo/${m.id}/${aid}.json`);
    // Questões acrescentadas ("nova") só aparecem depois de aprovadas pelo dono, ou no modo prévia.
    if (!previaLigada()) dados.questoes = dados.questoes.filter((q) => !q.nova);
    cache.set(aid, dados);
  }
  const dados = cache.get(aid);
  return ajustes ? { ...dados, questoes: aplicarAjustes(aid, dados.questoes, ajustes) } : dados;
}

// Temas de reforço ficam fora de materias.json: não entram em simulado, prova, missão nem revisão.
export const temasDoDegrau = (cod) => degraus[cod] || [];
export const temaDoDegrau = (id) => json(`conteudo/reforco/${id}.json`);

// Próxima prova a partir de hoje (data e matérias do dia).
// Depois das 12h, as provas de hoje não contam mais (ver diaDeReferencia).
export function proximaProva(hoje, agora = new Date()) {
  const ref = diaDeReferencia(hoje, agora);
  const futuras = ativas(ref).filter((m) => m.prova && m.prova >= ref).sort((a, b) => a.prova.localeCompare(b.prova));
  if (!futuras.length) return null;
  const data = futuras[0].prova;
  return { data, materias: futuras.filter((m) => m.prova === data) };
}
