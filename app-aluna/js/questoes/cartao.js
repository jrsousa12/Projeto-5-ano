// Cartão da questão (separado de montar.js porque usa a voz, que só existe no navegador).
import { enunciado, textoParaOuvir } from './montar.js';
import { botaoOuvir } from '../voz.js';
import { md } from '../util/html.js';

// Cartão da questão (nível, botão de ouvir, enunciado, dica opcional e área de resposta): prática, simulado e desafio.
export const cartaoQuestao = (q, { dica = false } = {}) => `<article class="cartao-questao">
          <div class="cartao-topo"><span class="nivel">Nível ${q.nivel}</span>${botaoOuvir(textoParaOuvir(q))}</div>
          ${enunciado(q)}
          ${dica && q.dica ? `<details class="dica"><summary>💡 Ver dica</summary>${md(q.dica)}</details>` : ''}
          <div class="area-resposta"></div>
        </article>`;
