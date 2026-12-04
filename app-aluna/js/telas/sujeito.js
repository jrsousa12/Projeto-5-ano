// Caça ao sujeito (#sujeito): toca nas palavras do SUJEITO e confere; depois a frase aparece
// com o sujeito e o predicado coloridos. Frases sorteadas pelo motor (motor/sujeito.js).
import { esc } from '../util/html.js';
import { materia, disponivel } from '../conteudo.js';
import { montarRodadaSujeito, conferirSujeito, textoDe } from '../motor/sujeito.js';
import { jogoPorRodadas } from '../rodada-jogo.js';

export const ASSUNTO_SUJEITO = 'lp-sujeito-predicado';

function frasePintada(palavras) {
  return palavras.map((p) => `<span class="${p.sujeito ? 'eh-sujeito' : 'eh-predicado'}">${esc(p.t)}</span>`).join(' ');
}

export function telaSujeito(app) {
  if (!disponivel(ASSUNTO_SUJEITO)) { location.hash = '#inicio'; return; }
  const cor = `var(--${materia('portugues').id})`;
  jogoPorRodadas(app, {
    id: 'sujeito', titulo: '🔎 Caça ao sujeito', cor, voltar: '#materia/portugues',
    instrucao: 'Toque nas palavras do <strong>sujeito</strong>: de <strong>quem</strong> ou do <strong>quê</strong> a frase fala. O resto é o predicado!',
    itens: montarRodadaSujeito(),
    desenhar(area, palavras, responder) {
      area.innerHTML = `<p class="pergunta-jogo">Quem é o sujeito desta frase?</p>
        <div class="frase-caca">${palavras.map((p, i) => `<button type="button" class="palavra" data-i="${i}" aria-pressed="false">${esc(p.t)}</button>`).join(' ')}<span class="ponto">.</span></div>
        <button class="btn grande" type="button" data-conferir disabled>Conferir ✔️</button>`;
      const marcadas = new Set();
      const conferir = area.querySelector('[data-conferir]');
      area.querySelectorAll('.palavra').forEach((b) => b.addEventListener('click', () => {
        const i = Number(b.dataset.i);
        marcadas.has(i) ? marcadas.delete(i) : marcadas.add(i);
        b.classList.toggle('marcada', marcadas.has(i));
        b.setAttribute('aria-pressed', marcadas.has(i));
        conferir.disabled = !marcadas.size;
      }));
      conferir.addEventListener('click', () => {
        area.querySelectorAll('button').forEach((b) => { b.disabled = true; });
        area.querySelector('.frase-caca').innerHTML = `${frasePintada(palavras)}.`;
        responder(conferirSujeito(palavras, [...marcadas]),
          `<span class="eh-sujeito">Sujeito: ${esc(textoDe(palavras, true))}</span> · <span class="eh-predicado">Predicado: ${esc(textoDe(palavras, false))}</span>`);
      });
    },
  });
}
