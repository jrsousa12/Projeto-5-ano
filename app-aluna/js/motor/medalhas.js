// Medalhas: cada uma tem uma regra sobre o estado. novasMedalhas() grava as ganhas agora.
import { sequenciaDias } from '../util/datas.js';
import { totalEstrelas } from './jornada.js';
import { CASAS } from './fichas-jornada.js';

const comEstrela = (e, n) => Object.values(e.assuntos).filter((a) => a.estrelas >= n).length;

export const MEDALHAS = [
  { id: 'primeiro-passo', icone: '👣', nome: 'Primeiro passo', desc: 'Terminou a primeira prática.', regra: (e) => e.historico.length >= 1 },
  { id: 'leitora', icone: '📖', nome: 'Leitora atenta', desc: 'Estudou a explicação de um assunto até o fim.', regra: (e) => Object.values(e.assuntos).some((a) => a.lido) },
  { id: 'tres-estrelas', icone: '🌟', nome: 'Três estrelas', desc: 'Ganhou 3 estrelas em um assunto.', regra: (e) => comEstrela(e, 3) >= 1 },
  { id: 'cinco-assuntos', icone: '🏅', nome: 'Exploradora', desc: 'Ganhou estrela em 5 assuntos.', regra: (e) => comEstrela(e, 1) >= 5 },
  { id: 'dez-seguidos', icone: '🔥', nome: 'Pegando fogo', desc: 'Acertou 10 questões seguidas.', regra: (e) => e.maiorSeq >= 10 },
  { id: 'revisora', icone: '🔁', nome: 'Revisora', desc: 'Fez a revisão do dia.', regra: (e) => e.revisoes >= 1 },
  { id: 'caderno-limpo', icone: '🧹', nome: 'Caderno limpo', desc: 'Tirou 5 questões do caderno de erros.', regra: (e) => e.cadernoLimpos >= 5 },
  { id: 'tres-dias', icone: '📅', nome: 'Três dias seguidos', desc: 'Estudou 3 dias seguidos.', regra: (e, hoje) => sequenciaDias(e.dias, hoje) >= 3 },
  { id: 'missao', icone: '🎯', nome: 'Missão cumprida', desc: 'Cumpriu a missão do dia.', regra: (e) => (e.missoes || 0) >= 1 },
  { id: 'jogadora', icone: '🎮', nome: 'Jogadora', desc: 'Fez 10 pontos num jogo rápido.', regra: (e) => Object.entries(e.recordes || {}).some(([k, v]) => !k.startsWith('mem-') && v >= 10) },
  { id: 'colecionadora', icone: '📔', nome: 'Colecionadora', desc: 'Colou 12 figurinhas no álbum dos animais.', regra: (e) => Object.keys(e.album?.ids || {}).length >= 12 },
  { id: 'chefao', icone: '⚔️', nome: 'Vencedora do chefão', desc: 'Venceu o chefão no Desafio da Clau.', regra: (e) => Object.values(e.chefoes || {}).some((c) => c.vitorias > 0) },
  { id: 'viajante', icone: '🗺️', nome: 'Viajante', desc: 'Atravessou o 1º trecho da jornada (10 estrelas).', regra: (e) => totalEstrelas(e) >= CASAS },
  { id: 'resumao', icone: '🖨️', nome: 'Resumão na mão', desc: 'Abriu um resumão para imprimir.', regra: (e) => e.impressoes >= 1 },
];

export function novasMedalhas(estado, hoje) {
  const novas = MEDALHAS.filter((m) => !estado.medalhas[m.id] && m.regra(estado, hoje));
  novas.forEach((m) => { estado.medalhas[m.id] = hoje; });
  return novas;
}
