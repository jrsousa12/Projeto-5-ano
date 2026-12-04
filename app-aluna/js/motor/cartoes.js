// Flashcards: palavras-chave (frente: termo · verso: significado). "Sabia / não sabia" fica em estado.flash.
// A rodada traz primeiro os que ela ainda não sabe (ou nunca viu), depois os mais antigos.
import { embaralhar } from '../util/sorteio.js';

export const TAMANHO_CARTOES = 10;
export const chaveCartao = (c) => `${c.aid}|${c.termo}`;

export const cartoesDoAssunto = (a) => a.palavrasChave.map((p) => ({ aid: a.id, termo: p.termo, significado: p.significado }));

export function montarBaralho(cartoes, estado, n = TAMANHO_CARTOES, aleatorio = Math.random) {
  const f = estado.flash || {};
  const naoSabe = embaralhar(cartoes.filter((c) => !f[chaveCartao(c)]?.sabia), aleatorio);
  const sabe = cartoes.filter((c) => f[chaveCartao(c)]?.sabia).sort((x, y) => f[chaveCartao(x)].dia.localeCompare(f[chaveCartao(y)].dia));
  return [...naoSabe, ...sabe].slice(0, n);
}

export function registrarCartao(estado, c, sabia, hoje) {
  (estado.flash ||= {})[chaveCartao(c)] = { sabia, dia: hoje };
}

export const contarSabidos = (cartoes, estado) => cartoes.filter((c) => estado.flash?.[chaveCartao(c)]?.sabia).length;
