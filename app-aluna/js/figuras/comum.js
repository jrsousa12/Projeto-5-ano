// Peças comuns das figuras das questões (q.figura): números, textos curtos e a moldura do desenho.
// Cada tipo exporta: desenhar(f) → HTML · descrever(f) → texto para voz e leitor de tela (sem entregar a resposta)
// · conferir(f) → lista de erros nos dados.
import { esc } from '../util/html.js';

export const CORES = ['#5b8fd6', '#e8934a', '#4fae7b', '#a57bd0', '#d9657a', '#c9a227'];
export const LINHA = '#39405c';

export const ehTexto = (x, max = 80) => typeof x === 'string' && x.trim().length > 0 && x.length <= max;
export const ehNumero = (x) => typeof x === 'number' && Number.isFinite(x);
export const numero = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 3 });
export const entre = (lista, min, max) => Array.isArray(lista) && lista.length >= min && lista.length <= max;
export const repetido = (lista) => new Set(lista).size !== lista.length;
export const quase = (a, b) => Math.abs(a - b) < 1e-6;
// n é um passo inteiro a partir de inicio? (0,1 + 0,2 em ponto flutuante não atrapalha)
export const noPasso = (n, inicio, passo) => quase((n - inicio) / passo, Math.round((n - inicio) / passo));

export const svg = (l, a, conteudo, rotulo) =>
  `<svg class="fig-svg" viewBox="0 0 ${l} ${a}" style="--larg:${l}px" role="img" aria-label="${esc(rotulo)}">${conteudo}</svg>`;
export const linha = (x1, y1, x2, y2, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`;
export const letreiro = (x, y, txt, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" ${extra}>${esc(txt)}</text>`;
