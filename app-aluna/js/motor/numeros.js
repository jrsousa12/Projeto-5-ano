// Números exatos (frações) sem erro de arredondamento.
// Usado pelo conferidor de contas (ferramentas/) e, depois, pelas questões com números sorteados.
// Uma fração é { n, d }: n = numerador, d = denominador (sempre positivo e já simplificada).

const mdc = (a, b) => {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
};

export function fracao(n, d = 1) {
  if (!d || !Number.isFinite(n) || !Number.isFinite(d)) return null;
  if (d < 0) { n = -n; d = -d; }
  const m = mdc(n, d);
  return { n: n / m, d: d / m };
}

export const somar = (a, b) => fracao(a.n * b.d + b.n * a.d, a.d * b.d);
export const subtrair = (a, b) => fracao(a.n * b.d - b.n * a.d, a.d * b.d);
export const multiplicar = (a, b) => fracao(a.n * b.n, a.d * b.d);
export const dividir = (a, b) => (b.n === 0 ? null : fracao(a.n * b.d, a.d * b.n));
export const comparar = (a, b) => Math.sign(a.n * b.d - b.n * a.d);
export const iguais = (a, b) => comparar(a, b) === 0;
export const inteiro = (a) => a.d === 1;

// Divisão de naturais com resto (ex.: 139 ÷ 4 → quociente 34, resto 3).
export function divisaoComResto(a, b) {
  return { quociente: Math.floor(a / b), resto: a % b };
}

// Milhares separados por espaço, como no livro: 13416 → "13 416".
export function escreverInteiro(n) {
  const s = String(Math.abs(n));
  const grupos = s.length > 3 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : s;
  return (n < 0 ? '-' : '') + grupos;
}

// Escreve como fração ("3/4") ou, se pedido e possível, como decimal com vírgula ("2,5").
export function escrever(f, { decimal = false } = {}) {
  if (f.d === 1) return escreverInteiro(f.n);
  let d = f.d;
  while (d % 2 === 0) d /= 2;
  while (d % 5 === 0) d /= 5;
  if (decimal && d === 1) {
    const [int, dec = ''] = String(f.n / f.d).split('.');
    return `${escreverInteiro(Number(int))},${dec.slice(0, 3)}`;
  }
  return `${f.n}/${f.d}`;
}
