// Trem das frações (#ordem/fracoes): 4 frações para pôr em ordem crescente (da menor para a maior).
// Pelas regras do livro (ma-comparar-fracoes): mesmo denominador → maior numerador é a maior;
// denominadores diferentes → frações equivalentes com o mesmo denominador (sem MMC: famílias 2-4-8, 3-6-12, 5-10).
const FAMILIAS = [[2, 4, 8], [3, 6, 12], [5, 10], [2, 4], [2, 6], [3, 6]];

const inteiro = (al, a, b) => a + Math.floor(al() * (b - a + 1));

// { itens: ['1/4', ...] em ordem crescente, explica }
export function sortearTrem(al = Math.random, mesmoDenominador = al() < 0.5) {
  const fr = [];
  if (mesmoDenominador) {
    const d = inteiro(al, 5, 12);
    while (fr.length < 4) {
      const n = inteiro(al, 1, d - 1);
      if (!fr.some((f) => f.n === n)) fr.push({ n, d });
    }
    fr.sort((a, b) => a.n - b.n);
    return { itens: fr.map((f) => `${f.n}/${f.d}`), explica: `Mesmo denominador (${d}): a maior fração é a que tem o maior numerador. ${fr.map((f) => `${f.n}/${f.d}`).join(' < ')}` };
  }
  const fam = FAMILIAS[inteiro(al, 0, FAMILIAS.length - 1)];
  const D = Math.max(...fam);
  let tentativas = 0;
  while (fr.length < 4 && tentativas++ < 200) {
    const d = fam[inteiro(al, 0, fam.length - 1)];
    const n = inteiro(al, 1, d - 1);
    const valor = (n * D) / d;
    if (!fr.some((f) => f.valor === valor)) fr.push({ n, d, valor });
  }
  if (fr.length < 4) return sortearTrem(al, true);
  fr.sort((a, b) => a.valor - b.valor);
  const equiv = fr.map((f) => (f.d === D ? `${f.n}/${f.d}` : `${f.n}/${f.d} = ${f.valor}/${D}`)).join(' · ');
  return { itens: fr.map((f) => `${f.n}/${f.d}`), explica: `Com o mesmo denominador ${D}: ${equiv}. Agora é só comparar os numeradores: ${fr.map((f) => `${f.n}/${f.d}`).join(' < ')}` };
}
