// Ilustração de um cartão da lição (ou '' se não houver). Novas matérias: importar e somar ao mapa.
import { CIENCIAS } from './ciencias.js';

const MAPA = { ...CIENCIAS };

export function ilustracao(assuntoId, cartao) {
  const f = MAPA[assuntoId]?.[cartao];
  return f ? f() : '';
}

export const temIlustracoes = (assuntoId) => Boolean(MAPA[assuntoId]);
