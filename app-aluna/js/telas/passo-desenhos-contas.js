// Desenhos da conta armada e da chave da divisão (Passo a Passo).
import { esc } from '../util/html.js';

const CABECALHOS_ORDEM = ['DM', 'UM', 'C', 'D', 'U'];

function digitosAlinhados(num, totalCols) {
  const str = String(num);
  return Array.from({ length: totalCols }, (_, i) => {
    const pos = str.length - totalCols + i;
    return pos >= 0 ? str[pos] : '';
  });
}

export function desenharContaArmada(conta) {
  const { operacao, a, b, colunas } = conta;
  const sinal = operacao === 'soma' ? '+' : operacao === 'subtracao' ? '−' : '×';
  const headers = CABECALHOS_ORDEM.slice(CABECALHOS_ORDEM.length - colunas);
  const dA = digitosAlinhados(a, colunas);
  const dB = digitosAlinhados(b, colunas);

  const celulasHeader = ['<span class="pap-col-sinal"></span>']
    .concat(headers.map((h) => `<span class="pap-ordem-titulo">${h}</span>`))
    .join('');

  const celulasVai = ['<span class="pap-col-sinal"></span>']
    .concat(Array.from({ length: colunas }, (_, idx) => {
      const c = colunas - 1 - idx;
      return `<span class="pap-vai" data-vai="${c}" aria-hidden="true"></span>`;
    }))
    .join('');

  const celulasA = ['<span class="pap-col-sinal"></span>']
    .concat(dA.map((d, idx) => {
      const c = colunas - 1 - idx;
      return `<span class="pap-celula pap-parcela-a" data-sup="${c}">
        <span class="pap-novo-sup" data-novosup="${c}"></span>
        <span class="pap-dig-sup">${esc(d)}</span>
        <span class="pap-emprestado" data-emp="${c}"></span>
      </span>`;
    }))
    .join('');

  const celulasB = [`<span class="pap-col-sinal">${sinal}</span>`]
    .concat(dB.map((d) => `<span class="pap-celula">${esc(d)}</span>`))
    .join('');

  const celulasRes = ['<span class="pap-col-sinal">=</span>']
    .concat(Array.from({ length: colunas }, (_, idx) => {
      const c = colunas - 1 - idx;
      return `<span class="pap-celula pap-res" data-res="${c}"></span>`;
    }))
    .join('');

  return `<div class="pap-quadro-conta" style="--pap-cols:${colunas}">
    <div class="pap-linha-ordens">${celulasHeader}</div>
    <div class="pap-linha-vai">${celulasVai}</div>
    <div class="pap-linha-num">${celulasA}</div>
    <div class="pap-linha-num pap-linha-b">${celulasB}</div>
    <div class="pap-linha-res">${celulasRes}</div>
  </div>`;
}

export function desenharDivisaoChave(conta) {
  const { dividendo, divisor } = conta;
  const digs = String(dividendo).split('');
  const divHtml = digs
    .map((d, i) => `<span class="pap-div-dig" data-divdig="${i}">${esc(d)}</span>`)
    .join('');

  return `<div class="pap-chave-wrap">
    <div class="pap-chave-esq">
      <div class="pap-dividendo">${divHtml}</div>
      <div class="pap-passos-div" data-passos-div></div>
    </div>
    <div class="pap-chave-dir">
      <div class="pap-divisor">${esc(String(divisor))}</div>
      <div class="pap-quociente">
        <span class="pap-q-dig" data-qpos="0"></span>
        <span class="pap-q-dig" data-qpos="1"></span>
        <span class="pap-q-dig" data-qpos="2"></span>
      </div>
    </div>
  </div>`;
}
