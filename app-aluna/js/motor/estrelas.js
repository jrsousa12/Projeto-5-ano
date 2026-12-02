// Estrelas de um assunto pela melhor rodada de prática (fração de acertos).
export function estrelasDe(fracao) {
  if (fracao >= 0.9) return 3;
  if (fracao >= 0.7) return 2;
  if (fracao >= 0.5) return 1;
  return 0;
}

// Guarda o resultado da rodada; devolve as estrelas ganhas agora.
export function registrarRodada(estado, assuntoId, acertos, total, hoje) {
  const a = (estado.assuntos[assuntoId] ||= { lido: false, melhor: 0, estrelas: 0, rodadas: 0 });
  const fracao = total ? acertos / total : 0;
  a.rodadas++;
  a.melhor = Math.max(a.melhor, fracao);
  const antes = a.estrelas;
  a.estrelas = Math.max(a.estrelas, estrelasDe(fracao));
  estado.historico = [...estado.historico, { data: hoje, assunto: assuntoId, acertos, total }].slice(-60);
  return { estrelas: estrelasDe(fracao), novas: a.estrelas - antes };
}
