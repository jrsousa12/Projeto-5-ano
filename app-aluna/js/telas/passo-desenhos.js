// Desenhos didáticos (conta armada, chave da divisão, barras de fração e grade 10x10) para o Passo a Passo.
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

function barraHtml(den, pintadas, classeExtra = '') {
  const fatias = Array.from({ length: den }, (_, i) => {
    const ativa = i < pintadas ? ' is-pintada' : '';
    return `<span class="pap-fatia${ativa}" data-fatia="${i}"></span>`;
  }).join('');
  return `<div class="pap-barra ${classeExtra}" style="--pap-den:${den}">${fatias}</div>`;
}

export function desenharBarrasFracao(conta) {
  const { operacao, den } = conta;
  if (operacao === 'fracao-soma') {
    return `<div class="pap-fracoes-area" data-frac-area>
      <div class="pap-frac-bloco">
        <span class="pap-frac-legenda">${conta.n1}/${den}</span>
        ${barraHtml(den, conta.n1, 'pap-barra-1')}
      </div>
      <span class="pap-frac-op">+</span>
      <div class="pap-frac-bloco pap-bloco-2">
        <span class="pap-frac-legenda">${conta.n2}/${den}</span>
        ${barraHtml(den, conta.n2, 'pap-barra-2')}
      </div>
      <div class="pap-frac-resultado" data-frac-res></div>
    </div>`;
  }
  if (operacao === 'fracao-sub') {
    return `<div class="pap-fracoes-area" data-frac-area>
      <div class="pap-frac-bloco">
        <span class="pap-frac-legenda">${conta.n1}/${den} − ${conta.n2}/${den}</span>
        ${barraHtml(den, conta.n1, 'pap-barra-1')}
      </div>
      <div class="pap-frac-resultado" data-frac-res></div>
    </div>`;
  }
  const rep = Array.from({ length: conta.mult }, () => barraHtml(den, conta.numBase, 'pap-barra-rep')).join('');
  return `<div class="pap-fracoes-area" data-frac-area>
    <span class="pap-frac-legenda">${conta.mult} × ${conta.numBase}/${den}</span>
    <div class="pap-barras-mult">${rep}</div>
    <div class="pap-frac-resultado" data-frac-res></div>
  </div>`;
}

export function desenharGradePorcentagem(conta) {
  const celulas = Array.from({ length: 100 }, (_, i) => `<span class="pap-quad" data-quad="${i}"></span>`).join('');
  return `<div class="pap-grade-wrap">
    <div class="pap-grade-100" data-grade>${celulas}</div>
    <div class="pap-grade-info" data-grade-info>0 de 100</div>
  </div>`;
}

export function desenharVisualConta(conta) {
  if (conta.operacao === 'divisao') return desenharDivisaoChave(conta);
  if (conta.operacao.startsWith('fracao')) return desenharBarrasFracao(conta);
  if (conta.operacao === 'porcentagem') return desenharGradePorcentagem(conta);
  return desenharContaArmada(conta);
}

