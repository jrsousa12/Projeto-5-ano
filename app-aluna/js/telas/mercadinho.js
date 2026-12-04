// Mercadinho da Clau (#mercadinho, Matemática; EF05MA07 e EF05MA08): 1) escolher o total da compra;
// 2) montar o troco tocando nas cédulas e moedas (tocar na peça do troco tira). Ponto se os dois passos derem certo.
import { disponivel } from '../conteudo.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { montarRodadaMercadinho, conferirTroco, explicarTotal, explicarTroco, reais, soma, DINHEIRO, MAX_PECAS }
  from '../motor/mercadinho.js';

export const PRECISA_MERCADINHO = ['ma-quatro-operacoes'];

const peca = (c, extra = '') => `<button class="dinheiro ${c >= 200 ? 'cedula' : 'moeda'}" type="button" data-c="${c}" ${extra}
  aria-label="${reais(c)}">${c >= 100 ? `<small>R$</small>${c / 100}` : `${c}<small>centavos</small>`}</button>`;

function passoTroco(area, x, acertouTotal, responder) {
  const caixa = area.querySelector('.merc-troco');
  caixa.innerHTML = `<p class="pergunta-jogo">Você pagou com <strong>${reais(x.pago)}</strong>. Monte o <strong>troco</strong>!</p>
    <div class="merc-dinheiro">${DINHEIRO.map((c) => peca(c)).join('')}</div>
    <div class="merc-bandeja" aria-live="polite"><span class="merc-vazia">Toque no dinheiro para dar o troco</span></div>
    <p class="centro merc-soma">Troco montado: <b>${reais(0)}</b></p>
    <button class="btn grande" type="button" data-conferir disabled>Conferir ✔️</button>`;
  const pecas = [];
  const bandeja = caixa.querySelector('.merc-bandeja');
  const desenhar = () => {
    bandeja.innerHTML = pecas.length ? pecas.map((c, k) => peca(c, `data-k="${k}"`)).join('') : '<span class="merc-vazia">Toque no dinheiro para dar o troco</span>';
    caixa.querySelector('.merc-soma b').textContent = reais(soma(pecas));
    caixa.querySelector('[data-conferir]').disabled = !pecas.length;
  };
  caixa.querySelectorAll('.merc-dinheiro .dinheiro').forEach((b) => b.addEventListener('click', () => {
    if (pecas.length < MAX_PECAS) { pecas.push(Number(b.dataset.c)); desenhar(); }
  }));
  bandeja.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-k]');
    if (b && !caixa.classList.contains('travada')) { pecas.splice(Number(b.dataset.k), 1); desenhar(); }
  });
  caixa.querySelector('[data-conferir]').addEventListener('click', (ev) => {
    ev.currentTarget.disabled = true;
    caixa.classList.add('travada');
    caixa.querySelectorAll('.merc-dinheiro .dinheiro').forEach((b) => { b.disabled = true; });
    const trocoCerto = conferirTroco(x, pecas);
    bandeja.classList.add(trocoCerto ? 'certa' : 'errada');
    const voce = trocoCerto ? '' : `Você deu ${reais(soma(pecas))}. `;
    responder(acertouTotal && trocoCerto, `${explicarTotal(x)}<br>${voce}${explicarTroco(x)}`);
  });
}

export function telaMercadinho(app) {
  if (!PRECISA_MERCADINHO.some(disponivel)) { location.hash = '#inicio'; return; }
  jogoPorRodadas(app, {
    id: 'mercadinho', titulo: '🛒 Mercadinho da Clau', cor: 'var(--matematica)', voltar: '#materia/matematica',
    instrucao: 'Vamos às compras! Primeiro descubra <strong>quanto deu</strong> a compra; depois monte o <strong>troco</strong> com cédulas e moedas.',
    itens: montarRodadaMercadinho(),
    desenhar(area, x, responder) {
      area.innerHTML = `<ul class="merc-lista">${x.itens.map((i) => `<li><span class="merc-emoji">${i.emoji}</span>
        <span>${i.qtd > 1 ? `<strong>${i.qtd} ×</strong> ` : ''}${i.nome}</span><span class="merc-preco">${reais(i.preco)}${i.qtd > 1 ? ' cada' : ''}</span></li>`).join('')}</ul>
        <p class="pergunta-jogo">Quanto deu a compra?</p>
        <div class="jogo-opcoes merc-total">${x.opcoes.map((v) => `<button class="opcao" type="button" data-v="${v}">${reais(v)}</button>`).join('')}</div>
        <div class="merc-troco"></div>`;
      area.querySelectorAll('.merc-total .opcao').forEach((b) => b.addEventListener('click', () => {
        const certa = Number(b.dataset.v) === x.total;
        area.querySelectorAll('.merc-total .opcao').forEach((o) => {
          o.disabled = true;
          if (Number(o.dataset.v) === x.total) o.classList.add('certa');
        });
        if (!certa) b.classList.add('errada');
        passoTroco(area, x, certa, responder);
        area.querySelector('.merc-troco').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }));
    },
  });
}
