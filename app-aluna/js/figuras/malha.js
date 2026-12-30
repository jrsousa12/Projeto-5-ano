// Malha quadriculada: { tipo: 'malha', colunas: 10, linhas: 6, lado: '1 cm',
//   figuras: [{ nome: 'A', pontos: [[1,1],[4,1],[4,3],[1,3]] }] }  (pontos = cantos, em volta da figura; [0,0] em cima, à esquerda)
import { CORES, LINHA, ehTexto, entre, letreiro, linha, repetido, svg } from './comum.js';

const lados = (p) => p.map((a, i) => [a, p[(i + 1) % p.length]]);

// Área em quadradinhos e perímetro em lados de quadradinho (null se houver lado inclinado).
export function medir(p) {
  const area = Math.abs(lados(p).reduce((s, [[x1, y1], [x2, y2]]) => s + x1 * y2 - x2 * y1, 0)) / 2;
  const reto = lados(p).every(([a, b]) => a[0] === b[0] || a[1] === b[1]);
  return { area, perimetro: reto ? lados(p).reduce((s, [a, b]) => s + Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]), 0) : null };
}

function dentro([x, y], p) {
  return lados(p).filter(([[x1, y1], [x2, y2]]) => (y1 > y) !== (y2 > y) && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1).length % 2 === 1;
}
const miolos = (f, p) => Array.from({ length: f.colunas * f.linhas }, (_, i) => [(i % f.colunas) + 0.49, Math.floor(i / f.colunas) + 0.51]).filter((c) => dentro(c, p));

// Dois lados que se cruzam (figura "torcida": cantos fora de ordem).
function torcida(p) {
  const giro = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
  const ls = lados(p);
  return ls.some(([a, b], i) => ls.some(([c, d], j) => j > i && giro(a, b, c) * giro(a, b, d) < 0 && giro(c, d, a) * giro(c, d, b) < 0));
}

export function desenhar(f) {
  const t = Math.min(32, 336 / f.colunas);
  const [l, a] = [f.colunas * t, f.linhas * t];
  const grade = [...Array.from({ length: f.colunas + 1 }, (_, i) => linha(i * t, 0, i * t, a)), ...Array.from({ length: f.linhas + 1 }, (_, i) => linha(0, i * t, l, i * t))].join('');
  const figs = f.figuras.map((g, i) => {
    const m = miolos(f, g.pontos);
    const meio = [0, 1].map((k) => g.pontos.reduce((s, p) => s + p[k], 0) / g.pontos.length);
    const [x, y] = [...m].sort((p, q) => Math.hypot(p[0] - meio[0], p[1] - meio[1]) - Math.hypot(q[0] - meio[0], q[1] - meio[1]))[0] || meio;
    return `<polygon points="${g.pontos.map((p) => p.map((v) => v * t).join(',')).join(' ')}" fill="${CORES[i % CORES.length]}" fill-opacity=".45" stroke="${LINHA}" stroke-width="2.5" stroke-linejoin="round"/>`
      + (g.nome ? letreiro(x * t, y * t + 5, g.nome, 'class="fig-forte"') : '');
  }).join('');
  const lado = f.lado ? `<p class="fig-legenda">Lado de cada quadradinho: ${f.lado.replace(/[<>&"]/g, '')}</p>` : '';
  return svg(l + 2, a + 2, `<g transform="translate(1 1)"><g stroke="#b9c0d4">${grade}</g>${figs}</g>`, descrever(f)) + lado;
}

export const descrever = (f) => `Malha quadriculada com ${f.colunas} colunas e ${f.linhas} linhas.${f.lado ? ` Lado de cada quadradinho: ${f.lado}.` : ''}`
  + ` Figuras desenhadas: ${f.figuras.map((g) => g.nome || 'uma figura').join(', ')}.`;

export function conferir(f) {
  const inteiro = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
  if (!inteiro(f.colunas, 3, 16) || !inteiro(f.linhas, 3, 14)) return ['malha precisa de 3 a 16 "colunas" e 3 a 14 "linhas"'];
  if (!entre(f.figuras, 1, 4)) return ['malha precisa de 1 a 4 "figuras"'];
  const e = [];
  if (f.lado !== undefined && !ehTexto(f.lado, 15)) e.push('"lado" da malha deve ser um texto curto, como "1 cm"');
  f.figuras.forEach((g, i) => {
    const n = g?.nome || i + 1;
    if (!entre(g?.pontos, 3, 16) || !g.pontos.every((p) => Array.isArray(p) && p.length === 2 && inteiro(p[0], 0, f.colunas) && inteiro(p[1], 0, f.linhas))) {
      e.push(`figura ${n}: "pontos" deve ter de 3 a 16 cantos inteiros [coluna, linha] dentro da malha`);
    } else if (!medir(g.pontos).area || torcida(g.pontos)) e.push(`figura ${n}: cantos fora de ordem (os lados se cruzam ou a figura não fecha)`);
    if (g?.nome !== undefined && !ehTexto(g.nome, 3)) e.push(`figura ${n}: "nome" deve ter até 3 letras`);
  });
  if (e.length) return e;
  if (f.figuras.length > 1 && (!f.figuras.every((g) => g.nome) || repetido(f.figuras.map((g) => g.nome)))) e.push('com 2 ou mais figuras na malha, cada uma precisa de um "nome" diferente');
  const ocupados = f.figuras.flatMap((g) => miolos(f, g.pontos).map(String));
  if (repetido(ocupados)) e.push('há figuras uma em cima da outra na malha');
  return e;
}