export function aplicarEfeitoDesenho(raiz, conta, efeito) {
  if (!raiz || !efeito) return;

  if (efeito.acao === 'escrever') {
    const cel = raiz.querySelector(`[data-res="${efeito.coluna}"]`);
    if (cel) {
      cel.textContent = String(efeito.valor);
      cel.classList.add('is-animando');
    }
    if (efeito.vaiUm) {
      const vai = raiz.querySelector(`[data-vai="${efeito.coluna + 1}"]`);
      if (vai) {
        vai.textContent = String(efeito.vaiUm);
        vai.classList.add('is-visivel');
      }
    }
    if (efeito.extraColuna !== undefined) {
      const extra = raiz.querySelector(`[data-res="${efeito.extraColuna}"]`);
      if (extra) {
        extra.textContent = String(efeito.extraValor);
        extra.classList.add('is-animando');
      }
    }
  } else if (efeito.acao === 'emprestar') {
    const viz = raiz.querySelector(`[data-sup="${efeito.coluna + 1}"]`);
    const atual = raiz.querySelector(`[data-emp="${efeito.coluna}"]`);
    if (viz) {
      viz.classList.add('is-riscado');
      const novo = viz.querySelector('[data-novosup]');
      const orig = Number(viz.querySelector('.pap-dig-sup')?.textContent || 0);
      if (novo) novo.textContent = String(orig - 1);
    }
    if (atual) {
      atual.textContent = '1';
      atual.classList.add('is-visivel');
    }
  } else if (efeito.acao === 'agrupar') {
    for (let i = 0; i <= efeito.ate; i += 1) {
      raiz.querySelector(`[data-divdig="${i}"]`)?.classList.add('is-agrupado');
    }
  } else if (efeito.acao === 'quociente') {
    const qEl = raiz.querySelector(`[data-qpos="${efeito.pos}"]`);
    if (qEl) {
      qEl.textContent = String(efeito.valor);
      qEl.classList.add('is-animando');
    }
  } else if (efeito.acao === 'produto') {
    const box = raiz.querySelector('[data-passos-div]');
    if (box) {
      const p = document.createElement('div');
      p.className = 'pap-div-linha pap-div-prod is-animando';
      p.style.setProperty('--pap-col-fim', String(efeito.colFim));
      p.textContent = `− ${efeito.valor}`;
      box.appendChild(p);
    }
  } else if (efeito.acao === 'resto') {
    const box = raiz.querySelector('[data-passos-div]');
    if (box) {
      const r = document.createElement('div');
      r.className = 'pap-div-linha pap-div-resto is-animando';
      r.style.setProperty('--pap-col-fim', String(efeito.colFim + (efeito.baixar ? 1 : 0)));
      r.innerHTML = efeito.baixar
        ? `<span>${efeito.valor}</span><span class="pap-baixado">${efeito.baixar.digito}</span>`
        : `<span>${efeito.valor}</span>`;
      box.appendChild(r);
      if (efeito.baixar) {
        raiz.querySelector(`[data-divdig="${efeito.baixar.col}"]`)?.classList.add('is-baixado');
      }
    }
  } else if (efeito.acao === 'destacarDenominador') {
    raiz.querySelector('[data-frac-area]')?.classList.add('is-destaque-den');
  } else if (efeito.acao === 'juntarFrac') {
    const res = raiz.querySelector('[data-frac-res]');
    raiz.querySelector('[data-frac-area]')?.classList.add('is-juntando');
    if (res) {
      res.innerHTML = `<span class="pap-frac-legenda">Total junto: ${conta.resNum}/${conta.den}</span>${barraHtml(conta.den, conta.resNum, 'is-animando')}`;
    }
  } else if (efeito.acao === 'tirarFrac') {
    const fatias = [...raiz.querySelectorAll('.pap-barra-1 .pap-fatia.is-pintada')];
    fatias.slice(-efeito.quantos).forEach((el) => el.classList.add('is-saindo'));
  } else if (efeito.acao === 'concluirFrac') {
    const res = raiz.querySelector('[data-frac-res]');
    if (res) {
      res.innerHTML = `<span class="pap-frac-legenda is-final">Resultado: ${efeito.num}/${efeito.den}</span>${barraHtml(efeito.den, efeito.num, 'is-animando')}`;
    }
  } else if (efeito.acao === 'pintarGrade') {
    const quads = raiz.querySelectorAll('[data-quad]');
    const info = raiz.querySelector('[data-grade-info]');
    quads.forEach((q, idx) => {
      if (idx < efeito.quantos) {
        q.style.transitionDelay = `${Math.min(idx * 8, 450)}ms`;
        q.classList.add('is-pintado');
      }
    });
    if (info) info.textContent = `${efeito.quantos} de 100 (${efeito.quantos}%)`;
  } else if (efeito.acao === 'agruparGrade') {
    raiz.querySelector('[data-grade]')?.classList.add(`is-grupo-${efeito.pct}`);
  } else if (efeito.acao === 'concluirGrade') {
    const info = raiz.querySelector('[data-grade-info]');
    if (info) info.textContent = `${conta.pct}% de ${conta.base} = ${efeito.resultado}`;
  }
}
