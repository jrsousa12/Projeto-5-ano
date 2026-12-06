// Orquestrador do jogo "Passo a passo com a Clau" (sem dependências de DOM).
import { gerarSoma, gerarSubtracao, gerarMultiplicacao, gerarDivisao } from './passos-contas.js';
import { gerarFracoes } from './passos-fracoes.js';
import { gerarPorcentagem } from './passos-porcentagem.js';

export const RODADAS_PASSO = 4;

export const TIPOS_PASSO = [
  { id: 'soma', titulo: 'Adição armada', emoji: '➕', habilidade: 'EF05MA07', assunto: 'ma-quatro-operacoes' },
  { id: 'subtracao', titulo: 'Subtração com troca', emoji: '➖', habilidade: 'EF05MA07', assunto: 'ma-quatro-operacoes' },
  { id: 'multiplicacao', titulo: 'Multiplicação', emoji: '✖️', habilidade: 'EF05MA08', assunto: 'ma-quatro-operacoes' },
  { id: 'divisao', titulo: 'Divisão na chave', emoji: '➗', habilidade: 'EF05MA08', assunto: 'ma-quatro-operacoes' },
  { id: 'fracoes', titulo: 'Frações nas barras', emoji: '🍫', habilidade: 'EF06MA10', assunto: 'ma-operacoes-fracoes' },
  { id: 'porcentagem', titulo: 'Porcentagem 10 × 10', emoji: '💯', habilidade: 'EF05MA06', assunto: 'ma-porcentagem' },
];

const GERADORES = {
  soma: gerarSoma,
  subtracao: gerarSubtracao,
  multiplicacao: gerarMultiplicacao,
  divisao: gerarDivisao,
  fracoes: gerarFracoes,
  porcentagem: gerarPorcentagem,
};

export function montarRodadaPasso(tipo, aleatorio = Math.random) {
  const gerar = GERADORES[tipo] || gerarSoma;
  const itens = [];
  const vistos = new Set();

  while (itens.length < RODADAS_PASSO) {
    const item = gerar(aleatorio);
    if (!vistos.has(item.enunciado) || vistos.size > 20) {
      vistos.add(item.enunciado);
      itens.push(item);
    }
  }
  return itens;
}
