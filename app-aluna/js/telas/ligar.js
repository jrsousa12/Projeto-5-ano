// Jogo de ligar pares (#ligar/pronomes): rodadas no molde rodada-jogo.js com a questão de ligar
// (questoes/ligar.js) e a regra única de correção (corrigir.js). Motor: motor/ligar-pares.js.
import { md } from '../util/html.js';
import { disponivel } from '../conteudo.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { montarLigar } from '../questoes/ligar.js';
import { correta } from '../questoes/corrigir.js';
import { JOGOS_LIGAR, montarRodadaLigar } from '../motor/ligar-pares.js';

export function telaLigar(app, tipo = '') {
  const j = JOGOS_LIGAR[tipo];
  if (!j || !j.precisa.some(disponivel)) { location.hash = '#inicio'; return; }
  jogoPorRodadas(app, {
    id: `ligar-${tipo}`, titulo: j.titulo, cor: `var(--${j.materia})`, voltar: `#materia/${j.materia}`, instrucao: j.instrucao,
    itens: montarRodadaLigar(disponivel),
    desenhar(area, item, responder) {
      area.innerHTML = `<p class="pergunta-jogo">${md(item.pergunta)}</p><div class="questao-ligar"></div>`;
      const q = { tipo: 'ligar', pares: item.pares };
      montarLigar(q, area.querySelector('.questao-ligar'), (resposta) => responder(correta(q, resposta), item.explica));
    },
  });
}
