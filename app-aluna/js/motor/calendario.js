// Calendário do professor (chega por link #c=..., sempre inteiro: o mais novo substitui o anterior).
// { id: momento em base 36, itens: [{ i: id, t: prova|trabalho|entrega, m: matéria, d: data, r: recado, a: [assuntos da prova] }] }
// Na aluna: estado.calendario = { atual, feitos: { id do item: true } }. Funções puras, também usadas pelo painel.
import { somarDias, diasEntre } from '../util/datas.js';

export const TIPOS_CALENDARIO = {
  prova: { icone: '📝', nome: 'Prova' },
  trabalho: { icone: '✂️', nome: 'Trabalho' },
  entrega: { icone: '📬', nome: 'Entrega' },
};
const DIAS_PASSADOS = 14; // o que passou há mais tempo não vai no link nem aparece para a aluna
const MAX_ITENS = 60;

const dataValida = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && somarDias(d, 0) === d;
const itemValido = (x) => Boolean(x && typeof x.i === 'string' && Object.hasOwn(TIPOS_CALENDARIO, x.t) && typeof x.m === 'string' && dataValida(x.d));

function limparItem(x) {
  const a = x.t === 'prova' && Array.isArray(x.a) ? x.a.filter((id) => typeof id === 'string').slice(0, 40) : [];
  return { i: x.i, t: x.t, m: x.m, d: x.d, r: String(x.r || '').slice(0, 120), a };
}

const porData = (a, b) => a.d.localeCompare(b.d) || a.i.localeCompare(b.i);
const momento = (cal) => parseInt(cal?.id || '', 36) || 0;

// Guarda o calendário na aluna. Devolve 'novo', 'antigo' (link velho aberto de novo: não troca) ou null (link estragado).
export function receberCalendario(estado, cal) {
  if (!cal || typeof cal.id !== 'string' || !momento(cal) || !Array.isArray(cal.itens)) return null;
  const c = (estado.calendario ||= { atual: null, feitos: {} });
  if (momento(cal) < momento(c.atual)) return 'antigo';
  c.atual = { id: cal.id, itens: cal.itens.filter(itemValido).slice(0, MAX_ITENS).map(limparItem).sort(porData) };
  const existe = new Set(c.atual.itens.map((x) => x.i));
  c.feitos = Object.fromEntries(Object.keys(c.feitos || {}).filter((id) => existe.has(id)).map((id) => [id, true]));
  return 'novo';
}

// Painel: troca a lista de itens e dá um id novo (sempre maior que o anterior).
export function novoCalendario(cal, itens, agora = Date.now()) {
  return { id: Math.max(agora, momento(cal) + 1).toString(36), itens: [...itens].sort(porData) };
}
export const calendarioParaLink = (cal, hoje) => ({ id: cal.id, itens: cal.itens.filter((x) => x.d >= somarDias(hoje, -DIAS_PASSADOS)) });

// Data da prova da matéria pelo calendário: a próxima a partir de `ref`; sem próxima, a última que passou.
// Sem prova no calendário: vale a data antiga do app só se já passou. assuntosProva: os marcados ([] = todos).
export function comCalendario(m, cal, ref) {
  if (!cal) return m;
  const provas = cal.itens.filter((x) => x.t === 'prova' && x.m === m.id).sort(porData);
  const data = (provas.find((x) => x.d >= ref) || provas[provas.length - 1])?.d;
  if (!data) return m.prova && m.prova < ref ? m : { ...m, prova: null, provaAdiada: Boolean(m.prova || m.provaAdiada) };
  const doDia = provas.filter((x) => x.d === data);
  const todos = data < ref || doDia.some((x) => !x.a?.length);
  return { ...m, prova: data, assuntosProva: todos ? [] : [...new Set(doDia.flatMap((x) => x.a))] };
}

// Lista da aluna, por data: itens do calendário + tarefas com prazo. `ref` = 1º dia cujas provas ainda contam.
// Prova que passou some; trabalho, entrega e tarefa sem fazer ficam em "atrasados" por alguns dias.
// tarefas = [{ id, p: prazo, completa }]
export function agenda(estado, tarefas, hoje, ref = hoje) {
  const { atual, feitos = {} } = estado.calendario || {};
  const itens = [
    ...(atual?.itens || []).map((x) => ({ ...x, feito: Boolean(feitos[x.i]) })),
    ...tarefas.filter((t) => t.p).map((t) => ({ i: t.id, t: 'tarefa', m: '', d: t.p, r: t.m || '', a: [], feito: t.completa })),
  ].sort(porData).map((x) => ({ ...x, faltam: diasEntre(hoje, x.d) }));
  return {
    proximos: itens.filter((x) => x.d >= (x.t === 'prova' ? ref : hoje)),
    atrasados: itens.filter((x) => x.t !== 'prova' && !x.feito && x.d < hoje && x.faltam >= -DIAS_PASSADOS),
  };
}

export function marcarFeito(estado, id, feito) {
  const c = estado.calendario;
  if (!c?.atual?.itens.some((x) => x.i === id && x.t !== 'prova')) return false;
  if (feito) c.feitos[id] = true; else delete c.feitos[id];
  return true;
}

export const textoFaltam = (n) => (n === 0 ? 'É hoje!' : n === 1 ? 'É amanhã!' : n > 1 ? `Faltam ${n} dias` : n === -1 ? 'Passou ontem' : `Passou há ${-n} dias`);
