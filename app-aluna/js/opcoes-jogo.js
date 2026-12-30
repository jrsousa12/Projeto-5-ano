// Botões de resposta dos jogos por rodadas: desenha, marca a certa e a errada e chama responder(certa, valor) uma vez.
// opcoes: valores (texto ou número) · mostrar: HTML de cada valor (padrão: o próprio texto).
import { esc } from './util/html.js';

export function opcoesJogo(el, opcoes, certa, responder, mostrar = esc, classe = '') {
  el.innerHTML = `<div class="opcoes-jogo ${classe}">${opcoes.map((o, i) => `<button class="opcao" type="button" data-i="${i}">${mostrar(o)}</button>`).join('')}</div>`;
  const botoes = [...el.querySelectorAll('.opcao')];
  botoes.forEach((b, i) => b.addEventListener('click', () => {
    botoes.forEach((x, k) => { x.disabled = true; if (opcoes[k] === certa) x.classList.add('certa'); });
    if (opcoes[i] !== certa) b.classList.add('errada');
    responder(opcoes[i] === certa, opcoes[i]);
  }));
}
