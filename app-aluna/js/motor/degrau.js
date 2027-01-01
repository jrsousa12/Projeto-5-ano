// Degrau: 5 questões mais simples, do mesmo descritor, antes de voltar ao passo da trilha (funções puras).
// Entra para quem errou as duas no ponto de partida ou não bateu a meta. Não conta nas estatísticas do 5º ano.
// estado.trilha[cod].degrau = nº de "voltas" em que o degrau já foi feito
// estado.degrau[cod] = { rodadas, acertos, total, data, ultimas: [ids já respondidos há pouco] }
import { questoesDoPasso } from './trilha.js';

const ANTES_DE = ['facil', 'media', 'treino', 'desafio']; // cartões e "lembrar" não pedem degrau
const LEMBRADAS = 20;

export function precisaDegrau(estado, cod, fase) {
  const item = estado.trilha[cod];
  if (!ANTES_DE.includes(fase) || item.degrau === item.voltas) return false;
  return item.voltas > 0 || estado.diagnostico.resultados[cod]?.inicio === 0;
}

// Com mais de um tema no descritor, um de cada vez.
export const temaDaVez = (estado, cod, temas) => temas[(estado.degrau[cod]?.rodadas || 0) % temas.length];

export function questoesDoDegrau(estado, cod, tema, aleatorio = Math.random) {
  const lista = tema.questoes.filter((q) => q.descritor === cod).map((q) => ({ q, aid: tema.id }));
  return questoesDoPasso(lista, 'degrau', { ultimas: estado.degrau[cod]?.ultimas || [] }, estado, aleatorio);
}

export function concluirDegrau(estado, cod, { acertos, total, ids }, hoje) {
  const x = (estado.degrau[cod] ||= { rodadas: 0, acertos: 0, total: 0, data: '', ultimas: [] });
  x.rodadas++;
  x.acertos += acertos;
  x.total += total;
  x.data = hoje;
  x.ultimas = [...x.ultimas, ...ids].slice(-LEMBRADAS);
  estado.trilha[cod].degrau = estado.trilha[cod].voltas;
}

// Responder no Degrau só marca o dia de estudo.
export function marcarDia(estado, hoje) {
  if (!estado.dias.includes(hoje)) estado.dias = [...estado.dias, hoje].slice(-90);
}
