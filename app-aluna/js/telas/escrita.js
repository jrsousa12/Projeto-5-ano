// Escrever certo (#escrita). Motor: motor/escrita.js · palavras e regras: motor/fichas-escrita.js.
import { esc } from '../util/html.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { montarRodadaEscrita } from '../motor/escrita.js';
import { opcoesJogo } from '../opcoes-jogo.js';

export function telaEscrita(app) {
  jogoPorRodadas(app, {
    id: 'escrita', titulo: '✏️ Escrever certo', cor: 'var(--portugues)', voltar: '#materia/portugues',
    instrucao: 'Falta um pedacinho! Pense em <strong>como a palavra se escreve</strong> e toque na resposta.',
    itens: montarRodadaEscrita(),
    desenhar(area, item, responder) {
      area.innerHTML = `${item.figura ? `<p class="figura-palavra" aria-hidden="true">${item.figura}</p>` : ''}
        <p class="palavra-lacuna${item.inteira.includes(' ') ? ' frase' : ''}">${esc(item.antes)}<span class="lacuna-jogo">?</span>${esc(item.depois)}</p><div class="esc-opcoes"></div>`;
      opcoesJogo(area.querySelector('.esc-opcoes'), item.opcoes, item.certa, (certa) => {
        const l = area.querySelector('.lacuna-jogo');
        l.textContent = item.certa === '(nada)' ? '' : item.certa;
        l.classList.add('cheia');
        responder(certa, item.explica);
      }, (o) => (o === '(nada)' ? 'sem H' : o), 'lado-a-lado');
    },
  });
}
