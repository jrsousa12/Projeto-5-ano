// Botões dos recursos novos na tela da matéria (cada um só aparece com o assunto dele liberado).
import { hoje } from './util/datas.js';
import { disponivel } from './conteudo.js';
import { assuntosDaProva } from './grupos.js';
import { emVespera } from './motor/vespera.js';
import { materiaConcluida } from './motor/colorir.js';

const EXTRAS = {
  portugues: [
    { href: '#sujeito', texto: '🔎 Caça ao sujeito', precisa: ['lp-sujeito-predicado'] },
    { href: '#conjugador', texto: '🔤 Conjugador da Clau', precisa: ['lp-verbos', 'lp-verbos-1conj', 'lp-verbos-2conj', 'lp-verbos-3conj', 'lp-verbo-por', 'lp-verbos-auxiliares'] },
    { href: '#montepalavra', texto: '🧩 Monte a palavra', precisa: ['lp-verbos', 'lp-verbos-1conj', 'lp-verbos-2conj', 'lp-verbos-3conj'] },
    { href: '#ligar/pronomes', texto: '🔗 Ligue os pronomes', precisa: ['lp-pronomes-retos', 'lp-pronomes-obliquos', 'lp-pronomes-tratamento'] },
    { href: '#pontuacao', texto: '❗ Qual é o sinal?', precisa: [] },
    { href: '#escrita', texto: '✏️ Escrever certo', precisa: [] },
    { href: '#palavraescondida', texto: '🔍 Palavra escondida', precisa: [] }, // sempre (fora do roteiro da prova)
  ],
  matematica: [
    { href: '#pizza', texto: '🍕 Pizza das frações', precisa: ['ma-comparar-fracoes', 'ma-operacoes-fracoes'] },
    { href: '#loja', texto: '🛍️ Loja da porcentagem', precisa: ['ma-porcentagem'] },
    { href: '#ordem/fracoes', texto: '🚂 Trem das frações', precisa: ['ma-comparar-fracoes'] },
    { href: '#mercadinho', texto: '🛒 Mercadinho da Clau', precisa: ['ma-quatro-operacoes'] },
    { href: '#medidas', texto: '🔬 Laboratório de medidas', precisa: ['ma-medidas'] },
    { href: '#passoapasso', texto: '🦉 Passo a passo com a Clau', precisa: ['ma-quatro-operacoes', 'ma-operacoes-fracoes', 'ma-porcentagem'] },
    { href: '#dourado', texto: '🧱 Material dourado', precisa: [] },
    { href: '#reta', texto: '📏 Reta numérica', precisa: [] },
    { href: '#grafico', texto: '📊 Leia o gráfico', precisa: [] },
  ],
  historia: [{ href: '#ordem/fatos', texto: '📜 Ordem dos fatos', precisa: ['hi-constituicao'] }],
  geografia: [{ href: '#climas', texto: '🗺️ Mapa dos climas', precisa: ['ge-climas-brasil'] },
    { href: '#pistas/clima', texto: '🌦️ Qual clima?', precisa: ['ge-climas-brasil'] }],
  ciencias: [{ href: '#album', texto: '📔 Álbum dos animais', precisa: ['ci-animais-grupos', 'ci-vertebrados', 'ci-invertebrados', 'ci-cadeia-alimentar'] },
    { href: '#ordem/cadeia', texto: '🌿 Monte a cadeia alimentar', precisa: ['ci-cadeia-alimentar'] },
    { href: '#pistas/animal', texto: '🐾 Qual animal?', precisa: ['ci-animais-grupos', 'ci-vertebrados', 'ci-invertebrados', 'ci-cadeia-alimentar'] },
    { href: '#classifique', texto: '🗂️ Classifique os animais', precisa: ['ci-animais-grupos', 'ci-vertebrados', 'ci-invertebrados', 'ci-cadeia-alimentar'] },
    { href: '#quemeeste', texto: '🔍 Quem é este?', precisa: ['ci-animais-grupos', 'ci-vertebrados', 'ci-invertebrados'] },
    { href: '#ciclo', texto: '🐸 Ciclo de vida do sapo', precisa: ['ci-vertebrados', 'ci-animais-grupos'] }],
};

export const extrasDaMateria = (mid) => (EXTRAS[mid] || []).filter((x) => !x.precisa.length || x.precisa.some(disponivel))
  .map((x) => `<a class="btn jogo-btn extra-btn" href="${x.href}">${x.texto}</a>`);

// Plano da véspera (na véspera e no dia) e prêmio para colorir (matéria terminada).
export function destaquesMateria(m, estado) {
  const aids = assuntosDaProva(m.id);
  const vespera = aids.length && emVespera(m.prova, hoje())
    ? `<a class="cartao vespera-cartao" href="#vespera/${m.id}">🌙 <strong>Plano da véspera</strong><br><span>Resumão + relâmpago + simulado + chefão</span></a>` : '';
  const premio = materiaConcluida(estado, aids)
    ? '<a class="cartao premio-cartao" href="#colorir">🎨 <strong>Matéria concluída!</strong><br><span>Você ganhou um desenho para colorir</span></a>' : '';
  return vespera + premio;
}
