// Jogos de ordem (#ordem/fatos, #ordem/cadeia, #ordem/fracoes): rodadas no molde rodada-jogo.js com a
// questão de ordenar (questoes/ordenar.js) e a regra única de correção (corrigir.js). Motor: motor/ordem.js.
import { md } from '../util/html.js';
import { disponivel } from '../conteudo.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { montarOrdenar } from '../questoes/ordenar.js';
import { correta } from '../questoes/corrigir.js';
import { JOGOS_ORDEM, montarRodadaOrdem } from '../motor/ordem.js';

export function telaOrdem(app, tipo = '') {
  const j = JOGOS_ORDEM[tipo];
  if (!j || !j.precisa.some(disponivel)) { location.hash = '#inicio'; return; }
  jogoPorRodadas(app, {
    id: `ordem-${tipo}`, titulo: j.titulo, cor: `var(--${j.materia})`, voltar: `#materia/${j.materia}`, instrucao: j.instrucao,
    itens: montarRodadaOrdem(tipo),
    desenhar(area, item, responder) {
      area.innerHTML = `<p class="pergunta-jogo">${md(item.pergunta)}</p><div class="questao-ordem jogo-ordem-${tipo}"></div>`;
      const q = { tipo: 'ordenar', itens: item.itens };
      montarOrdenar(q, area.querySelector('.questao-ordem'), (resposta) => responder(correta(q, resposta), item.explica));
    },
  });
}
