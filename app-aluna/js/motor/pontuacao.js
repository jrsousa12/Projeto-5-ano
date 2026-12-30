// Qual é o sinal? (#pontuacao; EF05LP04, D14 do Saeb): completar a frase com o sinal certo e dizer o que o sinal mostra.
// Adaptado do Ler e Brincar (30/12). Rodada: { tipo, frase, pergunta, opcoes, certa, explica }.
import { embaralhar } from '../util/sorteio.js';
import { SINAIS, FRASES_PONTUACAO, EFEITOS_PONTUACAO, RODADA_PONTUACAO } from './fichas-pontuacao.js';

export const nomeSinal = (s) => SINAIS[s].nome;

function rodadaSinal([frase, certa, erradas], al) {
  return { tipo: 'sinal', frase, pergunta: 'Qual sinal completa a frase?', certa, opcoes: embaralhar([certa, ...erradas], al),
    explica: `${SINAIS[certa].serve}` };
}

function rodadaEfeito([frase, sinal, certa, erradas], al) {
  return { tipo: 'efeito', frase, pergunta: `Nesta frase, o que o sinal <strong>${sinal}</strong> mostra?`, certa, opcoes: embaralhar([certa, ...erradas], al),
    explica: `O sinal <strong>${sinal}</strong> mostra ${certa}.` };
}

// 6 frases para completar (no máximo 2 com o mesmo sinal) + 2 efeitos.
export function montarRodadaPontuacao(al = Math.random) {
  const vezes = {};
  const frases = embaralhar(FRASES_PONTUACAO, al).filter(([, s]) => { vezes[s] = (vezes[s] || 0) + 1; return vezes[s] <= 2; }).slice(0, RODADA_PONTUACAO.sinais);
  return [...frases.map((f) => rodadaSinal(f, al)), ...embaralhar(EFEITOS_PONTUACAO, al).slice(0, RODADA_PONTUACAO.efeitos).map((f) => rodadaEfeito(f, al))];
}
