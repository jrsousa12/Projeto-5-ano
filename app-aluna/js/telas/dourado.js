// Material dourado (#dourado): mesa com cubo, placas, barras e cubinhos. Motor: motor/dourado.js · Estilo: css/dourado.css.
import { jogoPorRodadas } from '../rodada-jogo.js';
import { PECAS, montarRodadaDourado, juntar, milhar } from '../motor/dourado.js';
import { opcoesJogo } from '../opcoes-jogo.js';

const peca = (k) => `<i class="dou-peca dou-${k}"></i>`;

function colunaHtml(p, quantos, montar) {
  return `<div class="dou-coluna"><span class="dou-ordem">${p.ordem}</span>
    <div class="dou-pecas" role="img" aria-label="${quantos} ${quantos === 1 ? p.nome : p.plural}">${peca(p.chave).repeat(quantos)}</div>
    <b class="dou-conta">${quantos}</b>
    ${montar ? `<div class="dou-botoes"><button type="button" class="btn sec" data-p="${p.chave}" data-d="-1" aria-label="Tirar ${p.nome}">−</button>
      <button type="button" class="btn" data-p="${p.chave}" data-d="1" aria-label="Pôr ${p.nome}">+</button></div>` : ''}</div>`;
}

export function telaDourado(app) {
  jogoPorRodadas(app, {
    id: 'dourado', titulo: '🧱 Material dourado', cor: 'var(--matematica)', voltar: '#materia/matematica',
    instrucao: 'Cubo vale <strong>1 000</strong>, placa vale <strong>100</strong>, barra vale <strong>10</strong> e cubinho vale <strong>1</strong>.',
    itens: montarRodadaDourado(),
    desenhar(area, item, responder) {
      const montar = item.tipo === 'montar';
      const mesa = item.mesa || { m: 0, c: 0, d: 0, u: 0 };
      const pecas = PECAS.filter((p) => p.valor < 1000 || item.numero >= 1000);
      area.innerHTML = `<p class="pergunta-jogo">${item.pergunta}</p><div class="dou-mesa" style="--colunas:${pecas.length}"></div>
        ${montar ? '<button type="button" class="btn grande dou-pronto">Pronto!</button>' : '<div class="dou-opcoes"></div>'}`;
      const el = area.querySelector('.dou-mesa');
      const desenharMesa = (vale) => { el.innerHTML = pecas.map((p) => colunaHtml(p, mesa[p.chave], vale)).join(''); };
      desenharMesa(montar);
      if (!montar) {
        opcoesJogo(area.querySelector('.dou-opcoes'), item.opcoes, item.numero, (certa) => responder(certa, item.explica), milhar);
        return;
      }
      el.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-p]');
        if (!b) return;
        mesa[b.dataset.p] = Math.min(9, Math.max(0, mesa[b.dataset.p] + Number(b.dataset.d)));
        desenharMesa(true);
        el.querySelector(`[data-p="${b.dataset.p}"][data-d="${b.dataset.d}"]`).focus({ preventScroll: true });
      });
      area.querySelector('.dou-pronto').addEventListener('click', (ev) => {
        ev.target.remove();
        const feito = juntar(mesa);
        desenharMesa(false);
        responder(feito === item.numero, feito === item.numero ? item.explica : `Você montou ${milhar(feito)}. ${item.explica}`);
      });
    },
  });
}
