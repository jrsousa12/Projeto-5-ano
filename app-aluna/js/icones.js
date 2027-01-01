// Ícones do app: troca sozinho cada emoji que aparece na tela pelo desenho de img/icones/ (mapa em icones-mapa.js).
// As telas continuam escrevendo o emoji no texto; a troca acontece antes de a tela ser pintada (sem piscar).
// O emoji fica no alt: leitor de tela lê igual e, se o desenho não abrir, aparece o emoji de sempre.
// Não troca dentro de desenhos (svg), caixas de texto e listas, nem onde houver data-emoji.
import { TELA, FIGURAS } from './icones-mapa.js';
import { mascoteAtual } from './mascote-atual.js';
import { capivaraCabeca } from './capivara/index.js';

const PASTA = new URL('../img/icones/', import.meta.url).href;
const CLAU = new URL('../icons/clau.svg', import.meta.url).href;
// Um emoji inteiro, com cor de pele e junções (👨‍🏫 não pode virar 👨 + desenho).
const EMOJI = /\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?)*|⛶/gu;
const FORA = 'svg, script, style, textarea, input, select, option, [data-emoji]';

let capivaraSrc = ''; // 🦉 vira a cabeça da capivara quando ela é o bichinho
const capivara = () => (capivaraSrc ||= `data:image/svg+xml,${encodeURIComponent(capivaraCabeca())}`);

// Endereço do desenho de um emoji ('' se não houver).
export function desenhoDe(emoji) {
  const e = emoji.replace(/\uFE0F/g, '');
  if (e === '🦉') return mascoteAtual().bicho === 'capivara' ? capivara() : CLAU;
  if (Object.hasOwn(TELA, e)) return `${PASTA}${TELA[e]}.svg`;
  return Object.hasOwn(FIGURAS, e) ? `${PASTA}${FIGURAS[e]}.webp` : '';
}

// Parte o texto: ['Oi ', { emoji, src }, '!']. Sem desenho nenhum → null.
export function partir(texto) {
  const partes = [];
  let fim = 0;
  for (const m of texto.matchAll(EMOJI)) {
    const src = desenhoDe(m[0]);
    if (!src) continue;
    if (m.index > fim) partes.push(texto.slice(fim, m.index));
    partes.push({ emoji: m[0], src });
    fim = m.index + m[0].length;
  }
  if (!partes.length) return null;
  if (fim < texto.length) partes.push(texto.slice(fim));
  return partes;
}

function imagem({ emoji, src }) {
  const i = document.createElement('img');
  i.className = 'ic';
  i.alt = emoji;
  i.src = src;
  i.decoding = 'async';
  i.draggable = false;
  return i;
}

function trocar(no) {
  const pai = no.parentElement;
  if (!pai || pai.closest(FORA)) return;
  const partes = partir(no.data);
  if (!partes) return;
  const novos = partes.map((p) => (typeof p === 'string' ? p : imagem(p)));
  // Caixa flex ou grade: o texto com ícone no meio vai junto num <ic-t>, senão cada pedaço viraria uma coluna.
  const junta = novos.filter((n) => typeof n !== 'string' || n.trim()).length > 1 && /flex|grid/.test(getComputedStyle(pai).display);
  if (!junta) { no.replaceWith(...novos); return; }
  const caixa = document.createElement('ic-t');
  caixa.append(...novos);
  no.replaceWith(caixa);
}

function varrer(raiz) {
  if (raiz.nodeType === Node.TEXT_NODE) { trocar(raiz); return; }
  if (raiz.nodeType !== Node.ELEMENT_NODE || raiz.closest(FORA)) return;
  const textos = [];
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) if (/[^\x00-\u2010]/.test(w.currentNode.data)) textos.push(w.currentNode);
  textos.forEach(trocar);
}

// Trocou o bichinho: os 🦉 que já estão na tela (ex.: o menu) acompanham.
export function trocarBichoDosIcones() {
  document.querySelectorAll('img.ic[alt="🦉"]').forEach((i) => { i.src = desenhoDe('🦉'); });
}

export function ligarIcones(raiz = document.body) {
  varrer(raiz);
  new MutationObserver((mudancas) => {
    for (const m of mudancas) {
      if (m.type === 'characterData') { if (m.target.isConnected) trocar(m.target); } else m.addedNodes.forEach((n) => n.isConnected && varrer(n));
    }
  }).observe(raiz, { childList: true, characterData: true, subtree: true });
}
