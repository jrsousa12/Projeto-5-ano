// Questões liberadas de uma matéria agrupadas por descritor do Saeb: { cod: [{ q, aid }] }.
// Com semente, entram também as de números sorteados (mesma semente = mesmos números).
import { assunto, materia, disponivel } from './conteudo.js';
import { gruposDe } from './grupos.js';
import { blocos, porDescritor } from './motor/diagnostico.js';

export async function questoesPorDescritor(mid, semente) {
  const aids = materia(mid).assuntos.map((a) => a.id).filter(disponivel);
  const grupos = semente ? await gruposDe(aids, semente)
    : await Promise.all(aids.map(async (aid) => ({ aid, questoes: (await assunto(aid)).questoes })));
  return porDescritor(grupos);
}

export const blocosDoApp = () => blocos(disponivel);
export const descritoresDoApp = () => blocosDoApp().flatMap((b) => b.cods);
