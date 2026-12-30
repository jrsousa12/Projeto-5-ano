// Flashcards (#cartoes/<assunto> ou #cartoes/<matéria>): toca para virar; "Sabia" ou "Ainda não".
// "Ainda não" volta para o fim da rodada (uma vez). No fim, marca o passo da missão do dia.
import { esc, md } from '../util/html.js';
import { hoje } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { assunto, materia, materiaDoAssunto, disponivel } from '../conteudo.js';
import { assuntosDaProva } from '../grupos.js';
import { cabecalho, barra } from '../comum.js';
import { cartoesDoAssunto, montarBaralho, registrarCartao, contarSabidos } from '../motor/cartoes.js';
import { marcarMissao } from '../motor/missao.js';
import { botaoOuvir, calar } from '../voz.js';
import { somAcerto } from '../sons.js';
import { festejar } from '../festa.js';

// Assuntos do baralho: o próprio assunto ou os assuntos liberados da matéria.
function alvoDe(param) {
  const m = materia(param);
  if (m) return { m, aids: assuntosDaProva(m.id).length ? assuntosDaProva(m.id) : m.assuntos.map((a) => a.id).filter(disponivel), voltar: `#materia/${m.id}`, nome: m.nome };
  const ma = materiaDoAssunto(param);
  if (!ma || !disponivel(param)) return null;
  return { m: ma, aids: [param], voltar: `#assunto/${param}`, nome: ma.assuntos.find((a) => a.id === param).titulo };
}

export async function telaCartoes(app, param) {
  const alvo = alvoDe(param);
  if (!alvo || !alvo.aids.length) { location.hash = '#inicio'; return; }
  const cor = `var(--${alvo.m.id})`;
  const todos = (await Promise.all(alvo.aids.map(assunto))).flatMap(cartoesDoAssunto);
  const fila = montarBaralho(todos, app.estado);
  const repetidos = new Set();
  let i = 0;
  let sabia = 0;

  const fim = () => {
    calar();
    marcarMissao(app.estado, hoje(), 'cartoes');
    app.salvar();
    app.conferirMedalhas();
    festejar();
    const total = contarSabidos(todos, app.estado);
    app.tela.innerHTML = `${cabecalho('🃏 Cartões', alvo.voltar, cor)}
      <section class="resultado" style="--cor:${cor}">
        ${clauFala(`<strong>Rodada de cartões feita!</strong><br>Você já sabe <strong>${total} de ${todos.length}</strong> palavras-chave de ${esc(alvo.nome)}.`, 'festa', 110)}
        <div class="acoes-final"><a class="btn grande" href="#cartoes/${param}" data-nova>🔄 Mais cartões</a>
        <a class="btn sec" href="#inicio">🏠 Início</a></div></section>`;
    app.tela.querySelector('[data-nova]').addEventListener('click', (ev) => { ev.preventDefault(); app.rotear(); });
  };

  const desenhar = () => {
    calar();
    if (i >= fila.length) { fim(); return; }
    const c = fila[i];
    app.tela.innerHTML = `${cabecalho(`🃏 Cartões: ${alvo.nome}`, alvo.voltar, cor)}
      <section class="cartoes" style="--cor:${cor}">
        <div class="placar"><span>Cartão ${i + 1} de ${fila.length}</span><span>✅ ${sabia}</span></div>
        ${barra(i / fila.length)}
        <button class="flash" type="button" aria-label="Virar o cartão">
          <span class="frente"><small>O que é…</small><strong>${esc(c.termo)}</strong><em>Toque para virar 👆</em></span>
          <span class="verso"><strong>${esc(c.termo)}</strong><span>${md(c.significado)}</span></span>
        </button>
        <div class="flash-acoes" hidden>
          ${botaoOuvir(`${c.termo}: ${c.significado}`)}
          <button class="btn sec" type="button" data-sabia="0">🤔 Ainda não</button>
          <button class="btn" type="button" data-sabia="1">😄 Sabia!</button>
        </div>
      </section>`;
    const flash = app.tela.querySelector('.flash');
    const acoes = app.tela.querySelector('.flash-acoes');
    flash.addEventListener('click', () => { flash.classList.toggle('virado'); acoes.hidden = false; });
    acoes.querySelectorAll('[data-sabia]').forEach((b) => b.addEventListener('click', () => {
      const sim = b.dataset.sabia === '1';
      registrarCartao(app.estado, c, sim, hoje());
      if (sim) { sabia++; somAcerto(); } else if (!repetidos.has(c.termo)) { repetidos.add(c.termo); fila.push(c); }
      app.salvar();
      i++;
      desenhar();
    }));
  };
  desenhar();
}
