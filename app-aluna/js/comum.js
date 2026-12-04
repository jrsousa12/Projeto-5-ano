// Peças comuns das telas: aviso rápido (toast), cabeçalho, barra de progresso, estrelas.
import { esc } from './util/html.js';
import { clauFala } from './clau.js';

export function toast(msg, ms = 2600) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = msg;
  document.body.append(el);
  setTimeout(() => el.classList.add('sai'), ms);
  setTimeout(() => el.remove(), ms + 400);
}

export function cabecalho(titulo, voltar = '#inicio', cor = '') {
  return `<header class="topo" ${cor ? `style="--cor:${cor}"` : ''}>
    <a class="voltar" href="${voltar}" aria-label="Voltar">←</a>
    <h1>${esc(titulo)}</h1></header>`;
}

export function barra(fracao) {
  return `<div class="barra" role="progressbar" aria-label="Quanto já fez" aria-valuenow="${Math.round(fracao * 100)}" aria-valuemin="0" aria-valuemax="100">
    <span style="width:${Math.round(fracao * 100)}%"></span></div>`;
}

export function estrelas(n) {
  return `<span class="estrelas" aria-label="${n} de 3 estrelas">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>`;
}

export function construindo(oque = 'isso') {
  return `<div class="construindo">${clauFala(`<strong>Ainda estamos construindo ${esc(oque)}!</strong><br>
    A Clau está preparando tudo com carinho. Volte daqui a pouquinho. 🛠️`, 'pensando')}</div>`;
}

// Cor de cada matéria (as variáveis ficam em css/tema.css).
export const corMateria = (id) => `var(--${id})`;
