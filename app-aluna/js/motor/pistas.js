// Jogo de pistas "Qual é?": a Clau dá até 3 pistas (da mais difícil à mais fácil) e a aluna responde uma vez.
// Fichas em fichas-pistas.js. Cada rodada: { resposta, pistas, opcoes } com 4 opções sorteadas.
import { embaralhar } from '../util/sorteio.js';
import { PISTAS_CLIMA, PISTAS_ANIMAL } from './fichas-pistas.js';

export const RODADAS_PISTAS = 6;

export const JOGOS_PISTAS = {
  clima: { titulo: '🌦️ Qual clima?', materia: 'geografia', ficha: PISTAS_CLIMA, precisa: ['ge-climas-brasil'],
    instrucao: 'Eu sou um clima do Brasil! Leia a pista e descubra <strong>qual clima eu sou</strong>. Se precisar, peça mais uma pista.' },
  animal: { titulo: '🐾 Qual animal?', materia: 'ciencias', ficha: PISTAS_ANIMAL,
    precisa: ['ci-animais-grupos', 'ci-vertebrados', 'ci-invertebrados', 'ci-cadeia-alimentar'],
    instrucao: 'Eu sou um animal! Leia a pista e descubra <strong>quem eu sou</strong>. Se precisar, peça mais uma pista.' },
};

export function montarRodadaPistas(tipo, al = Math.random, total = RODADAS_PISTAS) {
  const ficha = JOGOS_PISTAS[tipo].ficha;
  const nomes = Object.keys(ficha);
  return embaralhar(nomes, al).slice(0, total).map((resposta) => ({
    resposta, pistas: ficha[resposta],
    opcoes: embaralhar([resposta, ...embaralhar(nomes.filter((n) => n !== resposta), al).slice(0, 3)], al),
  }));
}
