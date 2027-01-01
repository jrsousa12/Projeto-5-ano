// O bichinho em uso na tela: quem desenha (clau.js), a voz e os textos perguntam aqui.
// ligarNomeMascote() troca "Clau" pelo nome dado em tudo o que aparece, como icones.js faz com os emojis.
import { montarMascote, trocarNome } from './motor/mascote.js';

let atual = montarMascote();
export function definirMascote(m) { atual = montarMascote(m?.bicho, m?.nome); }
export const mascoteAtual = () => atual;
export const nomear = (texto) => trocarNome(texto, atual.nome);

const ATRIBUTOS = ['aria-label', 'alt', 'title', 'placeholder'];
const FORA = 'script, style, textarea, input, [data-sem-nome]';

function texto(no) {
  if (!no.parentElement || no.parentElement.closest(FORA)) return;
  const novo = nomear(no.data);
  if (novo !== no.data) no.data = novo;
}

function atributos(el) {
  ATRIBUTOS.forEach((a) => {
    const v = el.getAttribute(a);
    if (v && nomear(v) !== v) el.setAttribute(a, nomear(v));
  });
}

function varrer(raiz) {
  if (raiz.nodeType === Node.TEXT_NODE) { texto(raiz); return; }
  if (raiz.nodeType !== Node.ELEMENT_NODE) return;
  [raiz, ...raiz.querySelectorAll(ATRIBUTOS.map((a) => `[${a}]`).join(','))].forEach(atributos);
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  const textos = [];
  while (w.nextNode()) textos.push(w.currentNode);
  textos.forEach(texto);
}

export function ligarNomeMascote(raiz = document.body) {
  varrer(raiz);
  new MutationObserver((mudancas) => mudancas.forEach((m) => m.addedNodes.forEach((n) => n.isConnected && varrer(n))))
    .observe(raiz, { childList: true, subtree: true });
}
