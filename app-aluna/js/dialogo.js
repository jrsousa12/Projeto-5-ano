// Caixa de pergunta amigável (sim/não) no lugar do confirm() do navegador.
// Devolve uma promessa: true = botão principal, false = o outro ou Esc.
import { esc } from './util/html.js';
import { clau } from './clau.js';

export function perguntar({ titulo, texto = '', sim = 'Sim', nao = 'Não' }) {
  return new Promise((resolve) => {
    const antes = document.activeElement;
    const f = document.createElement('div');
    f.className = 'dialogo-fundo';
    f.innerHTML = `<div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="dlg-t">
      <div class="dialogo-clau" aria-hidden="true">${clau('normal', 56)}</div>
      <h2 id="dlg-t">${esc(titulo)}</h2>${texto ? `<p>${esc(texto)}</p>` : ''}
      <div class="dialogo-acoes"><button class="btn sec" type="button" data-r="0">${esc(nao)}</button>
      <button class="btn" type="button" data-r="1">${esc(sim)}</button></div></div>`;
    const fechar = (r) => { f.remove(); document.removeEventListener('keydown', tecla); antes?.focus?.(); resolve(r); };
    const tecla = (ev) => {
      if (ev.key === 'Escape') fechar(false);
      if (ev.key === 'Tab') { // prende o foco dentro da caixa
        const bs = [...f.querySelectorAll('button')];
        const i = bs.indexOf(document.activeElement);
        ev.preventDefault();
        bs[(i + (ev.shiftKey ? -1 : 1) + bs.length) % bs.length].focus();
      }
    };
    f.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-r]');
      if (b) fechar(b.dataset.r === '1'); else if (ev.target === f) fechar(false);
    });
    document.addEventListener('keydown', tecla);
    document.body.append(f);
    f.querySelector('[data-r="1"]').focus();
  });
}
