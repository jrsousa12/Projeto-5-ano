// Pizza das frações (EF05MA03/EF05MA04): "pinte 2/3 da pizza" numa pizza de 12 fatias → pintar 8 (fração equivalente).
// As 2 primeiras rodadas têm tantas fatias quanto o denominador; depois vêm as equivalentes.
export const RODADAS_PIZZA = 6;
const FATIAS = [4, 6, 8, 10, 12];
const escolher = (lista, al) => lista[Math.floor(al() * lista.length)];

export function sortearPizza(al = Math.random, equivalente = true) {
  const fatias = escolher(FATIAS, al);
  const dens = equivalente ? [2, 3, 4, 5, 6].filter((b) => fatias % b === 0 && b < fatias) : [fatias];
  const d = escolher(dens.length ? dens : [fatias], al);
  const n = 1 + Math.floor(al() * (d - 1));
  return { fatias, n, d, precisa: (n * fatias) / d };
}

export function montarRodadaPizza(al = Math.random, total = RODADAS_PIZZA) {
  const itens = [];
  const vistos = new Set();
  let tentativas = 0;
  while (itens.length < total && tentativas++ < 300) {
    const p = sortearPizza(al, itens.length >= 2);
    const k = `${p.n}/${p.d}/${p.fatias}`;
    if (!vistos.has(k)) { vistos.add(k); itens.push(p); }
  }
  return itens;
}

export const conferirPizza = (item, pintadas) => pintadas === item.precisa;

export function explicarPizza(item) {
  if (item.d === item.fatias) return `${item.n}/${item.d}: a pizza tem ${item.d} fatias iguais e pintamos ${item.n}.`;
  const k = item.fatias / item.d;
  return `${item.n}/${item.d} = ${item.precisa}/${item.fatias} (multiplicamos em cima e embaixo por ${k}). Então pintamos ${item.precisa} de ${item.fatias} fatias.`;
}
