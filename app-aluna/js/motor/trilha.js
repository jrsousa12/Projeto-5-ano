// Trilha de reforço (funções puras, sem tela): até 3 descritores por vez, dos mais fracos.
// Passos: cartões → fáceis → médias → desafio → (7 dias) lembrar. Não bateu a meta → revê os cartões e tenta outras.
// estado.trilha[cod] = { passo, rever, voltas, ultimas: [ids da última rodada], desde, lembrar: data, concluida: data }
import { embaralhar } from '../util/sorteio.js';
import { somarDias } from '../util/datas.js';
import { META, situacaoHabilidade } from './metas.js';
import { PARTIDAS } from './fichas-diagnostico.js';

export const MAX_TRILHA = 3;
const DIAS_LEMBRAR = 7;
const POUCAS = 8; // descritor com menos questões escritas que isso: um treino só, com todos os níveis

export const PASSOS = {
  cartoes: { icone: '📖', nome: 'Rever os cartões' },
  facil: { icone: '🌱', nome: 'Aquecer', nivel: 1, n: 5 },
  media: { icone: '🌿', nome: 'Treinar', nivel: 2, n: 5 },
  treino: { icone: '🌿', nome: 'Treinar', nivel: 1, n: 5 },
  desafio: { icone: '🌼', nome: 'Desafio final', nivel: 3, n: 5 },
  lembrar: { icone: '🌳', nome: 'Você ainda lembra?', nivel: 2, n: 3 },
  degrau: { icone: '🪜', nome: 'Degrau', nivel: 1, n: 5 }, // fora de passosDe: ver motor/degrau.js
};
export const passosDe = (escritas) => (escritas < POUCAS ? ['cartoes', 'treino'] : ['cartoes', 'facil', 'media', 'desafio']);

export const novoItem = (hoje) => ({ passo: 'cartoes', rever: false, voltas: 0, ultimas: [], desde: hoje, lembrar: '', concluida: '' });

// 'concluida', 'esperando' (faltam dias para lembrar), 'lembrar', 'cartoes' ou o passo de questões.
export function faseDe(item, hoje) {
  if (item.concluida) return 'concluida';
  if (item.lembrar) return hoje >= item.lembrar ? 'lembrar' : 'esperando';
  return item.rever ? 'cartoes' : item.passo;
}

const metaDe = (estado, cod) => {
  const x = estado.descritores[cod];
  return x ? situacaoHabilidade(x.acertos, x.erros, x.recentes) : null;
};

// Descritores que precisam de reforço e ainda não estão na trilha, do mais fraco ao mais forte.
// Fraco = foi mal no ponto de partida ou está 🔴 nas metas. Quem já virou 🟢 fica de fora.
export function candidatos(estado, cobertos) {
  return cobertos.map((cod) => ({ cod, meta: metaDe(estado, cod), partida: estado.diagnostico.resultados[cod], item: estado.trilha[cod] }))
    .filter(({ meta, partida, item }) => {
      if (item && !item.concluida) return false;
      if (meta?.nivel === 'atencao') return true;
      return !item && meta?.nivel !== 'dominada' && Boolean(partida && PARTIDAS[partida.pts].fraco);
    })
    .sort((a, b) => (a.meta?.taxa ?? 0) - (b.meta?.taxa ?? 0) || (a.partida?.pts ?? 0) - (b.partida?.pts ?? 0))
    .map((x) => x.cod);
}

const emFase = (estado, hoje, cobertos, serve) => cobertos.filter((c) => estado.trilha[c] && serve(faseDe(estado.trilha[c], hoje)));
export const ativos = (estado, hoje, cobertos) => emFase(estado, hoje, cobertos, (f) => f !== 'concluida' && f !== 'esperando');
export const esperando = (estado, hoje, cobertos) => emFase(estado, hoje, cobertos, (f) => f === 'esperando');
export const concluidos = (estado, hoje, cobertos) => emFase(estado, hoje, cobertos, (f) => f === 'concluida');

// Quantos há para treinar agora (sem mexer no estado): usado no Início.
export const paraTreinar = (estado, hoje, cobertos) => {
  const n = ativos(estado, hoje, cobertos).length;
  return Math.max(n, Math.min(MAX_TRILHA, n + candidatos(estado, cobertos).length));
};

// Preenche as vagas livres da trilha. Devolve true se entrou alguém.
export function completarTrilha(estado, hoje, cobertos) {
  const vagas = MAX_TRILHA - ativos(estado, hoje, cobertos).length;
  const novos = vagas > 0 ? candidatos(estado, cobertos).slice(0, vagas) : [];
  novos.forEach((c) => { estado.trilha[c] = novoItem(hoje); });
  return novos.length > 0;
}

// Questões da rodada: nível do passo primeiro, evitando as da última rodada e as mais vistas.
export function questoesDoPasso(lista, passo, item, estado, aleatorio = Math.random) {
  const { nivel, n } = PASSOS[passo];
  const ultimas = new Set(item.ultimas);
  const peso = ({ q }) => (ultimas.has(q.id) ? 100 : 0) + (passo === 'treino' ? 0 : Math.abs(q.nivel - nivel) * 10)
    + Math.min(estado.questoes[q.id]?.vistas || 0, 9);
  const escolhidas = embaralhar(lista, aleatorio).sort((a, b) => peso(a) - peso(b)).slice(0, n);
  return escolhidas.sort((a, b) => a.q.nivel - b.q.nivel).map(({ q, aid }) => ({ id: q.id, assunto: aid }));
}

// Meta de 80%, arredondada: 4 de 5, 3 de 4, 2 de 3.
export const minimoPara = (total) => Math.max(1, Math.round(total * META));

// Terminou de rever os cartões: segue para as questões (o 1º passo ou o que ficou parado).
export function cartoesVistos(item, passos) {
  item.rever = false;
  if (item.passo === 'cartoes') item.passo = passos[1];
}

// Fim de uma rodada. Devolve { passou, minimo, fim: 'passo' | 'esperar' | 'concluida' | 'rever' }.
export function terminarPasso(item, passo, passos, { acertos, total, ids }, hoje) {
  const minimo = minimoPara(total);
  const passou = acertos >= minimo;
  item.ultimas = ids;
  if (!passou) {
    item.voltas++;
    item.rever = true;
    if (passo === 'lembrar') { item.lembrar = ''; item.passo = passos[1]; }
    return { passou, minimo, fim: 'rever' };
  }
  if (passo === 'lembrar') { item.concluida = hoje; return { passou, minimo, fim: 'concluida' }; }
  const k = passos.indexOf(passo); // -1: entraram questões novas e os passos mudaram
  const seguinte = k < 0 ? passos[passos.length - 1] : passos[k + 1];
  if (seguinte) { item.passo = seguinte; return { passou, minimo, fim: 'passo' }; }
  item.lembrar = somarDias(hoje, DIAS_LEMBRAR);
  return { passou, minimo, fim: 'esperar' };
}
