// Jogo de ligar pares (#ligar/pronomes): rodadas com a questão de ligar (questoes/ligar.js).
// Cada rodada: { pergunta, pares, explica }. Só entram rodadas de assuntos liberados. Fichas: fichas-ligar.js.
import { embaralhar } from '../util/sorteio.js';
import { PESSOAS, RETO_OBLIQUO, TRATAMENTO, ABREVIACOES } from './fichas-ligar.js';

// Um oblíquo sorteado para cada reto (4 retos diferentes).
const retoObliquo = (al) => embaralhar(Object.keys(RETO_OBLIQUO), al).slice(0, 4)
  .map((r) => [r, embaralhar(RETO_OBLIQUO[r], al)[0]]);

// Tipos de rodada: quantas aparecem e o assunto de cada uma.
const TIPOS = [
  { vezes: 2, precisa: 'lp-pronomes-retos', pergunta: 'Ligue cada pronome à sua pessoa:', pares: (al) => embaralhar(PESSOAS, al).slice(0, 4) },
  { vezes: 2, precisa: 'lp-pronomes-obliquos', pergunta: 'Ligue o pronome reto ao oblíquo da mesma pessoa:', pares: retoObliquo },
  { vezes: 1, precisa: 'lp-pronomes-tratamento', pergunta: 'Ligue o pronome de tratamento a quem ele serve:', pares: (al) => embaralhar(TRATAMENTO, al).slice(0, 4) },
  { vezes: 1, precisa: 'lp-pronomes-tratamento', pergunta: 'Ligue o pronome de tratamento à abreviação:', pares: () => ABREVIACOES },
];

export const JOGOS_LIGAR = {
  pronomes: { titulo: '🔗 Ligue os pronomes', materia: 'portugues', precisa: [...new Set(TIPOS.map((t) => t.precisa))],
    instrucao: 'Toque num item da esquerda e depois no <strong>par</strong> dele, à direita.' },
};

export function montarRodadaLigar(disponivel = () => true, al = Math.random) {
  return TIPOS.filter((t) => disponivel(t.precisa)).flatMap((t) => Array.from({ length: t.vezes }, () => {
    const pares = t.pares(al);
    return { pergunta: t.pergunta, pares, explica: pares.map(([e, d]) => `<strong>${e}</strong> → ${d}`).join('<br>') };
  }));
}
