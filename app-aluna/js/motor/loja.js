// Loja da porcentagem (EF05MA06): produto com desconto; a aluna escolhe o preço final ou quanto economiza.
// Erros típicos nas alternativas: só o desconto, tirar o número da % como se fosse em reais, somar o desconto.
export const RODADAS_LOJA = 6;
export const PRODUTOS = [['🎒', 'Mochila', [80, 100, 120]], ['👟', 'Tênis', [120, 160, 200]], ['📚', 'Livro', [40, 50, 60]],
  ['🧸', 'Ursinho', [40, 60, 80]], ['⚽', 'Bola', [40, 60, 80]], ['🎨', 'Kit de pintura', [50, 80, 100]], ['🚲', 'Bicicleta', [300, 400, 500]],
  ['🎧', 'Fone', [60, 80, 100]], ['👗', 'Vestido', [80, 100, 120]], ['🧩', 'Quebra-cabeça', [30, 40, 50]]];
export const DESCONTOS = [10, 20, 25, 50];

const escolher = (lista, al) => lista[Math.floor(al() * lista.length)];
export const reais = (v) => `R$ ${v.toFixed(2).replace('.', ',')}`;

function embaralhar(lista, al) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(al() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function sortearLoja(al = Math.random) {
  const [emoji, nome, precos] = escolher(PRODUTOS, al);
  const preco = escolher(precos, al);
  const pct = escolher(DESCONTOS.filter((p) => (preco * p) % 100 === 0), al);
  const desconto = (preco * pct) / 100;
  const pergunta = al() < 0.65 ? 'final' : 'economia';
  const certa = pergunta === 'final' ? preco - desconto : desconto;
  const erros = pergunta === 'final' ? [desconto, preco - pct, preco + desconto] : [preco - desconto, pct === desconto ? desconto * 2 : pct, desconto * 2];
  const opcoes = [certa];
  for (const v of [...erros, certa + 10, certa - 5, certa + 5]) if (v > 0 && !opcoes.includes(v) && opcoes.length < 4) opcoes.push(v);
  return { emoji, nome, preco, pct, desconto, pergunta, certa, opcoes: embaralhar(opcoes, al) };
}

export const montarRodadaLoja = (al = Math.random, total = RODADAS_LOJA) => Array.from({ length: total }, () => sortearLoja(al));

export function explicarLoja(x) {
  const conta = `${x.pct}% de ${reais(x.preco)} = ${reais(x.desconto)} (${x.pct}% é ${x.pct} de cada 100)`;
  return x.pergunta === 'final' ? `${conta}. Preço final: ${reais(x.preco)} − ${reais(x.desconto)} = ${reais(x.certa)}.` : `${conta}. Você economiza ${reais(x.desconto)}.`;
}
