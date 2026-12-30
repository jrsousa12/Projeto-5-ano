// Minha jornada (#jornada): a Clau anda pela trilha conforme as estrelas ganhas nos assuntos. Veio do Ler e Brincar (30/12).
// O estado só guarda a última casinha vista (para a animação e a festa do trecho novo).
import { CASAS, PAISAGENS } from './fichas-jornada.js';

export const totalEstrelas = (estado) => Object.values(estado.assuntos).reduce((s, a) => s + (a.estrelas || 0), 0);

export function posicao(estrelas) {
  const trecho = Math.floor(estrelas / CASAS);
  const casa = estrelas % CASAS;
  return { trecho, casa, paisagem: PAISAGENS[trecho % PAISAGENS.length], faltam: CASAS - casa };
}

// Marca a posição de agora como vista; diz de que casinha a Clau sai e se atravessou um trecho.
export function visitar(estado) {
  const p = posicao(totalEstrelas(estado));
  const antes = estado.jornada;
  estado.jornada = { trecho: p.trecho, casa: p.casa };
  const mesmo = antes?.trecho === p.trecho;
  return { ...p, saiDe: antes ? (mesmo ? Math.min(antes.casa, p.casa) : 0) : p.casa,
    atravessou: antes && p.trecho > antes.trecho ? PAISAGENS[(p.trecho - 1) % PAISAGENS.length] : null };
}

// Trilha em zigue-zague, de baixo para cima: 10 casinhas + o presente (x e y em %).
export const PONTOS = [22, 50, 78, 70, 42, 18, 34, 62, 82, 60, 32].map((x, i) => ({ x, y: 94 - i * 8.6 }));
