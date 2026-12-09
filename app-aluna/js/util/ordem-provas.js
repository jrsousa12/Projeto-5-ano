// Matérias na ordem da prova: as próximas primeiro (data mais perto), depois sem prova ou já realizadas.
import { diaDeReferencia } from './datas.js';

export function ordemPorProva(materias, hoje, agora = new Date()) {
  const ref = diaDeReferencia(hoje, agora);
  const chave = (m) => (m.prova && m.prova >= ref ? `0${m.prova}` : '1');
  return [...materias].sort((a, b) => chave(a).localeCompare(chave(b)));
}
