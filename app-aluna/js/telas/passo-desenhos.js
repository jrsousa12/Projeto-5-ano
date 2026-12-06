// Desenhos didáticos (conta armada, chave da divisão, barras de fração e grade 10x10) para o Passo a Passo.

import { desenharContaArmada, desenharDivisaoChave } from './passo-desenhos-contas.js';

function barraHtml(den, pintadas, classeExtra = '') {
  const fatias = Array.from({ length: den }, (_, i) => {
    const ativa = i < pintadas ? ' is-pintada' : '';
    return `<span class="pap-fatia${ativa}" data-fatia="${i}"></span>`;
  }).join('');
  return `<div class="pap-barra ${classeExtra}" style="--pap-den:${den}">${fatias}</div>`;
}

function desenharBarrasFracao(conta) {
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

function desenharGradePorcentagem(conta) {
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
