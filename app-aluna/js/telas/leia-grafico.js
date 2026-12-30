// Leia o gráfico (#grafico): figura sorteada + pergunta de escolher. Motor: motor/grafico-jogo.js.
import { figuraHtml } from '../figuras/index.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { montarRodadaGrafico } from '../motor/grafico-jogo.js';
import { opcoesJogo } from '../opcoes-jogo.js';

export function telaLeiaGrafico(app) {
  jogoPorRodadas(app, {
    id: 'grafico', titulo: '📊 Leia o gráfico', cor: 'var(--matematica)', voltar: '#materia/matematica',
    instrucao: 'Antes de responder, leia o <strong>título</strong> e veja <strong>quanto vale cada linha</strong>.',
    itens: montarRodadaGrafico(),
    desenhar(area, item, responder) {
      area.innerHTML = `${figuraHtml(item.figura)}<p class="pergunta-jogo">${item.pergunta}</p><div class="graf-opcoes"></div>`;
      opcoesJogo(area.querySelector('.graf-opcoes'), item.opcoes, item.certa, (certa) => responder(certa, item.explica));
    },
  });
}
