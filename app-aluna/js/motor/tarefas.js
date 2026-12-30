// Tarefas do professor (chegam por link #t=...). Tarefa: { id, d: data, m: recado, a: [assuntos], e: estrelas pedidas, p: entregar até (opcional) }.
// Um assunto da tarefa fica feito quando a aluna tem pelo menos `e` estrelas nele.
// Também usado pelo painel do professor, com os assuntos vindos do relatório.

function tarefaValida(t) {
  return Boolean(t && typeof t.id === 'string' && Array.isArray(t.a) && t.a.length && t.a.every((x) => typeof x === 'string'));
}

// Guarda a tarefa no estado da aluna (sem repetir). Devolve a tarefa ou null.
export function receberTarefa(estado, t, hoje) {
  if (!tarefaValida(t)) return null;
  estado.tarefas ||= {};
  if (!estado.tarefas[t.id]) {
    estado.tarefas[t.id] = { id: t.id, d: t.d || hoje, m: String(t.m || '').slice(0, 200), a: t.a.slice(0, 30), e: Math.min(3, Math.max(1, Number(t.e) || 2)), recebida: hoje };
    if (/^\d{4}-\d{2}-\d{2}$/.test(t.p)) estado.tarefas[t.id].p = t.p;
  }
  return estado.tarefas[t.id];
}

// estrelasDe(aid) → número de estrelas do assunto.
export function situacaoTarefa(t, estrelasDe) {
  const itens = t.a.map((id) => ({ id, estrelas: estrelasDe(id), feito: estrelasDe(id) >= t.e }));
  const feitos = itens.filter((i) => i.feito).length;
  return { itens, feitos, total: itens.length, completa: feitos === itens.length };
}

export const estrelasDoEstado = (estado) => (id) => estado.assuntos?.[id]?.estrelas || 0;

export function tarefasAbertas(estado) {
  return Object.values(estado.tarefas || {}).filter((t) => !situacaoTarefa(t, estrelasDoEstado(estado)).completa);
}
