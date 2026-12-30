// Leitura do relatório de uma aluna: números gerais, habilidades e pontos de atenção.
import { somarDias, diasEntre, dataBonita } from '../../app-aluna/js/util/datas.js';
import { listaMaterias, pronto, tituloAssunto } from './conteudo.js';
import { situacaoHabilidade } from '../../app-aluna/js/motor/metas.js';
import { doRelatorio } from '../../app-aluna/js/saeb-metas.js';

const soma = (lista) => lista.reduce((s, x) => s + x, 0);

export function resumo(r) {
  const h = Object.values(r.h);
  const ac = soma(h.map((x) => x[0]));
  const total = ac + soma(h.map((x) => x[1]));
  return {
    estrelas: soma(Object.values(r.a).map((x) => x[2])),
    respondidas: total,
    taxa: total ? ac / total : null,
    dias: r.s.length,
    caderno: soma(Object.values(r.c || {})),
    rodadas: soma(Object.values(r.a).map((x) => x[3])),
  };
}

export function habilidades(r) {
  return Object.entries(r.h)
    .map(([cod, [a, e, rec]]) => ({ cod, total: a + e, taxa: a / Math.max(1, a + e), meta: situacaoHabilidade(a, e, rec) }))
    .filter((x) => x.total > 0)
    .sort((x, y) => x.taxa - y.taxa);
}

// Os 14 dias até o relatório: [{ d, estudou }].
export function quatorzeDias(r) {
  const set = new Set(r.s);
  return Array.from({ length: 14 }, (_, i) => somarDias(r.d, i - 13)).map((d) => ({ d, estudou: set.has(d) }));
}

// Avisos curtos para o professor agir (hoje = data de hoje, para as provas que estão chegando).
export function pontosDeAtencao(r, hoje) {
  const lista = [];
  doRelatorio(r).filter((x) => x.meta.nivel === 'atencao')
    .forEach((x) => lista.push(`🔴 <b>Saeb ${x.cod}</b>: só ${Math.round(x.meta.taxa * 100)}% nas últimas ${x.meta.n} questões.`));
  habilidades(r).filter((x) => x.meta.nivel === 'atencao')
    .forEach((x) => lista.push(`🔴 <b>${x.cod}</b>: só ${Math.round(x.meta.taxa * 100)}% nas últimas ${x.meta.n} questões (meta: 80%).`));
  Object.entries(r.c || {}).filter(([, n]) => n >= 3)
    .forEach(([aid, n]) => lista.push(`📒 ${tituloAssunto(aid)}: ${n} questões no caderno de erros.`));
  listaMaterias().filter((m) => m.prova && m.prova >= hoje && diasEntre(hoje, m.prova) <= 7).forEach((m) => {
    const falta = m.assuntos.filter((a) => pronto(a.id) && (!m.assuntosProva?.length || m.assuntosProva.includes(a.id)) && !(r.a[a.id]?.[2] > 0)).map((a) => a.titulo);
    if (falta.length) lista.push(`📅 Prova de ${m.nome} em ${dataBonita(m.prova)}: ${falta.length} assunto(s) ainda sem estrelas (${falta.slice(0, 3).join(', ')}${falta.length > 3 ? '…' : ''}).`);
  });
  const recente = r.s.some((d) => d >= somarDias(r.d, -2));
  if (!recente) lista.push('😴 Não estudou nos 3 dias antes deste relatório.');
  return lista;
}
