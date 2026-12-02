// Questão de ligar colunas: toca um item da esquerda e depois um da direita.
import { esc } from '../util/html.js';
import { embaralhar } from '../util/sorteio.js';

const CORES = ['#7a5cc0', '#2f80d1', '#e8743b', '#3aa676', '#d64f8a'];

export function montarLigar(q, el, responder) {
  const esq = embaralhar(q.pares.map((p) => p[0]));
  const dir = embaralhar(q.pares.map((p) => p[1]));
  const ligados = new Map(); // esquerda -> direita
  let marcado = null;

  el.innerHTML = `<p class="instrucao">Toque em um item da esquerda e depois no par dele.</p>
    <div class="ligar"><div class="col">${esq.map((t, i) => `<button type="button" class="item" data-l="e" data-i="${i}">${esc(t)}</button>`).join('')}</div>
    <div class="col">${dir.map((t, i) => `<button type="button" class="item" data-l="d" data-i="${i}">${esc(t)}</button>`).join('')}</div></div>
    <div class="acoes"><button type="button" class="btn sec limpar">Limpar</button><button type="button" class="btn conferir" disabled>Conferir</button></div>`;

  const pintar = () => {
    el.querySelectorAll('.item').forEach((b) => { b.style.background = ''; b.classList.remove('marcado'); });
    [...ligados.entries()].forEach(([e, d], n) => {
      const cor = CORES[n % CORES.length];
      el.querySelector(`[data-l="e"][data-i="${esq.indexOf(e)}"]`).style.background = cor;
      el.querySelector(`[data-l="d"][data-i="${dir.indexOf(d)}"]`).style.background = cor;
    });
    if (marcado !== null) el.querySelector(`[data-l="e"][data-i="${marcado}"]`).classList.add('marcado');
    el.querySelector('.conferir').disabled = ligados.size !== q.pares.length;
  };

  el.querySelectorAll('.item').forEach((b) => b.addEventListener('click', () => {
    const i = Number(b.dataset.i);
    if (b.dataset.l === 'e') {
      ligados.delete(esq[i]);
      marcado = i;
    } else if (marcado !== null) {
      for (const [e, d] of ligados) if (d === dir[i]) ligados.delete(e);
      ligados.set(esq[marcado], dir[i]);
      marcado = null;
    }
    pintar();
  }));
  el.querySelector('.limpar').addEventListener('click', () => { ligados.clear(); marcado = null; pintar(); });
  el.querySelector('.conferir').addEventListener('click', () => {
    el.querySelectorAll('button').forEach((x) => { x.disabled = true; });
    responder([...ligados.entries()], () => {});
  });
}
