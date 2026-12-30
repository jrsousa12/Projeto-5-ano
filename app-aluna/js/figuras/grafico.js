// Gráfico de colunas: { tipo: 'grafico', titulo, eixo: 'Votos', passo: 5, barras: [['Uva', 12], …] }
import { CORES, LINHA, ehNumero, ehTexto, entre, letreiro, linha, noPasso, numero, repetido, svg } from './comum.js';
import { esc } from '../util/html.js';

const L = 340; const TOPO = 26; const ALTO = 170; const ESQ = 46;
const faixa = (n) => (L - ESQ - 6) / n;

export function desenhar(f) {
  const maior = Math.max(...f.barras.map((b) => b[1]));
  const degraus = Math.max(1, Math.ceil(maior / f.passo - 1e-9));
  const y = (v) => TOPO + ALTO - (v / (degraus * f.passo)) * ALTO;
  const larg = faixa(f.barras.length);
  const grade = Array.from({ length: degraus + 1 }, (_, i) => linha(ESQ, y(i * f.passo), L - 6, y(i * f.passo), `stroke="${i ? '#cfd4e3' : LINHA}"`)
    + `<text x="${ESQ - 6}" y="${y(i * f.passo) + 4}" text-anchor="end">${numero(i * f.passo)}</text>`).join('');
  const barras = f.barras.map(([nome, v], i) => {
    const x = ESQ + larg * i;
    const palavras = nome.split(' ');
    return `<rect x="${x + larg * 0.18}" y="${y(v)}" width="${larg * 0.64}" height="${TOPO + ALTO - y(v)}" fill="${CORES[i % CORES.length]}" stroke="${LINHA}"/>`
      + palavras.map((p, j) => letreiro(x + larg / 2, TOPO + ALTO + 16 + j * 13, p)).join('');
  }).join('');
  const linhasNome = Math.max(...f.barras.map((b) => b[0].split(' ').length));
  return svg(L, TOPO + ALTO + 10 + linhasNome * 13, `<text x="4" y="12" class="fig-eixo">${esc(f.eixo)}</text>${grade}${barras}`, descrever(f));
}

export const descrever = (f) => `Gráfico de colunas: ${f.titulo}. Cada coluna mostra: ${f.eixo}. Colunas: ${f.barras.map((b) => b[0]).join(', ')}.`;

export function conferir(f) {
  if (!entre(f.barras, 2, 6) || !f.barras.every((b) => Array.isArray(b) && ehTexto(b[0], 24) && ehNumero(b[1]) && b[1] >= 0)) {
    return ['gráfico precisa de 2 a 6 "barras" no formato ["nome", número]'];
  }
  if (!ehNumero(f.passo) || f.passo <= 0) return ['gráfico precisa de "passo" maior que zero'];
  const e = [];
  if (!ehTexto(f.titulo)) e.push('gráfico sem "titulo"');
  if (!ehTexto(f.eixo, 40)) e.push('gráfico sem "eixo" (o que os números contam)');
  if (repetido(f.barras.map((b) => b[0]))) e.push('gráfico com nome de coluna repetido');
  if (Math.max(...f.barras.map((b) => b[1])) / f.passo > 10) e.push('gráfico com mais de 10 linhas de grade: aumente o "passo"');
  const fora = f.barras.filter((b) => !noPasso(b[1], 0, f.passo) && !noPasso(b[1], 0, f.passo / 2));
  if (fora.length) e.push(`valor difícil de ler no gráfico (${fora.map((b) => b[1]).join(', ')}): use múltiplos do "passo" ou da metade dele`);
  const cabe = Math.floor(faixa(f.barras.length) / 6.6);
  const longa = f.barras.flatMap((b) => b[0].split(' ')).find((p) => p.length > cabe);
  if (longa) e.push(`nome de coluna longo demais ("${longa}"): até ${cabe} letras por palavra`);
  return e;
}
