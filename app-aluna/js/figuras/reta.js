// Reta numérica: { tipo: 'reta', inicio: 0, fim: 100, passo: 10, mostrar: [0, 50, 100], pontos: [{ em: 70, nome: 'P' }] }
import { CORES, LINHA, ehNumero, ehTexto, entre, letreiro, linha, noPasso, numero, quase, repetido, svg } from './comum.js';

const L = 340; const MARGEM = 24; const Y = 46;
const lugar = (f, n) => MARGEM + ((n - f.inicio) / (f.fim - f.inicio)) * (L - 2 * MARGEM);
const quantos = (f) => Math.round((f.fim - f.inicio) / f.passo);

export function desenhar(f) {
  const riscos = Array.from({ length: quantos(f) + 1 }, (_, i) => lugar(f, f.inicio + i * f.passo))
    .map((x) => linha(x, Y - 7, x, Y + 7, `stroke="${LINHA}" stroke-width="1.5"`)).join('');
  const numeros = f.mostrar.map((n) => letreiro(lugar(f, n), Y + 24, numero(n))).join('');
  const pontos = f.pontos.map((p) => `<circle cx="${lugar(f, p.em)}" cy="${Y}" r="5" fill="${CORES[4]}" stroke="${LINHA}"/>`
    + letreiro(lugar(f, p.em), Y - 14, p.nome, 'class="fig-forte"')).join('');
  return svg(L, 78, `${linha(6, Y, L - 8, Y, `stroke="${LINHA}" stroke-width="2"`)}<path d="M${L - 4} ${Y}l-9 -5v10z" fill="${LINHA}"/>${riscos}${numeros}${pontos}`, descrever(f));
}

export const descrever = (f) => `Reta numérica de ${numero(f.inicio)} a ${numero(f.fim)}, dividida em ${quantos(f)} partes iguais.`
  + ` Números escritos: ${f.mostrar.map(numero).join('; ')}. Pontos marcados: ${f.pontos.map((p) => p.nome).join(', ') || 'nenhum'}.`;

export function conferir(f) {
  if (![f.inicio, f.fim, f.passo].every(ehNumero) || f.passo <= 0 || f.fim <= f.inicio) return ['reta precisa de "inicio" menor que "fim" e "passo" maior que zero'];
  if (!noPasso(f.fim, f.inicio, f.passo) || quantos(f) > 20) return ['na reta, o "passo" deve dividir o trecho em até 20 partes iguais'];
  if (!entre(f.mostrar, 2, 11) || !f.mostrar.every(ehNumero)) return ['reta precisa de "mostrar" com 2 a 11 números'];
  if (!entre(f.pontos, 0, 5) || !f.pontos.every((p) => p && ehNumero(p.em) && ehTexto(p.nome, 3))) return ['"pontos" da reta: até 5, no formato { "em": número, "nome": "P" }'];
  const e = [];
  const vale = (n) => n >= f.inicio && n <= f.fim && noPasso(n, f.inicio, f.passo);
  [...f.mostrar, ...f.pontos.map((p) => p.em)].filter((n) => !vale(n)).forEach((n) => e.push(`${numero(n)} não cai em nenhum risquinho da reta`));
  f.pontos.filter((p) => f.mostrar.some((n) => quase(n, p.em))).forEach((p) => e.push(`o ponto ${p.nome} está em cima de um número escrito (entrega a resposta)`));
  if (repetido(f.pontos.map((p) => p.nome)) || repetido(f.pontos.map((p) => p.em))) e.push('reta com pontos repetidos');
  const ordem = [...f.mostrar].sort((a, b) => a - b);
  if (ordem.some((n, i) => i && lugar(f, n) - lugar(f, ordem[i - 1]) < (numero(n).length + numero(ordem[i - 1]).length) * 3.6 + 4)) e.push('números escritos na reta ficam encavalados: mostre menos números');
  return e;
}
