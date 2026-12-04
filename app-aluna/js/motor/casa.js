// Atividades em casa (conteudo/atividades.json): a aluna marca "Fiz!" e a data fica em estado.casa.
// O relatório leva a lista das feitas (campo f) para o painel do professor.

export function atividadesDaMateria(lista, mid, disponivel) {
  return lista.filter((x) => x.materia === mid && disponivel(x.assunto));
}

// Marca ou desmarca. Devolve true se ficou marcada.
export function alternarCasa(estado, id, hoje) {
  const c = (estado.casa ||= {});
  if (c[id]) { delete c[id]; return false; }
  c[id] = hoje;
  return true;
}

export const feitasEmCasa = (estado) => Object.keys(estado.casa || {});
