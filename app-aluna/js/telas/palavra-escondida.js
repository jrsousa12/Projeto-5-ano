// Palavra escondida (#palavraescondida): tocar na 1ª e na última letra do pedaço. Motor: motor/palavra-escondida.js.
import { esc } from '../util/html.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { montarRodadaEscondida, acharEscondida, posicao, letras, pedaco, TIPOS_ESCONDIDA, HABILIDADE_ESCONDIDA }
  from '../motor/palavra-escondida.js';

const explicar = (item) => `<strong>${esc(item.palavra)}</strong> esconde: ${item.escondidas
  .map((e) => `${TIPOS_ESCONDIDA[e.tipo].emoji} <strong>${esc(e.p)}</strong>`).join(' · ')}`;

function desenhar(area, item, responder) {
  const achadas = new Set();
  let inicio = null;
  area.innerHTML = `<p class="pergunta-jogo">Ache ${item.escondidas.length > 1 ? `as ${item.escondidas.length} palavras escondidas` : 'a palavra escondida'}
    <span class="selo">${HABILIDADE_ESCONDIDA}</span></p>
    <div class="esc-letras">${letras(item.palavra).map((c, i) => `<button class="esc-letra" type="button" data-i="${i}">${esc(c)}</button>`).join('')}</div>
    <ul class="esc-lista">${item.escondidas.map((e, k) => `<li data-k="${k}">${TIPOS_ESCONDIDA[e.tipo].emoji} ${TIPOS_ESCONDIDA[e.tipo].nome}
      <span class="esc-espaco">${'_ '.repeat(letras(e.p).length).trim()}</span> <small>(${letras(e.p).length} letras)</small></li>`).join('')}</ul>
    <p class="esc-aviso" aria-live="polite"></p>
    <button class="btn sec esc-mostrar" type="button">🙈 Mostrar as respostas</button>`;
  const botoes = [...area.querySelectorAll('.esc-letra')];
  const aviso = area.querySelector('.esc-aviso');

  const marcar = (k) => {
    achadas.add(k);
    const [a, b] = posicao(item, k);
    for (let i = a; i <= b; i++) botoes[i].classList.add('achada');
    const li = area.querySelector(`.esc-lista li[data-k="${k}"]`);
    li.classList.add('achada');
    li.querySelector('.esc-espaco').textContent = `${item.escondidas[k].p} ✅`;
  };
  const terminar = (certa) => {
    botoes.forEach((b) => { b.disabled = true; b.classList.remove('inicio'); });
    area.querySelector('.esc-mostrar').remove();
    responder(certa, explicar(item));
  };

  botoes.forEach((b) => b.addEventListener('click', () => {
    const i = Number(b.dataset.i);
    if (inicio === null) { inicio = i; b.classList.add('inicio'); aviso.textContent = 'Agora toque na última letra.'; return; }
    botoes[inicio].classList.remove('inicio');
    const de = inicio;
    inicio = null;
    if (de === i) { aviso.textContent = ''; return; }
    const k = acharEscondida(item, de, i);
    if (k < 0) { aviso.textContent = `“${pedaco(item.palavra, de, i).toLocaleLowerCase('pt-BR')}” não está na lista desta vez. Tente outro pedaço!`; return; }
    if (achadas.has(k)) { aviso.textContent = 'Essa você já achou! 😉'; return; }
    marcar(k);
    aviso.textContent = '';
    if (achadas.size === item.escondidas.length) terminar(true);
  }));
  area.querySelector('.esc-mostrar').addEventListener('click', () => {
    item.escondidas.forEach((_, k) => { if (!achadas.has(k)) marcar(k); });
    aviso.textContent = '';
    terminar(false);
  });
}

export function telaPalavraEscondida(app) {
  jogoPorRodadas(app, {
    id: 'palavraescondida', titulo: '🔍 Palavra escondida', cor: 'var(--portugues)', voltar: '#materia/portugues',
    instrucao: 'Tem palavras <strong>escondidas</strong> dentro da palavra grande! Toque na <strong>primeira</strong> e depois na <strong>última</strong> letra de cada uma.',
    itens: montarRodadaEscondida(),
    desenhar,
  });
}
