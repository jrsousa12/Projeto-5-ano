// Desafio da Clau (chefão): 15 questões da matéria; cada acerto é um golpe; vence com 12.
// Funções puras, sem tela. Resultado guardado em estado.chefoes[matéria].
import { montarSimulado } from './simulado.js';

export const TOTAL_CHEFAO = 15;
export const META_CHEFAO = 12;

// Questões espalhadas por igual entre os assuntos da matéria (mesmo jeito do simulado).
export const montarChefao = (grupos, aleatorio = Math.random) => montarSimulado(grupos, TOTAL_CHEFAO, aleatorio);

// Corações que ainda faltam tirar do chefão.
export const vidaDoChefao = (acertos, meta = META_CHEFAO) => Math.max(0, meta - acertos);

// Ainda dá para vencer? (acertos + questões que faltam alcançam a meta)
export const aindaDa = (acertos, respondidas, total, meta = META_CHEFAO) => acertos + (total - respondidas) >= meta;

// Meta proporcional quando a matéria tem menos questões que o total (ex.: 10 questões → 8).
export const metaPara = (total) => (total >= TOTAL_CHEFAO ? META_CHEFAO : Math.max(1, Math.ceil(total * META_CHEFAO / TOTAL_CHEFAO)));

// Grava a tentativa. Devolve { venceu, primeira (1ª vitória nessa matéria), recorde (melhor nota nova) }.
export function registrarChefao(estado, mid, acertos, total, hoje) {
  const meta = metaPara(total);
  const c = ((estado.chefoes ||= {})[mid] ||= { melhor: 0, tentativas: 0, vitorias: 0, venceuEm: null });
  const venceu = acertos >= meta;
  const recorde = acertos > c.melhor;
  const primeira = venceu && !c.vitorias;
  c.tentativas++;
  if (recorde) c.melhor = acertos;
  if (venceu) { c.vitorias++; c.venceuEm ||= hoje; }
  c.total = total;
  return { venceu, primeira, recorde, meta };
}

export const trofeus = (estado) => Object.entries(estado.chefoes || {}).filter(([, c]) => c.vitorias > 0).map(([mid]) => mid);
