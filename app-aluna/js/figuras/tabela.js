// Tabela: { tipo: 'tabela', titulo, colunas: ['Fruta', 'Votos'], linhas: [['Uva', 12], …] }
import { esc } from '../util/html.js';
import { ehNumero, ehTexto, entre, numero } from './comum.js';

const celula = (x) => esc(ehNumero(x) ? numero(x) : x);

export const desenhar = (f) => `<div class="fig-rola"><table class="fig-tabela"><thead><tr>${f.colunas.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
  <tbody>${f.linhas.map((l) => `<tr>${l.map((x, i) => (i ? `<td>${celula(x)}</td>` : `<th scope="row">${celula(x)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

export const descrever = (f) => `Tabela: ${f.titulo}.`;

export function conferir(f) {
  if (!entre(f.colunas, 2, 5) || !f.colunas.every((c) => ehTexto(c, 24))) return ['tabela precisa de 2 a 5 "colunas" (textos de até 24 letras)'];
  if (!entre(f.linhas, 2, 8)) return ['tabela precisa de 2 a 8 "linhas"'];
  const e = [];
  if (!ehTexto(f.titulo)) e.push('tabela sem "titulo"');
  f.linhas.forEach((l, i) => {
    if (!Array.isArray(l) || l.length !== f.colunas.length) e.push(`linha ${i + 1} da tabela não tem ${f.colunas.length} células`);
    else if (!l.every((x) => ehNumero(x) || ehTexto(x, 30))) e.push(`linha ${i + 1} da tabela tem célula vazia ou longa`);
  });
  return e;
}
