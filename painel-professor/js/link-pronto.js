// Caixa "link pronto" (WhatsApp + copiar), usada pela tarefa e pelo calendário.
import { esc } from '../../app-aluna/js/util/html.js';
import { codificar } from '../../app-aluna/js/util/link.js';
import { toast } from '../../app-aluna/js/comum.js';

// letra: t = tarefa, c = calendário.
export function linkParaAluna(letra, dados) {
  const url = new URL('../app-aluna/', location.href);
  url.hash = `${letra}=${codificar(dados)}`;
  return url.href;
}

export async function copiar(texto, que = 'Link') {
  try { await navigator.clipboard.writeText(texto); toast(`${que} copiado! 📋`); } catch { prompt(`${que} para copiar:`, texto); }
}

export function mostrarLink(el, { titulo, rotulo, texto, link }) {
  el.innerHTML = `<div class="link-pronto"><p><b>${titulo}</b> Mande este link para as alunas:</p>
    <input readonly value="${esc(link)}" aria-label="${esc(rotulo)}">
    <a class="btn grande" href="https://wa.me/?text=${encodeURIComponent(`${texto}\n${link}`)}" target="_blank" rel="noopener">💬 Mandar pelo WhatsApp</a>
    <button class="btn sec grande" type="button" data-copiar-link>📋 Copiar o link</button></div>`;
  el.querySelector('[data-copiar-link]').addEventListener('click', () => copiar(link));
  el.scrollIntoView({ behavior: 'smooth' });
}
