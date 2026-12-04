// Mercadinho (EF05MA07, EF05MA08): lista de compras com preços em reais e centavos. A aluna acha o total
// (escolhe entre 4; erros típicos: esquecer a quantidade, esquecer o "vai um" dos centavos, esquecer um item)
// e monta o troco com cédulas e moedas. Tudo em centavos (números inteiros), para não errar conta com vírgula.
import { PRODUTOS_MERCADINHO } from './fichas-mercadinho.js';

export const RODADAS_MERCADINHO = 6;
export const DINHEIRO = [5000, 2000, 1000, 500, 200, 100, 50, 25, 10, 5]; // cédulas até R$ 2; depois moedas
export const NOTAS_PAGAR = [500, 1000, 2000, 5000, 10000];
export const MAX_PECAS = 15;

export const reais = (c) => `R$ ${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')}`;
export const soma = (lista) => lista.reduce((a, b) => a + b, 0);
const escolher = (lista, al) => lista[Math.floor(al() * lista.length)];

function embaralhar(lista, al) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(al() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// nivel 1: 2 itens, 1 de cada · nivel 2: 2 itens, um com 2 ou 3 · nivel 3: 3 itens, até 3 de cada.
export function sortearMercadinho(al = Math.random, nivel = 1) {
  for (;;) {
    const prods = embaralhar(PRODUTOS_MERCADINHO, al).slice(0, nivel === 3 ? 3 : 2);
    const itens = prods.map((p, k) => {
      const preco = escolher(p.precos, al);
      const pode = preco <= 600;
      const qtd = !pode || nivel === 1 ? 1 : nivel === 2 ? (k === 0 ? 2 + Math.floor(al() * 2) : 1) : 1 + Math.floor(al() * 3);
      return { emoji: p.emoji, nome: p.nome, preco, qtd };
    });
    if (nivel === 2 && itens.every((i) => i.qtd === 1)) continue; // nível 2 sempre tem quantidade
    const total = soma(itens.map((i) => i.preco * i.qtd));
    if (total >= 9000) continue;
    const maiores = NOTAS_PAGAR.filter((n) => n > total);
    const pago = nivel === 3 && maiores.length > 1 && al() < 0.35 && maiores[1] - total < 5000 ? maiores[1] : maiores[0];
    return { itens, total, pago, troco: pago - total, opcoes: opcoesTotal(itens, total, al) };
  }
}

export function opcoesTotal(itens, total, al = Math.random) {
  const centavos = soma(itens.map((i) => (i.preco * i.qtd) % 100));
  const erros = [
    soma(itens.map((i) => i.preco)), // esqueceu a quantidade
    total - 100 * Math.floor(centavos / 100), // esqueceu o "vai um" dos centavos
    total - itens[itens.length - 1].preco * itens[itens.length - 1].qtd, // esqueceu um item
  ];
  const opcoes = [total];
  for (const v of [...erros, total + 100, total - 100, total + 50, total - 50, total + 10])
    if (v > 0 && !opcoes.includes(v) && opcoes.length < 4) opcoes.push(v);
  return embaralhar(opcoes, al);
}

export const montarRodadaMercadinho = (al = Math.random, total = RODADAS_MERCADINHO) =>
  Array.from({ length: total }, (_, r) => sortearMercadinho(al, r < 2 ? 1 : r < 4 ? 2 : 3));

export const conferirTroco = (x, pecas) => soma(pecas) === x.troco;

// Um jeito de dar o troco com menos peças (da maior para a menor).
export function jeitoDeDar(valor) {
  const pecas = [];
  for (const d of DINHEIRO) while (valor >= d) { pecas.push(d); valor -= d; }
  return pecas;
}

export function explicarTotal(x) {
  const vezes = x.itens.filter((i) => i.qtd > 1).map((i) => `${i.qtd} × ${reais(i.preco)} = ${reais(i.preco * i.qtd)}`);
  const parcelas = x.itens.map((i) => reais(i.preco * i.qtd)).join(' + ');
  return `${vezes.length ? `${vezes.join('; ')}. ` : ''}Total: ${parcelas} = <strong>${reais(x.total)}</strong>`;
}

export function explicarTroco(x) {
  const redondo = Math.ceil(x.total / 100) * 100;
  const passos = redondo > x.total && redondo < x.pago
    ? ` Contando para cima: de ${reais(x.total)} até ${reais(redondo)} faltam ${reais(redondo - x.total)}; de ${reais(redondo)} até ${reais(x.pago)} faltam ${reais(x.pago - redondo)}.`
    : '';
  return `Troco: ${reais(x.pago)} − ${reais(x.total)} = <strong>${reais(x.troco)}</strong>.${passos} Um jeito de dar: ${jeitoDeDar(x.troco).map(reais).join(' + ')}.`;
}
