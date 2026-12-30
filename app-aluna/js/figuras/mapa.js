// Mapa em quadrados: { tipo: 'mapa', colunas: 6, linhas: 5, lugares: [{ nome: 'Escola', icone: '🏫', em: 'B3' }], caminho: ['A1', 'A2', 'B2'] }
// Coluna = letra (A à esquerda); linha = número (1 em cima). O norte fica sempre em cima.
import { CORES, LINHA, ehTexto, entre, letreiro, linha, repetido, svg } from './comum.js';
import { esc } from '../util/html.js';

const LETRAS = 'ABCDEFGH'; const BORDA = 22;
const casa = (c) => { const m = /^([A-H])(\d)$/.exec(String(c)); return m ? [LETRAS.indexOf(m[1]), Number(m[2]) - 1] : null; };

export function desenhar(f) {
  const t = Math.min(48, (338 - BORDA) / f.colunas);
  const [l, a] = [f.colunas * t, f.linhas * t];
  const meio = (c) => casa(c).map((v) => BORDA + (v + 0.5) * t);
  const grade = [...Array.from({ length: f.colunas + 1 }, (_, i) => linha(BORDA + i * t, BORDA, BORDA + i * t, BORDA + a)), ...Array.from({ length: f.linhas + 1 }, (_, i) => linha(BORDA, BORDA + i * t, BORDA + l, BORDA + i * t))].join('');
  const nomes = Array.from({ length: f.colunas }, (_, i) => letreiro(BORDA + (i + 0.5) * t, 15, LETRAS[i])).join('') + Array.from({ length: f.linhas }, (_, i) => letreiro(11, BORDA + (i + 0.5) * t + 4, i + 1)).join('');
  // O caminho começa e termina na beirada do ícone, sem cobri-lo.
  const perto = (a, b) => a.map((v, i) => v + (b[i] - v) * 0.36);
  const meios = (f.caminho || []).map(meio);
  const passos = meios.map((p, i) => (i === 0 ? perto(p, meios[1]) : i === meios.length - 1 ? perto(p, meios[i - 1]) : p));
  const caminho = passos.length ? `<polyline points="${passos.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${CORES[4]}" stroke-width="4" stroke-dasharray="7 4" marker-end="url(#fig-seta)"/>` : '';
  const seta = passos.length ? `<defs><marker id="fig-seta" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="${CORES[4]}"/></marker></defs>` : '';
  const lugares = f.lugares.map((x) => { const [cx, cy] = meio(x.em); return letreiro(cx, cy + t * 0.2, x.icone, `style="font-size:${t * 0.55}px"`); }).join('');
  return svg(BORDA + l + 2, BORDA + a + 2, `${seta}<rect x="${BORDA}" y="${BORDA}" width="${l}" height="${a}" fill="#eef6e6"/><g stroke="${LINHA}" stroke-opacity=".35">${grade}</g>${nomes}${lugares}${caminho}`, descrever(f))
    + `<p class="fig-legenda">⬆️ Norte${f.lugares.map((x) => ` · ${x.icone} ${esc(x.nome)}`).join('')}</p>`;
}

export const descrever = (f) => `Mapa em quadrados, com colunas de A a ${LETRAS[f.colunas - 1]} e linhas de 1 a ${f.linhas}. O norte fica em cima. Lugares: ${f.lugares.map((x) => x.nome).join(', ')}.${f.caminho ? ' Há um caminho desenhado.' : ''}`;

export function conferir(f) {
  if (![[f.colunas, 8], [f.linhas, 8]].every(([n, max]) => Number.isInteger(n) && n >= 3 && n <= max)) return ['mapa precisa de 3 a 8 "colunas" e "linhas"'];
  if (!entre(f.lugares, 1, 8) || !f.lugares.every((x) => x && ehTexto(x.nome, 20) && ehTexto(x.icone, 8))) return ['mapa precisa de 1 a 8 "lugares" com "nome", "icone" (emoji) e "em"'];
  const vale = (c) => { const p = casa(c); return p && p[0] < f.colunas && p[1] >= 0 && p[1] < f.linhas; };
  const e = f.lugares.filter((x) => !vale(x.em)).map((x) => `lugar "${x.nome}" em casa que não existe no mapa (${x.em})`);
  if (['nome', 'icone', 'em'].some((k) => repetido(f.lugares.map((x) => x[k])))) e.push('mapa com lugar, emoji ou casa repetidos');
  if (f.caminho !== undefined) {
    if (!entre(f.caminho, 2, 20) || !f.caminho.every(vale)) e.push('"caminho" do mapa: 2 a 20 casas que existam, como "A1"');
    else if (f.caminho.some((c, i) => i && Math.abs(casa(c)[0] - casa(f.caminho[i - 1])[0]) + Math.abs(casa(c)[1] - casa(f.caminho[i - 1])[1]) !== 1)) e.push('"caminho" do mapa deve andar uma casa por vez, sem diagonal nem pulo');
  }
  return e;
}
