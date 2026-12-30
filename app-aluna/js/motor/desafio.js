// Desafio contra o relógio (#jogo/desafio-<matéria>): questões de verdade dos assuntos liberados da matéria
// (múltipla escolha, lacuna e V/F), 90 segundos. Usa a mesma tela dos jogos rápidos (telas/jogo.js).
// Mitos ou verdades? (#jogo/mitos-<matéria>): só as questões de V ou F, 60 segundos, botões "Verdade" e "Mito".
// Recorde em estado.recordes['<modo>-<matéria>']; cada resposta conta na revisão (caderno, habilidades, missão).
import { md } from '../util/html.js';
import { embaralhar } from '../util/sorteio.js';

const SEGUNDOS_DESAFIO = 90;
const PREFIXO_DESAFIO = 'desafio-';
const PREFIXO_MITOS = 'mitos-';
const RAPIDAS = ['multipla', 'lacuna', 'vf'];

// Modos de jogo feitos com as questões do conteúdo.
export const MODOS = {
  desafio: { tipos: RAPIDAS, icone: '🏁', titulo: 'Desafio contra o relógio', segundos: SEGUNDOS_DESAFIO, vf: ['Verdadeiro', 'Falso'] },
  mitos: { tipos: ['vf'], icone: '🤔', titulo: 'Mitos ou verdades?', segundos: 60, vf: ['Verdade', 'Mito'] },
};

// Endereço do jogo → { modo, mid } (ou null se não for jogo de questões do conteúdo).
export function lerModo(id) {
  if (id.startsWith(PREFIXO_DESAFIO)) return { modo: 'desafio', mid: id.slice(PREFIXO_DESAFIO.length) };
  if (id.startsWith(PREFIXO_MITOS)) return { modo: 'mitos', mid: id.slice(PREFIXO_MITOS.length) };
  return null;
}

// Questão do conteúdo → item do jogo { pergunta, opcoes, certa, explica, q, aid }.
// rotulos: nomes dos botões do V ou F ([verdadeiro, falso]).
export function itemDaQuestao(q, aid, rotulos = MODOS.desafio.vf) {
  if (q.tipo === 'vf') {
    return { pergunta: md(q.afirmacao), opcoes: rotulos, certa: q.resposta ? rotulos[0] : rotulos[1], explica: q.explicacao, q, aid };
  }
  const pergunta = md(q.enunciado).replace(/_{2,}/g, '<span class="lacuna">?</span>');
  return { pergunta, opcoes: embaralhar(q.alternativas), certa: q.alternativas[0], explica: q.explicacao, q, aid };
}

// Questões de vários assuntos: [{ q, aid }] → só os tipos pedidos (padrão: os de tocar numa opção).
export const questoesRapidas = (lista, tipos = RAPIDAS) => lista.filter(({ q }) => tipos.includes(q.tipo) && !q.texto && !q.figura);

// Monta o "jogo" do desafio (ou do mitos). carregar(aid) devolve o assunto com as questões.
export async function montarDesafio(m, disponivel, carregar, modo = 'desafio') {
  const cfg = MODOS[modo];
  const lista = [];
  for (const a of m.assuntos.filter((x) => disponivel(x.id))) {
    const dados = await carregar(a.id);
    dados.questoes.forEach((q) => lista.push({ q, aid: a.id }));
  }
  const rapidas = questoesRapidas(lista, cfg.tipos);
  if (!rapidas.length) return null;
  let monte = [];
  return {
    id: `${modo}-${m.id}`, materia: m.id, icone: cfg.icone, titulo: cfg.titulo,
    segundos: cfg.segundos, pausaErro: 2600, longo: true,
    // Baralho: passa por todas antes de repetir.
    gerar: () => {
      if (!monte.length) monte = embaralhar(rapidas);
      const { q, aid } = monte.pop();
      return itemDaQuestao(q, aid, cfg.vf);
    },
  };
}
