// Tirinha: { tipo: 'quadrinhos', titulo, quadros: [{ legenda, cena: '🌧️🏠', falas: [{ quem: 'Lia', icone: '👧', fala: 'Oi!' }] }] }
import { ehTexto, entre } from './comum.js';
import { esc, md } from '../util/html.js';

export const desenhar = (f) => `<div class="fig-tira">${f.quadros.map((q) => `<div class="fig-quadro">${q.legenda ? `<p class="fig-narra">${md(q.legenda)}</p>` : ''}
  ${(q.falas || []).map((x) => `<p class="fig-balao">${md(x.fala)}</p><p class="fig-quem">${x.icone} ${esc(x.quem)}</p>`).join('')}
  ${q.cena ? `<p class="fig-cena" aria-hidden="true">${esc(q.cena)}</p>` : ''}</div>`).join('')}</div>`;

export const descrever = (f) => `Tirinha${f.titulo ? `: ${f.titulo}` : ''}. ${f.quadros.map((q, i) => `Quadro ${i + 1}. ${q.legenda || ''} ${(q.falas || []).map((x) => `${x.quem} diz: ${x.fala}`).join(' ')}`).join(' ')}`.replace(/\s+/g, ' ').trim();

export function conferir(f) {
  if (!entre(f.quadros, 1, 4)) return ['tirinha precisa de 1 a 4 "quadros"'];
  const e = [];
  f.quadros.forEach((q, i) => {
    const falas = q?.falas || [];
    if (!q || !(q.cena || q.legenda || falas.length)) e.push(`quadro ${i + 1} vazio`);
    else if (!entre(falas, 0, 3) || !falas.every((x) => x && ehTexto(x.quem, 20) && ehTexto(x.icone, 8) && ehTexto(x.fala, 120))) e.push(`quadro ${i + 1}: até 3 "falas" com "quem", "icone" e "fala" (até 120 letras)`);
    else if ((q.cena !== undefined && !ehTexto(q.cena, 24)) || (q.legenda !== undefined && !ehTexto(q.legenda, 140))) e.push(`quadro ${i + 1}: "cena" (até 5 emojis) ou "legenda" (até 140 letras) fora do tamanho`);
  });
  return e;
}
