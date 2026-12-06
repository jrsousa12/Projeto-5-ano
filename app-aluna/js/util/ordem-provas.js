// Matérias na ordem da prova: as próximas primeiro (data mais perto), depois sem prova ou já realizadas.
export function ordemPorProva(materias, hoje) {
  const chave = (m) => (m.prova && m.prova >= hoje ? `0${m.prova}` : '1');
  return [...materias].sort((a, b) => chave(a).localeCompare(chave(b)));
}
