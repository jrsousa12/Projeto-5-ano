// Questões agrupadas por assunto, para o simulado e a revisão-relâmpago.
import { listaMaterias, materia, assunto, disponivel, proximaProva } from './conteudo.js';
import { questoesSorteadas } from './motor/sorteio.js';

// Assuntos da prova liberados de uma matéria, ou de todas ('geral').
export function assuntosDaProva(mid) {
  const ms = mid === 'geral' ? listaMaterias().filter((m) => m.prova || m.provaAdiada) : [materia(mid)].filter(Boolean);
  return ms.flatMap((m) => m.assuntos).filter((a) => a.prova !== false && disponivel(a.id)).map((a) => a.id);
}

// Os que o professor marcou no calendário para a próxima prova; sem marcação, todos os da prova.
// (Troféus e desenhos usam assuntosDaProva: a matéria inteira.)
export function assuntosMarcados(mid) {
  if (mid === 'geral') return listaMaterias().filter((m) => m.prova || m.provaAdiada).flatMap((m) => assuntosMarcados(m.id));
  const marcados = (materia(mid)?.assuntosProva || []).filter(disponivel);
  return marcados.length ? marcados : assuntosDaProva(mid);
}

// Assuntos liberados da próxima prova (lista vazia se não há prova marcada).
export function assuntosDaProximaProva(hoje) {
  const p = proximaProva(hoje);
  return p ? p.materias.flatMap((m) => assuntosMarcados(m.id)) : [];
}

// [{ aid, questoes }] com as questões escritas + as sorteadas (mesma semente = mesmos números).
export async function gruposDe(aids, semente) {
  return Promise.all(aids.map(async (aid) => {
    const a = await assunto(aid);
    return { aid, questoes: [...a.questoes, ...questoesSorteadas(aid, { semente })] };
  }));
}

export const nomeDoAlvo = (mid) => (mid === 'geral' ? 'Todas as matérias' : materia(mid)?.nome || '');
