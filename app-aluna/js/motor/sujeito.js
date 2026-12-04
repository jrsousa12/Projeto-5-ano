// Caça ao sujeito: frases sorteadas (ficha fichas-sujeito.js) partidas em palavras; cada palavra sabe se é do sujeito.
// A aluna toca nas palavras do sujeito; acerta se marcar exatamente essas.
import { SUJEITOS, PREDICADOS, FRASES_INVERTIDAS } from './fichas-sujeito.js';

export const FRASES_RODADA = 6;
const escolher = (lista, aleatorio) => lista[Math.floor(aleatorio() * lista.length)];

// "Ontem [minha tia] fez pipoca." → [{ t, sujeito }], sem o ponto final.
export function partirFrase(texto) {
  const palavras = [];
  let dentro = false;
  for (const bruto of texto.replace(/\.$/, '').split(' ')) {
    if (bruto.startsWith('[')) dentro = true;
    const t = bruto.replace(/[[\]]/g, '');
    palavras.push({ t, sujeito: dentro });
    if (bruto.includes(']')) dentro = false;
  }
  return palavras;
}

// Frase em ordem direta (sujeito + predicado), com o verbo concordando com o sujeito.
export function fraseDireta(aleatorio = Math.random) {
  const tipo = escolher(['pessoas', 'animais'], aleatorio);
  const [suj, num] = escolher(SUJEITOS[tipo], aleatorio);
  const pred = escolher(PREDICADOS[tipo], aleatorio)[num];
  return `[${suj}] ${pred}.`;
}

// Rodada: 2 frases com o sujeito fora do começo e o resto em ordem direta, sem repetir.
export function montarRodadaSujeito(aleatorio = Math.random, n = FRASES_RODADA) {
  const frases = new Set();
  while (frases.size < 2) frases.add(escolher(FRASES_INVERTIDAS, aleatorio));
  let tentativas = 0;
  while (frases.size < n && tentativas++ < 200) frases.add(fraseDireta(aleatorio));
  const lista = [...frases];
  // Invertidas no meio da rodada (não logo na 1ª).
  return [lista[2], lista[0], ...lista.slice(3, 4), lista[1], ...lista.slice(4)].filter(Boolean).map(partirFrase);
}

// marcadas = índices tocados. Certo se forem exatamente as palavras do sujeito.
export function conferirSujeito(palavras, marcadas) {
  const certas = palavras.map((p, i) => (p.sujeito ? i : -1)).filter((i) => i >= 0);
  const set = new Set(marcadas);
  return set.size === certas.length && certas.every((i) => set.has(i));
}

export const textoDe = (palavras, so) => palavras.filter((p) => so === undefined || p.sujeito === so).map((p) => p.t).join(' ');
