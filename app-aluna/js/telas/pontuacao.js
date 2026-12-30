// Qual é o sinal? (#pontuacao). Motor: motor/pontuacao.js · frases: motor/fichas-pontuacao.js.
import { esc } from '../util/html.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { montarRodadaPontuacao, nomeSinal } from '../motor/pontuacao.js';
import { opcoesJogo } from '../opcoes-jogo.js';

const comLacuna = (frase, dentro) => esc(frase).replace(/\n/g, '<br>').replace('___', dentro);

export function telaPontuacao(app) {
  jogoPorRodadas(app, {
    id: 'pontuacao', titulo: '❗ Qual é o sinal?', cor: 'var(--portugues)', voltar: '#materia/portugues',
    instrucao: 'Leia a frase <strong>em voz alta</strong>, com emoção. O jeito de falar ajuda a achar o sinal!',
    itens: montarRodadaPontuacao(),
    desenhar(area, item, responder) {
      const sinal = item.tipo === 'sinal';
      area.innerHTML = `<p class="pergunta-jogo">${item.pergunta}</p>
        <p class="frase-lacuna">${comLacuna(item.frase, '<span class="lacuna-jogo">?</span>')}</p><div class="pon-opcoes"></div>`;
      opcoesJogo(area.querySelector('.pon-opcoes'), item.opcoes, item.certa, (certa) => {
        if (sinal) {
          const l = area.querySelector('.lacuna-jogo');
          l.textContent = item.certa;
          l.classList.add('cheia');
        }
        responder(certa, item.explica);
      }, sinal ? (s) => `<b class="sinal">${s}</b><small>${nomeSinal(s)}</small>` : undefined);
    },
  });
}
