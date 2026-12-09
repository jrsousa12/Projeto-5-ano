// Questões agrupadas por assunto, para o simulado e a revisão-relâmpago.
import { listaMaterias, materia, assunto, disponivel, proximaProva } from './conteudo.js';
import { questoesSorteadas } from './motor/sorteio.js';

// Assuntos da prova liberados de uma matéria, ou de todas ('geral').
export function assuntosDaProva(mid) {
  const ms = mid === 'geral' ? listaMaterias().filter((m) => m.prova || m.provaAdiada) : [materia(mid)].filter(Boolean);
  return ms.flatMap((m) => m.assuntos).filter((a) => a.prova !== false && disponivel(a.id)).map((a) => a.id);
}

// Assuntos liberados da próxima prova (lista vazia se não há prova marcada).
export function assuntosDaProximaProva(hoje) {
  const p = proximaProva(hoje);
  return p ? p.materias.flatMap((m) => assuntosDaProva(m.id)) : [];
}

// [{ aid, questoes }] com as questões escritas + as sorteadas (mesma semente = mesmos números).
export async function gruposDe(aids, semente) {
  return Promise.all(aids.map(async (aid) => {
    const a = await assunto(aid);
    return { aid, questoes: [...a.questoes, ...questoesSorteadas(aid, { semente })] };
  }));
}

export const nomeDoAlvo = (mid) => (mid === 'geral' ? 'Todas as matérias' : materia(mid)?.nome || '');
