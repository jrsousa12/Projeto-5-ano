// Atividades em casa (#casa/<matéria>): tarefas fora da tela, com material e passos. "✅ Fiz!" guarda a data
// (estado.casa) e o relatório leva ao professor. Lista em conteudo/atividades.json.
import { esc, md } from '../util/html.js';
import { hoje, dataBonita } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { materia, disponivel, listaAtividades } from '../conteudo.js';
import { cabecalho, construindo, toast } from '../comum.js';
import { atividadesDaMateria, alternarCasa } from '../motor/casa.js';
import { festejar } from '../festa.js';

function cartao(x, feita) {
  return `<article class="cartao atividade ${feita ? 'feita' : ''}">
    <h2>${esc(x.titulo)} <small class="cod">${esc(x.habilidade)}</small></h2>
    <p class="material">🧺 <b>Material:</b> ${md(x.material)}</p>
    <ol class="passos-casa">${x.passos.map((p) => `<li>${md(p)}</li>`).join('')}</ol>
    ${x.desafio ? `<p class="desafio">⭐ <b>Desafio:</b> ${md(x.desafio)}</p>` : ''}
    <button class="btn ${feita ? 'sec' : ''}" type="button" data-fiz="${esc(x.id)}">${feita ? `✅ Feita em ${dataBonita(feita)} (desfazer)` : '✅ Fiz!'}</button>
  </article>`;
}

export function telaCasa(app, mid) {
  const m = materia(mid);
  if (!m) { location.hash = '#inicio'; return; }
  const cor = `var(--${m.id})`;
  const lista = atividadesDaMateria(listaAtividades(), m.id, disponivel);
  const desenhar = () => {
    const feitas = lista.filter((x) => app.estado.casa?.[x.id]).length;
    app.tela.innerHTML = `${cabecalho(`🏠 Atividades em casa`, `#materia/${m.id}`, cor)}
      <section class="casa" style="--cor:${cor}">
      ${lista.length ? `${clauFala(`Hora de estudar <strong>longe da tela</strong>! Faça com calma e, se precisar, peça ajuda a um adulto. 🏡<br>Feitas: <strong>${feitas} de ${lista.length}</strong>`, 'feliz')}
        ${lista.map((x) => cartao(x, app.estado.casa?.[x.id])).join('')}` : construindo('as atividades de casa')}
      </section>`;
    app.tela.querySelectorAll('[data-fiz]').forEach((b) => b.addEventListener('click', () => {
      const marcou = alternarCasa(app.estado, b.dataset.fiz, hoje());
      app.salvar();
      if (marcou) { festejar(); toast('🏠 Muito bem! O professor vai ver no seu relatório.'); }
      desenhar();
    }));
  };
  desenhar();
}
