// Caixa "📖 Reveja" na correção: abre ali mesmo o cartão da lição que explica a questão.
import { esc, md } from './util/html.js';
import { assunto } from './conteudo.js';
import { cartaoDaQuestao } from './motor/reveja.js';

// carregar: de onde vem a lição (os temas do Degrau não são assuntos e não têm página própria).
export async function caixaReveja(aid, q, carregar = assunto) {
  try {
    const a = await carregar(aid);
    const i = cartaoDaQuestao(a, q);
    if (i < 0) return '';
    const c = a.cartoes[i];
    return `<details class="reveja"><summary>📖 Reveja: <strong>${esc(c.titulo)}</strong></summary>
      <p>${md(c.texto)}</p>${c.exemplo ? `<div class="exemplo"><span>Exemplo</span>${md(c.exemplo)}</div>` : ''}
      ${a.reforco ? '' : `<a class="link-licao" href="#assunto/${a.id}">Abrir a lição inteira →</a>`}</details>`;
  } catch { return ''; }
}
