// Botão "← Anterior" da prática: rever as questões já respondidas na rodada, só para ler
// (a resposta não muda). rodada.res[k] = { certa, pq } é gravado ao responder (telas/pratica.js).
import { md } from './util/html.js';
import { enunciado, respostaCertaHtml, explicacaoHtml } from './questoes/montar.js';

export const podeVoltar = (rodada, k) => k >= 0 && Boolean(rodada.res?.[k]);

export const botaoAnterior = (rodada) => (podeVoltar(rodada, rodada.i - 1)
  ? '<button class="btn sec btn-anterior" type="button" data-anterior>← Anterior</button>' : '');

// Tela de leitura da questão k. Botões: data-anterior (mais uma para trás) e data-voltar (volta à questão atual).
export function htmlRever(rodada, k, q) {
  const r = rodada.res[k];
  return `<div class="placar"><span>👀 Revendo a questão ${k + 1} de ${rodada.itens.length}</span></div>
    <article class="cartao-questao rever">
      <div class="cartao-topo"><span class="nivel">Nível ${q.nivel}</span></div>
      ${enunciado(q)}
    </article>
    <div class="caixa-retorno ${r.certa ? 'ok' : 'erro'}">
      <strong>${r.certa ? '✅ Você acertou esta!' : '✖ Esta você errou. Olhe com calma:'}</strong>
      ${respostaCertaHtml(q)}
      ${r.pq ? `<p>${md(r.pq)}</p>` : ''}
      ${explicacaoHtml(q)}
      <div class="acoes-rever">
        ${podeVoltar(rodada, k - 1) ? '<button class="btn sec" type="button" data-anterior>← Anterior</button>' : ''}
        <button class="btn grande" type="button" data-voltar>Voltar para a questão ${rodada.i + 1} →</button>
      </div></div>`;
}
