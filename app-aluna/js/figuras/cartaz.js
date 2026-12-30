// Cartaz ou propaganda: { tipo: 'cartaz', titulo, imagem: '🚰💧', linhas: ['…'], rodape: '…' }
import { ehTexto, entre } from './comum.js';
import { esc, md } from '../util/html.js';

export const desenhar = (f) => `<div class="fig-cartaz"><p class="fig-cartaz-titulo">${md(f.titulo)}</p><p class="fig-cena" aria-hidden="true">${esc(f.imagem)}</p>
  ${f.linhas.map((x) => `<p>${md(x)}</p>`).join('')}${f.rodape ? `<p class="fig-rodape">${md(f.rodape)}</p>` : ''}</div>`;

export const descrever = (f) => `Cartaz: ${[f.titulo, ...f.linhas, f.rodape].filter(Boolean).join(' ')}`;

export function conferir(f) {
  const e = [];
  if (!ehTexto(f.titulo, 60)) e.push('cartaz sem "titulo" (até 60 letras)');
  if (!ehTexto(f.imagem, 24)) e.push('cartaz sem "imagem" (1 a 5 emojis)');
  if (!entre(f.linhas, 1, 5) || !f.linhas.every((x) => ehTexto(x, 120))) e.push('cartaz precisa de 1 a 5 "linhas" (até 120 letras cada)');
  if (f.rodape !== undefined && !ehTexto(f.rodape, 80)) e.push('"rodape" do cartaz vazio ou longo');
  return e;
}
