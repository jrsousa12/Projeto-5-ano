// Questões de tocar numa opção: multipla, lacuna e vf.
import { esc, md } from '../util/html.js';
import { embaralhar } from '../util/sorteio.js';

export function enunciadoHtml(q) {
  if (q.tipo === 'vf') return `<p class="enunciado"><span class="selo-vf">Verdadeiro ou falso?</span><br>${md(q.afirmacao)}</p>`;
  if (q.tipo === 'lacuna') return `<p class="enunciado">${md(q.enunciado).replace(/_{2,}/g, '<span class="lacuna">?</span>')}</p>`;
  return `<p class="enunciado">${md(q.enunciado)}</p>`;
}

export function montarEscolha(q, el, responder) {
  const opcoes = q.tipo === 'vf'
    ? [{ rotulo: '✔️ Verdadeiro', valor: true }, { rotulo: '✖️ Falso', valor: false }]
    : embaralhar(q.alternativas).map((a) => ({ rotulo: a, valor: a }));
  el.innerHTML = `<div class="opcoes ${q.tipo === 'vf' ? 'opcoes-vf' : ''}">${opcoes.map((o, i) =>
    `<button class="opcao" type="button" data-i="${i}">${esc(o.rotulo)}</button>`).join('')}</div>`;
  el.querySelectorAll('.opcao').forEach((b) => b.addEventListener('click', () => {
    const o = opcoes[Number(b.dataset.i)];
    el.querySelectorAll('.opcao').forEach((x) => { x.disabled = true; });
    responder(o.valor, (certa) => {
      b.classList.add(certa ? 'certa' : 'errada');
      if (!certa) {
        const certaValor = q.tipo === 'vf' ? q.resposta : q.alternativas[0];
        const i = opcoes.findIndex((x) => x.valor === certaValor);
        el.querySelector(`[data-i="${i}"]`).classList.add('era-esta');
      }
    });
  }));
}
