// Ficha das formas geométricas, num quadro de 100 × 100: polígonos, sólidos e planificações.
// Forma nova = uma linha aqui (e o nome dela em roteiros/regras-figuras.md).
import { LINHA, linha } from './comum.js';

const TRACO = `stroke="${LINHA}" stroke-width="2" stroke-linejoin="round"`;
const FACE = `fill="#cfe0f7" ${TRACO}`;
const pol = (pontos, extra = FACE) => `<polygon points="${pontos}" ${extra}/>`;
const ret = (x, y, l, a) => `<rect x="${x}" y="${y}" width="${l}" height="${a}" ${FACE}/>`;
const oculta = (...p) => linha(...p, `${TRACO} stroke-dasharray="4 3" stroke-opacity=".6"`);
// Sinal de ângulo reto no canto (x, y), virado para (dx, dy).
const reto = (x, y, dx, dy) => `<path d="M${x + 9 * dx} ${y}v${9 * dy}h${-9 * dx}" fill="none" stroke="${LINHA}"/>`;
const quatroRetos = (x, y, l, a) => reto(x, y, 1, 1) + reto(x + l, y, -1, 1) + reto(x, y + a, 1, -1) + reto(x + l, y + a, -1, -1);
const regular = (n) => pol(Array.from({ length: n }, (_, i) => {
  const g = -Math.PI / 2 + (2 * Math.PI * i) / n + (n % 2 ? 0 : Math.PI / n);
  return `${(50 + 44 * Math.cos(g)).toFixed(1)},${(50 + 44 * Math.sin(g)).toFixed(1)}`;
}).join(' '));
// Caixa vista de lado: frente (x, y, l, a) e fundo deslocado (d, -d).
const caixa = (x, y, l, a, d) => ret(x, y, l, a) + pol(`${x},${y} ${x + d},${y - d} ${x + l + d},${y - d} ${x + l},${y}`)
  + pol(`${x + l},${y} ${x + l + d},${y - d} ${x + l + d},${y + a - d} ${x + l},${y + a}`)
  + oculta(x, y + a, x + d, y + a - d) + oculta(x + d, y + a - d, x + d, y - d) + oculta(x + d, y + a - d, x + l + d, y + a - d);

const PLANAS = {
  'triangulo-equilatero': pol('50,10 94,86 6,86'),
  'triangulo-isosceles': pol('50,6 76,92 24,92'),
  'triangulo-escaleno': pol('30,24 96,80 4,80'),
  'triangulo-retangulo': pol('10,22 10,82 94,82') + reto(10, 82, 1, -1),
  quadrado: ret(14, 14, 72, 72) + quatroRetos(14, 14, 72, 72),
  retangulo: ret(4, 24, 92, 52) + quatroRetos(4, 24, 92, 52),
  losango: pol('50,6 80,50 50,94 20,50'),
  paralelogramo: pol('28,24 98,24 72,76 2,76'),
  trapezio: pol('30,26 70,26 94,76 6,76'),
  'trapezio-retangulo': pol('14,22 56,22 90,78 14,78') + reto(14, 22, 1, 1) + reto(14, 78, 1, -1),
  pentagono: regular(5), hexagono: regular(6), octogono: regular(8),
  circulo: `<circle cx="50" cy="50" r="42" ${FACE}/>`,
};

const SOLIDOS = {
  cubo: caixa(10, 34, 56, 56, 24),
  bloco: caixa(4, 46, 70, 36, 22),
  'piramide-quadrada': pol('50,8 8,74 62,92') + pol('50,8 62,92 94,72') + oculta(8, 74, 40, 56) + oculta(40, 56, 94, 72) + oculta(40, 56, 50, 8),
  'piramide-triangular': pol('52,8 8,78 60,92') + pol('52,8 60,92 92,68') + oculta(8, 78, 92, 68),
  'prisma-triangular': pol('30,40 70,18 92,62 52,84') + pol('8,84 52,84 30,40') + oculta(8, 84, 48, 62) + oculta(48, 62, 92, 62) + oculta(48, 62, 70, 18),
  cilindro: `<path d="M20 18v64a30 10 0 0 0 60 0v-64" ${FACE}/><ellipse cx="50" cy="18" rx="30" ry="10" ${FACE}/><path d="M20 82a30 10 0 0 1 60 0" fill="none" ${TRACO} stroke-dasharray="4 3" stroke-opacity=".6"/>`,
  cone: `<path d="M16 80L50 8L84 80a34 11 0 0 1 -68 0" ${FACE}/><path d="M16 80a34 11 0 0 1 68 0" fill="none" ${TRACO} stroke-dasharray="4 3" stroke-opacity=".6"/>`,
  esfera: `<circle cx="50" cy="50" r="42" ${FACE}/><path d="M8 50a42 12 0 0 0 84 0" fill="none" ${TRACO}/><path d="M8 50a42 12 0 0 1 84 0" fill="none" ${TRACO} stroke-dasharray="4 3" stroke-opacity=".6"/>`,
};

const PLANIFICACOES = {
  'plan-cubo': [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]].map(([c, l]) => ret(4 + 23 * c, 15 + 23 * l, 23, 23)).join(''),
  'plan-bloco': ret(4, 38, 30, 24) + ret(34, 38, 16, 24) + ret(50, 38, 30, 24) + ret(80, 38, 16, 24) + ret(4, 22, 30, 16) + ret(4, 62, 30, 16),
  'plan-piramide-quadrada': ret(34, 34, 32, 32) + pol('34,34 50,4 66,34') + pol('66,34 96,50 66,66') + pol('66,66 50,96 34,66') + pol('34,66 4,50 34,34'),
  'plan-piramide-triangular': pol('50,10 94,86 6,86') + pol('28,48 72,48 50,86'),
  'plan-prisma-triangular': ret(14, 30, 24, 40) + ret(38, 30, 24, 40) + ret(62, 30, 24, 40) + pol('38,30 50,9.2 62,30') + pol('38,70 50,90.8 62,70'),
  'plan-cilindro': `${ret(8, 30, 84, 40)}<circle cx="50" cy="16.6" r="13.4" ${FACE}/><circle cx="50" cy="83.4" r="13.4" ${FACE}/>`,
  'plan-cone': `<path d="M50 6L89.6 45.6A56 56 0 0 1 10.4 45.6z" ${FACE}/><circle cx="50" cy="76" r="14" ${FACE}/>`,
};

export const FORMAS = { ...PLANAS, ...SOLIDOS, ...PLANIFICACOES };
