// Monte a palavra (#montepalavra): radical pronto + escolher a terminação certa. Motor: motor/monte-palavra.js.
import { esc } from '../util/html.js';
import { disponivel } from '../conteudo.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { TEMPOS } from '../motor/conjugar.js';
import { montarRodadaPalavra } from '../motor/monte-palavra.js';

export const PRECISA_PALAVRA = ['lp-verbos', 'lp-verbos-1conj', 'lp-verbos-2conj', 'lp-verbos-3conj'];

export function telaMontePalavra(app) {
  if (!PRECISA_PALAVRA.some(disponivel)) { location.hash = '#inicio'; return; }
  jogoPorRodadas(app, {
    id: 'montepalavra', titulo: '🧩 Monte a palavra', cor: 'var(--portugues)', voltar: '#materia/portugues',
    instrucao: 'O <strong>radical</strong> já está pronto. Escolha a <strong>terminação</strong> certa para a pessoa e o tempo pedidos.',
    itens: montarRodadaPalavra(),
    desenhar(area, item, responder) {
      area.innerHTML = `<p class="pergunta-jogo"><strong>${esc(item.quem)}</strong> + verbo <strong>${esc(item.verbo)}</strong><br>
        <span class="tempo-pedido">${esc(TEMPOS[item.tempo])}</span></p>
        <p class="palavra-montada"><span class="radical">${esc(item.radical)}</span><span class="encaixe">?</span></p>
        <div class="pistas-opcoes">${item.opcoes.map((o, i) => `<button class="opcao" type="button" data-i="${i}">-${esc(o)}</button>`).join('')}</div>`;
      area.querySelectorAll('.opcao').forEach((b) => b.addEventListener('click', () => {
        const escolhida = item.opcoes[Number(b.dataset.i)];
        const certa = escolhida === item.terminacao;
        area.querySelectorAll('.opcao').forEach((x, i) => {
          x.disabled = true;
          if (item.opcoes[i] === item.terminacao) x.classList.add('certa');
        });
        if (!certa) b.classList.add('errada');
        const enc = area.querySelector('.encaixe');
        enc.textContent = item.terminacao;
        enc.classList.add('cheio');
        responder(certa, `${esc(item.quem)} <strong>${esc(item.radical)}<u>${esc(item.terminacao)}</u></strong>: radical <strong>${esc(item.radical)}-</strong> + terminação <strong>-${esc(item.terminacao)}</strong> (${esc(TEMPOS[item.tempo])}).`);
      }));
    },
  });
}
