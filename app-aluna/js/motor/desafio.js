// Desafio contra o relógio (#jogo/desafio-<matéria>): questões de verdade dos assuntos liberados da matéria
// (múltipla escolha, lacuna e V/F), 90 segundos. Usa a mesma tela dos jogos rápidos (telas/jogo.js).
// Recorde em estado.recordes['desafio-<matéria>']; cada resposta conta na revisão (caderno, habilidades, missão).
import { md } from '../util/html.js';
import { embaralhar } from '../util/sorteio.js';

export const SEGUNDOS_DESAFIO = 90;
export const PREFIXO_DESAFIO = 'desafio-';
const RAPIDAS = ['multipla', 'lacuna', 'vf'];

// Questão do conteúdo → item do jogo { pergunta, opcoes, certa, explica, q, aid }.
export function itemDaQuestao(q, aid) {
  if (q.tipo === 'vf') {
    return { pergunta: md(q.afirmacao), opcoes: ['Verdadeiro', 'Falso'], certa: q.resposta ? 'Verdadeiro' : 'Falso', explica: q.explicacao, q, aid };
  }
  const pergunta = md(q.enunciado).replace(/_{2,}/g, '<span class="lacuna">?</span>');
  return { pergunta, opcoes: embaralhar(q.alternativas), certa: q.alternativas[0], explica: q.explicacao, q, aid };
}

// Questões rápidas de vários assuntos: [{ q, aid }] → só os tipos de tocar numa opção.
export const questoesRapidas = (lista) => lista.filter(({ q }) => RAPIDAS.includes(q.tipo));

// Monta o "jogo" do desafio. carregar(aid) devolve o assunto com as questões.
export async function montarDesafio(m, disponivel, carregar) {
  const lista = [];
  for (const a of m.assuntos.filter((x) => disponivel(x.id))) {
    const dados = await carregar(a.id);
    dados.questoes.forEach((q) => lista.push({ q, aid: a.id }));
  }
  const rapidas = questoesRapidas(lista);
  if (!rapidas.length) return null;
  let monte = [];
  return {
    id: `${PREFIXO_DESAFIO}${m.id}`, materia: m.id, icone: '🏁', titulo: 'Desafio contra o relógio',
    segundos: SEGUNDOS_DESAFIO, pausaErro: 2600, longo: true,
    // Baralho: passa por todas antes de repetir.
    gerar: () => {
      if (!monte.length) monte = embaralhar(rapidas);
      const { q, aid } = monte.pop();
      return itemDaQuestao(q, aid);
    },
  };
}
