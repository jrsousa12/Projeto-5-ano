// Relatório da aluna para o professor (vai por link, #r=...). Formato curto para caber no WhatsApp:
// { v, n: nome, d: data, a: { assunto: [lido, melhor %, estrelas, rodadas] }, h: { habilidade: [acertos, erros, últimas 10 respostas em 1/0] },
//   q: { descritor do Saeb: igual a h }, p: ponto de partida { descritor: [pontos no 1º, pontos no último, data] },
//   l: trilha { descritor: [passo, revendo cartões, vezes sem bater a meta, desde, data de lembrar, data da conclusão] },
//   dg: Degrau { descritor: [rodadas, acertos, questões, data] } (fora das estatísticas do 5º ano),
//   c: { assunto: questões no caderno }, m: medalhas, s: dias estudados (14 dias), r: últimas rodadas, t: tarefas recebidas,
//   k: recordes dos jogos e desafios, f: atividades de casa feitas, e: id dos ajustes do professor recebidos,
//   g: calendário { i: id do calendário recebido, f: itens marcados como feitos } }
import { somarDias } from '../util/datas.js';

const VERSAO_RELATORIO = 1;

export function montarRelatorio(estado, hoje) {
  const a = {};
  Object.entries(estado.assuntos).forEach(([id, x]) => {
    a[id] = [x.lido ? 1 : 0, Math.round((x.melhor || 0) * 100), x.estrelas || 0, x.rodadas || 0];
  });
  const h = {};
  Object.entries(estado.habilidades).forEach(([cod, x]) => { h[cod] = [x.acertos, x.erros, x.recentes || '']; });
  const q = {};
  Object.entries(estado.descritores || {}).forEach(([cod, x]) => { q[cod] = [x.acertos, x.erros, x.recentes || '']; });
  const p = {};
  Object.entries(estado.diagnostico?.resultados || {}).forEach(([cod, x]) => { p[cod] = [x.inicio, x.pts, x.data]; });
  const l = {};
  Object.entries(estado.trilha || {}).forEach(([cod, x]) => { l[cod] = [x.passo, x.rever ? 1 : 0, x.voltas, x.desde, x.lembrar, x.concluida]; });
  const dg = {};
  Object.entries(estado.degrau || {}).forEach(([cod, x]) => { dg[cod] = [x.rodadas, x.acertos, x.total, x.data]; });
  const c = {};
  Object.values(estado.caderno).forEach((x) => { c[x.assunto] = (c[x.assunto] || 0) + 1; });
  const desde = somarDias(hoje, -13);
  return {
    v: VERSAO_RELATORIO,
    n: estado.nome,
    d: hoje,
    a, h, q, p, l, dg, c,
    m: Object.keys(estado.medalhas).length,
    s: estado.dias.filter((d) => d >= desde),
    r: estado.historico.slice(-15).map((x) => [x.data, x.assunto, x.acertos, x.total]),
    t: Object.keys(estado.tarefas || {}),
    k: estado.recordes || {},
    f: Object.keys(estado.casa || {}),
    e: estado.professor?.id || '',
    g: { i: estado.calendario?.atual?.id || '', f: Object.keys(estado.calendario?.feitos || {}) },
  };
}

export function relatorioValido(r) {
  return Boolean(r && r.v === VERSAO_RELATORIO && typeof r.n === 'string' && r.n && typeof r.d === 'string' && r.a && r.h);
}
