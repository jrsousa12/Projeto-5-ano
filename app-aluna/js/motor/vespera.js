// Plano da véspera: no dia anterior à prova (e no dia), uma sequência guiada de 4 passos por matéria:
// 1) ler o Resumão da matéria, 2) Revisão-relâmpago, 3) simulado curto, 4) Desafio da Clau (chefão). Guardado em estado.vespera.
import { diasEntre } from '../util/datas.js';

export const PASSOS_VESPERA = [
  { id: 'resumao', icone: '📖', titulo: 'Ler o Resumão', desc: 'Os pontos principais de cada assunto, em poucas linhas.' },
  { id: 'relampago', icone: '⚡', titulo: 'Revisão-relâmpago', desc: 'Seus erros + uma questão de cada assunto.' },
  { id: 'simulado', icone: '📝', titulo: 'Simulado curto', desc: 'Questões como na prova, correção no fim.' },
  { id: 'chefao', icone: '⚔️', titulo: 'Enfrentar o chefão', desc: 'Desafio da Clau: acerte 12 de 15 e vença!' },
];
export const TAMANHO_CURTO = 8;

// A véspera vale de 1 dia antes até o dia da prova.
export const emVespera = (prova, hoje) => Boolean(prova) && diasEntre(hoje, prova) >= 0 && diasEntre(hoje, prova) <= 1;

function doDia(estado, mid, hoje) {
  const v = (estado.vespera ||= {});
  if (v[mid]?.dia !== hoje) v[mid] = { dia: hoje };
  return v[mid];
}

export function situacaoVespera(estado, mid, hoje) {
  const d = estado.vespera?.[mid]?.dia === hoje ? estado.vespera[mid] : {};
  const feitos = PASSOS_VESPERA.filter((p) => d[p.id]).length;
  const proximo = PASSOS_VESPERA.find((p) => !d[p.id])?.id || null;
  return { feitos, total: PASSOS_VESPERA.length, proximo, pronto: !proximo, passos: Object.fromEntries(PASSOS_VESPERA.map((p) => [p.id, Boolean(d[p.id])])) };
}

export function marcarVespera(estado, mid, hoje, passo) {
  if (!PASSOS_VESPERA.some((p) => p.id === passo)) return false;
  doDia(estado, mid, hoje)[passo] = true;
  return true;
}
