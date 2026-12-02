// Questão de ordenar: toca nos itens na ordem certa.
import { esc } from '../util/html.js';
import { embaralhar } from '../util/sorteio.js';

export function montarOrdenar(q, el, responder) {
  let soltos = embaralhar(q.itens);
  if (soltos.every((x, i) => x === q.itens[i])) soltos = [...soltos.slice(1), soltos[0]];
  const escolhidos = [];

  const desenhar = () => {
    el.innerHTML = `<p class="instrucao">Toque nos itens na ordem certa.</p>
      <ol class="fila">${escolhidos.map((t) => `<li>${esc(t)}</li>`).join('') || '<li class="vazio">…</li>'}</ol>
      <div class="opcoes">${soltos.map((t, i) => `<button type="button" class="opcao" data-i="${i}">${esc(t)}</button>`).join('')}</div>
      <div class="acoes"><button type="button" class="btn sec limpar">Recomeçar</button>
      <button type="button" class="btn conferir" ${soltos.length ? 'disabled' : ''}>Conferir</button></div>`;
    el.querySelectorAll('.opcao').forEach((b) => b.addEventListener('click', () => {
      escolhidos.push(soltos.splice(Number(b.dataset.i), 1)[0]);
      desenhar();
    }));
    el.querySelector('.limpar').addEventListener('click', () => {
      soltos = embaralhar(q.itens);
      escolhidos.length = 0;
      desenhar();
    });
    el.querySelector('.conferir').addEventListener('click', () => {
      el.querySelectorAll('button').forEach((x) => { x.disabled = true; });
      responder([...escolhidos], () => {});
    });
  };
  desenhar();
}
